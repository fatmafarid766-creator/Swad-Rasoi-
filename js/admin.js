/**
 * Swad Rasoi & Mithai - Admin Dashboard Logic Engine
 * Auth protection, KPI statistics, Sales charts, Product CRUD, Order management, Coupons & Categories
 */

window.SwadAdmin = {
  currentTab: 'overview',

  // Check admin session
  checkAuth() {
    const isAuth = sessionStorage.getItem('swad_admin_logged_in');
    const authBox = document.getElementById('admin-login-screen');
    const appBox = document.getElementById('admin-app-screen');

    if (!isAuth) {
      if (authBox) authBox.style.display = 'flex';
      if (appBox) appBox.style.display = 'none';
      return false;
    } else {
      if (authBox) authBox.style.display = 'none';
      if (appBox) appBox.style.display = 'flex';
      return true;
    }
  },

  login(email, password) {
    if (email === 'admin@restaurant.com' && password === 'admin123') {
      sessionStorage.setItem('swad_admin_logged_in', 'true');
      SwadApp.toast('Admin access granted! Welcome back.', 'success');
      this.checkAuth();
      this.initDashboard();
    } else {
      SwadApp.toast('Invalid admin credentials! (Use admin@restaurant.com / admin123)', 'error');
    }
  },

  logout() {
    sessionStorage.removeItem('swad_admin_logged_in');
    SwadApp.toast('Logged out of Admin Panel', 'info');
    this.checkAuth();
  },

  // Switch navigation tabs
  switchTab(tabId) {
    this.currentTab = tabId;

    // Update Nav item classes
    document.querySelectorAll('.admin-nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });

    // Update Tab Panes
    document.querySelectorAll('.admin-tab-pane').forEach(pane => {
      pane.classList.toggle('active', pane.id === `tab-${tabId}`);
    });

    // Update page title
    const titleEl = document.getElementById('admin-tab-title');
    if (titleEl) {
      const titles = {
        overview: 'Dashboard Overview',
        products: 'Manage Food Products',
        orders: 'Order Management',
        categories: 'Category Management',
        coupons: 'Offers & Coupons',
        customers: 'Customer Directory',
        reviews: 'Customer Reviews',
        settings: 'Restaurant Settings'
      };
      titleEl.textContent = titles[tabId] || 'Admin Dashboard';
    }

    // Refresh content for active tab
    if (tabId === 'overview') this.renderOverview();
    if (tabId === 'products') this.renderProductsTab();
    if (tabId === 'orders') this.renderOrdersTab();
    if (tabId === 'categories') this.renderCategoriesTab();
    if (tabId === 'coupons') this.renderCouponsTab();
    if (tabId === 'customers') this.renderCustomersTab();
    if (tabId === 'reviews') this.renderReviewsTab();
  },

  // ================= Tab 1: Overview & Metrics =================
  renderOverview() {
    const orders = StorageEngine.getOrders();
    const products = StorageEngine.getProducts();

    const totalRevenue = orders.reduce((sum, o) => sum + (o.orderStatus !== 'Cancelled' ? o.total : 0), 0);
    const pendingOrders = orders.filter(o => o.orderStatus === 'Pending' || o.orderStatus === 'Preparing').length;
    const deliveredOrders = orders.filter(o => o.orderStatus === 'Delivered').length;

    // Update KPI UI
    const revEl = document.getElementById('kpi-revenue');
    const ordEl = document.getElementById('kpi-orders');
    const prodEl = document.getElementById('kpi-products');
    const pendEl = document.getElementById('kpi-pending');

    if (revEl) revEl.textContent = `₹${totalRevenue.toLocaleString('en-IN')}`;
    if (ordEl) ordEl.textContent = orders.length;
    if (prodEl) prodEl.textContent = products.length;
    if (pendEl) pendEl.textContent = pendingOrders;

    // Render Recent Orders in Overview
    const recentTable = document.getElementById('overview-recent-orders');
    if (recentTable) {
      const recent = orders.slice(0, 5);
      recentTable.innerHTML = recent.map(o => `
        <tr>
          <td><strong style="color:var(--admin-primary);">#${o.orderId}</strong></td>
          <td>${o.customer.name}</td>
          <td>₹${o.total}</td>
          <td><span class="status-badge status-${o.orderStatus.toLowerCase().replace(/\s+/g, '')}">${o.orderStatus}</span></td>
          <td>
            <button class="btn btn-secondary btn-sm" onclick="SwadAdmin.viewOrderReceipt('${o.orderId}')">View</button>
          </td>
        </tr>
      `).join('');
    }

    // Render Weekly Sales SVG Chart
    this.renderSalesChart();
  },

  renderSalesChart() {
    const chartContainer = document.getElementById('admin-sales-chart');
    if (!chartContainer) return;

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const sales = [4200, 5800, 5100, 7400, 8900, 14200, 16800];
    const maxVal = Math.max(...sales);

    chartContainer.innerHTML = `
      <div style="display: flex; align-items: flex-end; justify-content: space-between; height: 180px; padding-top: 20px; gap: 12px;">
        ${sales.map((val, idx) => {
          const heightPct = Math.round((val / maxVal) * 100);
          return `
            <div style="display: flex; flex-direction: column; align-items: center; flex: 1; height: 100%; justify-content: flex-end;">
              <span style="font-size: 0.72rem; font-weight: 700; color: var(--admin-text-sub); margin-bottom: 4px;">₹${(val/1000).toFixed(1)}k</span>
              <div style="width: 100%; max-width: 38px; height: ${heightPct}%; background: linear-gradient(180deg, var(--admin-primary) 0%, #E67E22 100%); border-radius: 6px 6px 0 0; transition: height 0.5s ease;"></div>
              <span style="font-size: 0.75rem; font-weight: 600; color: var(--admin-text-main); margin-top: 8px;">${days[idx]}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  // ================= Tab 2: Manage Products =================
  renderProductsTab() {
    const container = document.getElementById('admin-products-table-body');
    if (!container) return;

    const products = StorageEngine.getProducts();
    const searchVal = (document.getElementById('admin-product-search')?.value || '').toLowerCase();
    const catVal = document.getElementById('admin-product-cat-filter')?.value || 'all';

    const filtered = products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchVal) || p.description.toLowerCase().includes(searchVal);
      const matchCat = catVal === 'all' || p.category === catVal;
      return matchSearch && matchCat;
    });

    container.innerHTML = filtered.map(p => `
      <tr>
        <td>
          <div style="display: flex; align-items: center; gap: 12px;">
            <img src="${p.image}" alt="${p.name}" style="width: 44px; height: 44px; border-radius: 8px; object-fit: cover;">
            <div>
              <div style="font-weight: 700; font-family: 'Outfit', sans-serif;">${p.name}</div>
              <div style="font-size: 0.76rem; color: var(--admin-text-sub);">${p.portion || 'Regular'}</div>
            </div>
          </div>
        </td>
        <td><span class="section-tag" style="margin:0; font-size:0.75rem;">${p.category}</span></td>
        <td><strong style="font-family: 'Outfit', sans-serif;">₹${p.price}</strong></td>
        <td>⭐ ${p.rating || '4.8'}</td>
        <td>
          <label class="switch">
            <input type="checkbox" ${p.isFeatured ? 'checked' : ''} onchange="SwadAdmin.toggleProductFeatured('${p.id}', this.checked)">
            <span class="slider-toggle"></span>
          </label>
        </td>
        <td>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary btn-sm" onclick="SwadAdmin.openEditProductModal('${p.id}')">✏️ Edit</button>
            <button class="btn btn-secondary btn-sm" style="color:#C62828; border-color:#FFCDD2;" onclick="SwadAdmin.deleteProduct('${p.id}')">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  },

  toggleProductFeatured(productId, isFeatured) {
    let products = StorageEngine.getProducts();
    const index = products.findIndex(p => p.id === productId);
    if (index > -1) {
      products[index].isFeatured = isFeatured;
      StorageEngine.saveProducts(products);
      SwadApp.toast(`Updated featured status for ${products[index].name}`, 'success');
    }
  },

  deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this food item?')) return;
    let products = StorageEngine.getProducts();
    products = products.filter(p => p.id !== productId);
    StorageEngine.saveProducts(products);
    SwadApp.toast('Product deleted successfully', 'info');
    this.renderProductsTab();
  },

  openAddProductModal() {
    let modal = document.getElementById('admin-product-modal');
    if (!modal) return;
    document.getElementById('admin-prod-modal-title').textContent = 'Add New Food Item';
    document.getElementById('admin-prod-id').value = '';
    document.getElementById('admin-prod-name').value = '';
    document.getElementById('admin-prod-category').value = 'sweets';
    document.getElementById('admin-prod-price').value = '';
    document.getElementById('admin-prod-original-price').value = '';
    document.getElementById('admin-prod-desc').value = '';
    document.getElementById('admin-prod-image').value = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80';
    document.getElementById('admin-prod-badge').value = 'Chef Special';
    modal.classList.add('active');
  },

  openEditProductModal(productId) {
    const products = StorageEngine.getProducts();
    const p = products.find(prod => prod.id === productId);
    if (!p) return;

    let modal = document.getElementById('admin-product-modal');
    if (!modal) return;

    document.getElementById('admin-prod-modal-title').textContent = 'Edit Food Item';
    document.getElementById('admin-prod-id').value = p.id;
    document.getElementById('admin-prod-name').value = p.name;
    document.getElementById('admin-prod-category').value = p.category;
    document.getElementById('admin-prod-price').value = p.price;
    document.getElementById('admin-prod-original-price').value = p.originalPrice || '';
    document.getElementById('admin-prod-desc').value = p.description;
    document.getElementById('admin-prod-image').value = p.image;
    document.getElementById('admin-prod-badge').value = p.badge || '';
    modal.classList.add('active');
  },

  closeProductModal() {
    const modal = document.getElementById('admin-product-modal');
    if (modal) modal.classList.remove('active');
  },

  saveProductForm(e) {
    e.preventDefault();
    const id = document.getElementById('admin-prod-id').value;
    const name = document.getElementById('admin-prod-name').value.trim();
    const category = document.getElementById('admin-prod-category').value;
    const price = parseInt(document.getElementById('admin-prod-price').value);
    const originalPrice = parseInt(document.getElementById('admin-prod-original-price').value) || (price + 20);
    const description = document.getElementById('admin-prod-desc').value.trim();
    const image = document.getElementById('admin-prod-image').value.trim() || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80';
    const badge = document.getElementById('admin-prod-badge').value.trim();

    if (!name || isNaN(price)) {
      SwadApp.toast('Please provide valid product name and price!', 'warning');
      return;
    }

    let products = StorageEngine.getProducts();

    if (id) {
      // Update existing
      const idx = products.findIndex(p => p.id === id);
      if (idx > -1) {
        products[idx] = {
          ...products[idx],
          name, category, price, originalPrice, description, image, badge
        };
        SwadApp.toast(`Updated ${name} successfully! ✨`, 'success');
      }
    } else {
      // Create new
      const newProd = {
        id: 'prod-custom-' + Date.now(),
        name,
        category,
        price,
        originalPrice,
        rating: 4.8,
        reviewsCount: 1,
        isVeg: true,
        isFeatured: true,
        isBestseller: false,
        badge: badge || 'Fresh',
        prepTime: '15 mins',
        portion: 'Regular',
        description,
        image,
        tags: ['New Arrival', 'Authentic']
      };
      products.unshift(newProd);
      SwadApp.toast(`🎉 Added ${name} to live store!`, 'success');
    }

    StorageEngine.saveProducts(products);
    this.closeProductModal();
    this.renderProductsTab();
  },

  // ================= Tab 3: Order Management =================
  renderOrdersTab() {
    const container = document.getElementById('admin-orders-table-body');
    if (!container) return;

    const orders = StorageEngine.getOrders();
    const filterStatus = document.getElementById('admin-order-status-filter')?.value || 'all';

    const filtered = orders.filter(o => filterStatus === 'all' || o.orderStatus === filterStatus);

    container.innerHTML = filtered.map(o => {
      const dateStr = new Date(o.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      const itemsSummary = (o.items || []).map(i => `${i.quantity}x ${i.name}`).join(', ');

      return `
        <tr>
          <td><strong style="font-family: 'Outfit', sans-serif; color: var(--admin-primary);">#${o.orderId}</strong></td>
          <td>
            <div style="font-weight: 700;">${o.customer.name}</div>
            <div style="font-size: 0.78rem; color: var(--admin-text-sub);">${o.customer.phone}</div>
          </td>
          <td style="max-width: 200px; font-size: 0.82rem; color: var(--admin-text-sub);">${itemsSummary}</td>
          <td><strong style="font-family: 'Outfit', sans-serif; font-size: 1rem;">₹${o.total}</strong></td>
          <td><span style="font-size: 0.8rem; font-weight: 600;">${o.paymentMethod}</span></td>
          <td style="font-size: 0.78rem;">${dateStr}</td>
          <td>
            <select class="form-control" style="padding: 6px 10px; font-size: 0.82rem; font-weight: 700; width: auto;" onchange="SwadAdmin.updateOrderStatus('${o.orderId}', this.value)">
              <option value="Pending" ${o.orderStatus === 'Pending' ? 'selected' : ''}>Pending</option>
              <option value="Confirmed" ${o.orderStatus === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
              <option value="Preparing" ${o.orderStatus === 'Preparing' ? 'selected' : ''}>Preparing</option>
              <option value="Out for Delivery" ${o.orderStatus === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
              <option value="Delivered" ${o.orderStatus === 'Delivered' ? 'selected' : ''}>Delivered</option>
              <option value="Cancelled" ${o.orderStatus === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
            </select>
          </td>
          <td>
            <button class="btn btn-secondary btn-sm" onclick="SwadAdmin.viewOrderReceipt('${o.orderId}')">Invoice</button>
          </td>
        </tr>
      `;
    }).join('');
  },

  updateOrderStatus(orderId, newStatus) {
    let orders = StorageEngine.getOrders();
    const idx = orders.findIndex(o => o.orderId === orderId);
    if (idx > -1) {
      orders[idx].orderStatus = newStatus;
      StorageEngine.saveOrders(orders);
      SwadApp.toast(`Order #${orderId} status updated to: ${newStatus}`, 'success');
      this.renderOrdersTab();
    }
  },

  viewOrderReceipt(orderId) {
    const orders = StorageEngine.getOrders();
    const o = orders.find(ord => ord.orderId === orderId);
    if (!o) return;

    let modal = document.getElementById('admin-receipt-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'admin-receipt-modal';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
    }

    const dateStr = new Date(o.date).toLocaleString('en-IN');

    modal.innerHTML = `
      <div class="modal-dialog" style="max-width: 500px; padding: 28px;">
        <button class="modal-close-btn" onclick="document.getElementById('admin-receipt-modal').classList.remove('active')">✕</button>
        <div style="text-align: center; border-bottom: 2px dashed var(--admin-border); padding-bottom: 16px; margin-bottom: 16px;">
          <h2 style="font-family: 'Outfit', sans-serif; font-size: 1.4rem; color: var(--admin-primary); margin:0;">Swad Rasoi & Mithai</h2>
          <div style="font-size: 0.8rem; color: var(--admin-text-sub);">Official Customer Tax Invoice</div>
          <div style="font-weight: 800; font-size: 1.1rem; margin-top: 6px;">Order #${o.orderId}</div>
          <div style="font-size: 0.75rem; color: var(--admin-text-sub);">${dateStr}</div>
        </div>

        <div style="font-size: 0.88rem; margin-bottom: 14px;">
          <strong>Customer Details:</strong>
          <div>${o.customer.name} (${o.customer.phone})</div>
          <div style="color: var(--admin-text-sub);">${o.customer.address}, ${o.customer.city} - ${o.customer.pincode}</div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; border-bottom: 1px dashed var(--admin-border); padding-bottom: 14px;">
          ${(o.items || []).map(i => `
            <div style="display: flex; justify-content: space-between; font-size: 0.88rem;">
              <span>${i.quantity}x ${i.name}</span>
              <span style="font-weight: 700;">₹${i.price * i.quantity}</span>
            </div>
          `).join('')}
        </div>

        <div style="display: flex; flex-direction: column; gap: 6px; font-size: 0.88rem; margin-bottom: 18px;">
          <div style="display: flex; justify-content: space-between;"><span>Subtotal:</span> <span>₹${o.subtotal}</span></div>
          ${o.discount > 0 ? `<div style="display: flex; justify-content: space-between; color: var(--admin-green);"><span>Discount (${o.couponCode || 'PROMO'}):</span> <span>− ₹${o.discount}</span></div>` : ''}
          <div style="display: flex; justify-content: space-between;"><span>Delivery Fee:</span> <span>${o.deliveryFee === 0 ? 'FREE' : `₹${o.deliveryFee}`}</span></div>
          <div style="display: flex; justify-content: space-between;"><span>GST (5%):</span> <span>₹${o.tax}</span></div>
          <div style="display: flex; justify-content: space-between; font-size: 1.15rem; font-weight: 800; border-top: 1px solid var(--admin-border); padding-top: 8px;">
            <span>Grand Total:</span> <span style="color: var(--admin-primary);">₹${o.total}</span>
          </div>
        </div>

        <button class="btn btn-primary" style="width: 100%;" onclick="window.print()">🖨️ Print Receipt</button>
      </div>
    `;

    modal.classList.add('active');
  },

  // ================= Tab 4: Categories =================
  renderCategoriesTab() {
    const container = document.getElementById('admin-categories-table-body');
    if (!container) return;

    const categories = StorageEngine.getCategories();
    const products = StorageEngine.getProducts();

    container.innerHTML = categories.map(cat => {
      const count = products.filter(p => p.category === cat.id).length;
      return `
        <tr>
          <td><span style="font-size: 1.5rem;">${cat.icon}</span></td>
          <td><strong>${cat.name}</strong></td>
          <td style="color: var(--admin-text-sub); font-size: 0.85rem;">${cat.description}</td>
          <td><strong>${count} Items</strong></td>
          <td>
            <label class="switch">
              <input type="checkbox" ${cat.active ? 'checked' : ''} onchange="SwadAdmin.toggleCategory('${cat.id}', this.checked)">
              <span class="slider-toggle"></span>
            </label>
          </td>
        </tr>
      `;
    }).join('');
  },

  toggleCategory(catId, active) {
    let categories = StorageEngine.getCategories();
    const idx = categories.findIndex(c => c.id === catId);
    if (idx > -1) {
      categories[idx].active = active;
      StorageEngine.saveCategories(categories);
      SwadApp.toast(`Category ${categories[idx].name} status updated`, 'info');
    }
  },

  // ================= Tab 5: Coupons =================
  renderCouponsTab() {
    const container = document.getElementById('admin-coupons-table-body');
    if (!container) return;

    const coupons = StorageEngine.getCoupons();

    container.innerHTML = coupons.map(c => `
      <tr>
        <td><strong style="font-family: 'Outfit', sans-serif; color: var(--admin-primary);">${c.code}</strong></td>
        <td>${c.type === 'percentage' ? `${c.value}% OFF` : `Flat ₹${c.value} OFF`}</td>
        <td>₹${c.minOrder}</td>
        <td style="font-size: 0.82rem; color: var(--admin-text-sub);">${c.description}</td>
        <td style="font-size: 0.82rem;">${c.expiry}</td>
        <td>
          <label class="switch">
            <input type="checkbox" ${c.active ? 'checked' : ''} onchange="SwadAdmin.toggleCoupon('${c.code}', this.checked)">
            <span class="slider-toggle"></span>
          </label>
        </td>
      </tr>
    `).join('');
  },

  toggleCoupon(code, active) {
    let coupons = StorageEngine.getCoupons();
    const idx = coupons.findIndex(c => c.code === code);
    if (idx > -1) {
      coupons[idx].active = active;
      StorageEngine.saveCoupons(coupons);
      SwadApp.toast(`Coupon ${code} status updated`, 'info');
    }
  },

  // ================= Tab 6: Customers =================
  renderCustomersTab() {
    const container = document.getElementById('admin-customers-table-body');
    if (!container) return;

    const orders = StorageEngine.getOrders();
    const demoCustomers = [
      { name: 'Ananya Sharma', email: 'ananya.s@example.com', phone: '+91 98765 43210', city: 'New Delhi', orders: 4, spent: 2840 },
      { name: 'Rajesh Verma', email: 'rajesh.v@example.com', phone: '+91 98112 34567', city: 'Noida', orders: 2, spent: 1450 },
      { name: 'Pooja Agarwal', email: 'pooja.a@example.com', phone: '+91 99000 88776', city: 'Gurugram', orders: 3, spent: 2190 },
      { name: 'Rohan Malhotra', email: 'rohan.m@example.com', phone: '+91 98765 11223', city: 'Noida', orders: 1, spent: 718 }
    ];

    container.innerHTML = demoCustomers.map(cust => `
      <tr>
        <td><strong>${cust.name}</strong></td>
        <td>${cust.email}</td>
        <td>${cust.phone}</td>
        <td>${cust.city}</td>
        <td><strong>${cust.orders} Orders</strong></td>
        <td><strong style="color: var(--admin-primary); font-family: 'Outfit', sans-serif;">₹${cust.spent}</strong></td>
      </tr>
    `).join('');
  },

  // ================= Tab 7: Reviews =================
  renderReviewsTab() {
    const container = document.getElementById('admin-reviews-table-body');
    if (!container) return;

    const reviews = StorageEngine.getReviews();

    container.innerHTML = reviews.map(rev => `
      <tr>
        <td><strong>${rev.name}</strong> (${rev.city})</td>
        <td>⭐ ${rev.rating} / 5</td>
        <td style="font-style: italic; font-size: 0.88rem;">"${rev.comment}"</td>
        <td><span class="status-badge status-delivered">Approved</span></td>
      </tr>
    `).join('');
  },

  // Global Admin Initializer
  initDashboard() {
    if (this.checkAuth()) {
      this.switchTab('overview');
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.SwadAdmin.checkAuth();
});
