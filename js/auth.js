/**
 * Swad Rasoi & Mithai - Customer Authentication & Account Management
 * User registration, Login demo credentials, Profile update, Live order timeline & Favorites
 */

window.SwadAuth = {
  // Demo default customer
  DEFAULT_USER: {
    id: 'user-01',
    name: 'Ananya Sharma',
    email: 'customer@restaurant.com',
    phone: '+91 98765 43210',
    address: 'B-402, Royal Palms, Sector 62',
    city: 'Noida',
    pincode: '201301',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    memberSince: 'August 2025'
  },

  getCurrentUser() {
    let user = StorageEngine.getCurrentUser();
    if (!user) {
      // Auto pre-populate demo user for smooth experience
      user = this.DEFAULT_USER;
      StorageEngine.setCurrentUser(user);
    }
    return user;
  },

  // Customer Login
  login(email, password, redirectUrl = 'profile.html') {
    if (!email || !password) {
      SwadApp.toast('Please provide your email and password!', 'warning');
      return false;
    }

    // Demo authentication check
    let user = StorageEngine.getCurrentUser() || this.DEFAULT_USER;
    user.email = email;
    StorageEngine.setCurrentUser(user);

    SwadApp.toast(`Welcome back, ${user.name}! 👋`, 'success');
    setTimeout(() => {
      window.location.href = redirectUrl;
    }, 800);
    return true;
  },

  // Customer Register
  register(name, email, phone, password) {
    if (!name || !email || !phone || !password) {
      SwadApp.toast('Please fill out all registration fields!', 'warning');
      return false;
    }

    const newUser = {
      id: 'user-' + Date.now(),
      name: name,
      email: email,
      phone: phone,
      address: '24 Park Avenue, Central Enclave',
      city: 'New Delhi',
      pincode: '110001',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
      memberSince: 'Today'
    };

    StorageEngine.setCurrentUser(newUser);
    SwadApp.toast(`🎉 Account created successfully! Welcome, ${name}!`, 'success');
    setTimeout(() => {
      window.location.href = 'profile.html';
    }, 900);
    return true;
  },

  // Logout
  logout() {
    StorageEngine.setCurrentUser(null);
    SwadApp.toast('You have logged out safely.', 'info');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 600);
  },

  // Update Profile
  updateProfile(formData) {
    let user = this.getCurrentUser();
    user = { ...user, ...formData };
    StorageEngine.setCurrentUser(user);
    SwadApp.toast('Profile updated successfully! ✨', 'success');
  },

  // Render Customer Profile Page
  renderProfilePage() {
    const user = this.getCurrentUser();
    const nameEl = document.getElementById('profile-name-display');
    const emailEl = document.getElementById('profile-email-display');
    const phoneEl = document.getElementById('profile-phone-display');
    const avatarEl = document.getElementById('profile-avatar-display');

    if (nameEl) nameEl.textContent = user.name;
    if (emailEl) emailEl.textContent = user.email;
    if (phoneEl) phoneEl.textContent = user.phone || '+91 98765 43210';
    if (avatarEl) avatarEl.src = user.avatar;

    // Prefill form inputs if present
    const nameInput = document.getElementById('input-name');
    const emailInput = document.getElementById('input-email');
    const phoneInput = document.getElementById('input-phone');
    const addressInput = document.getElementById('input-address');
    const cityInput = document.getElementById('input-city');
    const pincodeInput = document.getElementById('input-pincode');

    if (nameInput) nameInput.value = user.name || '';
    if (emailInput) emailInput.value = user.email || '';
    if (phoneInput) phoneInput.value = user.phone || '';
    if (addressInput) addressInput.value = user.address || '';
    if (cityInput) cityInput.value = user.city || '';
    if (pincodeInput) pincodeInput.value = user.pincode || '';

    // Render Orders Tab
    this.renderOrdersTab();
    // Render Favorites Tab
    this.renderFavoritesTab();
  },

  // Render Orders Tab with live progress tracking
  renderOrdersTab() {
    const container = document.getElementById('profile-orders-list');
    if (!container) return;

    const orders = StorageEngine.getOrders();

    if (orders.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
          <div style="font-size: 3rem; margin-bottom: 12px;">📦</div>
          <h3>No Orders Yet</h3>
          <p>Hungry? Order your favorite dishes now!</p>
          <a href="menu.html" class="btn btn-primary" style="margin-top: 16px;">Order Now</a>
        </div>
      `;
      return;
    }

    container.innerHTML = orders.map(order => {
      const isDelivered = order.orderStatus === 'Delivered';
      const isCancelled = order.orderStatus === 'Cancelled';
      const dateStr = new Date(order.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });

      // Step progress state
      const steps = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
      let activeStepIndex = steps.indexOf(order.orderStatus);
      if (activeStepIndex === -1 && !isCancelled) activeStepIndex = 2;

      return `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-card); border-radius: var(--radius-lg); padding: 24px; margin-bottom: 20px; box-shadow: var(--shadow-sm);">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
            <div>
              <span style="font-family: var(--font-display); font-weight: 800; font-size: 1.1rem; color: var(--primary);">#${order.orderId}</span>
              <div style="font-size: 0.8rem; color: var(--text-muted);">${dateStr} • ${order.paymentMethod}</div>
            </div>
            <div>
              <span class="section-tag" style="margin: 0; background: ${isDelivered ? 'var(--veg-green-light)' : isCancelled ? '#FFEBEE' : '#FFF3E0'}; color: ${isDelivered ? 'var(--veg-green)' : isCancelled ? '#C62828' : 'var(--primary)'}; border-color: transparent;">
                ● ${order.orderStatus}
              </span>
            </div>
          </div>

          <!-- Live Delivery Tracker Timeline (if not cancelled) -->
          ${!isCancelled ? `
            <div style="margin: 20px 0; padding: 16px; background: var(--bg-surface-subtle); border-radius: var(--radius-md);">
              <div style="display: flex; justify-content: space-between; position: relative;">
                <div style="position: absolute; top: 12px; left: 5%; right: 5%; height: 3px; background: var(--border-card); z-index: 1;">
                  <div style="height: 100%; width: ${(activeStepIndex / (steps.length - 1)) * 100}%; background: var(--primary); transition: width 0.4s ease;"></div>
                </div>

                ${steps.map((step, idx) => {
                  const done = idx <= activeStepIndex;
                  return `
                    <div style="display: flex; flex-direction: column; align-items: center; gap: 6px; z-index: 2; width: 20%;">
                      <div style="width: 26px; height: 26px; border-radius: 50%; background: ${done ? 'var(--primary)' : '#FFFFFF'}; border: 2px solid ${done ? 'var(--primary)' : 'var(--border-card)'}; color: ${done ? '#FFFFFF' : 'var(--text-muted)'}; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700;">
                        ${done ? '✓' : idx + 1}
                      </div>
                      <span style="font-size: 0.72rem; font-family: var(--font-display); font-weight: ${done ? '700' : '500'}; color: ${done ? 'var(--text-title)' : 'var(--text-light)'}; text-align: center;">
                        ${step}
                      </span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Order Items -->
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
            ${(order.items || []).map(item => `
              <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem;">
                <span style="color: var(--text-title); font-weight: 600;">${item.quantity}x ${item.name}</span>
                <span style="color: var(--text-muted);">₹${item.price * item.quantity}</span>
              </div>
            `).join('')}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 14px; border-top: 1px dashed var(--border-subtle); flex-wrap: wrap; gap: 10px;">
            <div style="font-family: var(--font-display); font-size: 1.1rem; font-weight: 800; color: var(--text-title);">
              Total: <span style="color: var(--primary);">₹${order.total}</span>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="SwadAuth.reorderItems('${order.orderId}')">
              🔄 Re-order Dishes
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  // Re-order past dishes
  reorderItems(orderId) {
    const orders = StorageEngine.getOrders();
    const order = orders.find(o => o.orderId === orderId);
    if (!order) return;

    (order.items || []).forEach(item => {
      SwadCart.addItem(item.id, item.quantity);
    });

    SwadApp.toast('All dishes added to your cart! 🛒', 'success');
    setTimeout(() => {
      window.location.href = 'cart.html';
    }, 700);
  },

  // Render Favorites Tab
  renderFavoritesTab() {
    const container = document.getElementById('profile-favorites-grid');
    if (!container) return;

    const wishlist = StorageEngine.getWishlist();
    const products = StorageEngine.getProducts();
    const favProducts = products.filter(p => wishlist.includes(p.id));

    if (favProducts.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; color: var(--text-muted);">
          <div style="font-size: 3rem; margin-bottom: 12px;">❤️</div>
          <h3>No Favorites Saved Yet</h3>
          <p>Click the heart icon on any dish to save it here for quick ordering!</p>
          <a href="menu.html" class="btn btn-primary" style="margin-top: 16px;">Browse Menu</a>
        </div>
      `;
      return;
    }

    container.innerHTML = favProducts.map(p => SwadApp.renderFoodCardHTML(p)).join('');
  }
};
