/**
 * Swad Rasoi & Mithai - Cart & Coupon Engine
 * Add/Remove items, Quantity stepper, Dynamic subtotal & taxes, Coupon validation & persistence
 */

window.SwadCart = {
  activeCoupon: null,

  init() {
    try {
      const savedCoupon = sessionStorage.getItem('swad_active_coupon');
      if (savedCoupon) {
        this.activeCoupon = JSON.parse(savedCoupon);
      }
    } catch (e) {
      this.activeCoupon = null;
    }
  },

  // Add Item to cart
  addItem(productId, quantity = 1) {
    const products = StorageEngine.getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) {
      SwadApp.toast('Item not found!', 'error');
      return;
    }

    let cart = StorageEngine.getCart();
    const existingIndex = cart.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        portion: product.portion || 'Regular',
        quantity: quantity
      });
    }

    StorageEngine.saveCart(cart);
    SwadApp.updateCartCounters();
    SwadApp.toast(`Added ${quantity}x ${product.name} to your Cart! 🛒`, 'success');

    // If on cart page, re-render immediately
    if (document.getElementById('cart-items-container')) {
      this.renderCartPage();
    }
  },

  // Update item quantity
  updateQuantity(productId, newQty) {
    let cart = StorageEngine.getCart();
    const itemIndex = cart.findIndex(item => item.id === productId);

    if (itemIndex > -1) {
      if (newQty <= 0) {
        this.removeItem(productId);
        return;
      }
      cart[itemIndex].quantity = newQty;
      StorageEngine.saveCart(cart);
      SwadApp.updateCartCounters();

      if (document.getElementById('cart-items-container')) {
        this.renderCartPage();
      }
      if (document.getElementById('checkout-items-summary')) {
        if (window.SwadCheckout) window.SwadCheckout.renderSummary();
      }
    }
  },

  // Remove Item
  removeItem(productId) {
    let cart = StorageEngine.getCart();
    const item = cart.find(i => i.id === productId);
    const itemName = item ? item.name : 'Item';

    cart = cart.filter(i => i.id !== productId);
    StorageEngine.saveCart(cart);
    SwadApp.updateCartCounters();
    SwadApp.toast(`Removed ${itemName} from Cart`, 'info');

    if (document.getElementById('cart-items-container')) {
      this.renderCartPage();
    }
  },

  // Clear Cart
  clearCart() {
    StorageEngine.saveCart([]);
    this.removeCoupon();
    SwadApp.updateCartCounters();
    if (document.getElementById('cart-items-container')) {
      this.renderCartPage();
    }
  },

  // Calculate bill totals
  calculateTotals() {
    const cart = StorageEngine.getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    let discount = 0;
    let couponMessage = '';

    if (this.activeCoupon && subtotal > 0) {
      const coupon = this.activeCoupon;

      if (subtotal < coupon.minOrder) {
        couponMessage = `Min order of ₹${coupon.minOrder} required for ${coupon.code}`;
      } else {
        if (coupon.type === 'percentage') {
          discount = Math.round((subtotal * coupon.value) / 100);
          if (coupon.maxDiscount && discount > coupon.maxDiscount) {
            discount = coupon.maxDiscount;
          }
        } else if (coupon.type === 'fixed') {
          discount = Math.min(coupon.value, subtotal);
        } else if (coupon.type === 'category') {
          // Category specific (e.g. sweets)
          const categorySubtotal = cart
            .filter(item => item.category === coupon.category)
            .reduce((sum, item) => sum + (item.price * item.quantity), 0);

          if (categorySubtotal > 0) {
            discount = Math.round((categorySubtotal * coupon.value) / 100);
            if (coupon.maxDiscount && discount > coupon.maxDiscount) {
              discount = coupon.maxDiscount;
            }
          }
        }
      }
    }

    const netAmount = Math.max(0, subtotal - discount);
    // Free delivery threshold ₹499
    const deliveryFee = subtotal >= 499 || subtotal === 0 ? 0 : 40;
    // 5% GST on food
    const tax = subtotal > 0 ? Math.round((netAmount * 0.05) * 100) / 100 : 0;
    const grandTotal = Math.round(netAmount + deliveryFee + tax);

    return {
      subtotal,
      discount,
      deliveryFee,
      tax,
      grandTotal,
      couponMessage,
      activeCoupon: this.activeCoupon,
      itemCount: cart.reduce((t, i) => t + i.quantity, 0)
    };
  },

  // Apply Coupon
  applyCoupon(code) {
    if (!code || !code.trim()) {
      SwadApp.toast('Please enter a coupon code', 'warning');
      return;
    }

    const cleanCode = code.trim().toUpperCase();
    const coupons = StorageEngine.getCoupons();
    const coupon = coupons.find(c => c.code.toUpperCase() === cleanCode && c.active);

    if (!coupon) {
      SwadApp.toast('Invalid or expired coupon code!', 'error');
      return;
    }

    const cart = StorageEngine.getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (subtotal < coupon.minOrder) {
      SwadApp.toast(`Minimum cart value of ₹${coupon.minOrder} required for ${coupon.code}!`, 'warning');
      return;
    }

    if (coupon.type === 'category') {
      const hasCat = cart.some(item => item.category === coupon.category);
      if (!hasCat) {
        SwadApp.toast(`This coupon is only valid on ${coupon.category} items!`, 'warning');
        return;
      }
    }

    this.activeCoupon = coupon;
    sessionStorage.setItem('swad_active_coupon', JSON.stringify(coupon));
    SwadApp.toast(`🎉 Coupon ${coupon.code} applied successfully!`, 'success');

    if (document.getElementById('cart-items-container')) {
      this.renderCartPage();
    }
  },

  // Remove Coupon
  removeCoupon() {
    this.activeCoupon = null;
    sessionStorage.removeItem('swad_active_coupon');
    SwadApp.toast('Coupon removed', 'info');

    if (document.getElementById('cart-items-container')) {
      this.renderCartPage();
    }
  },

  // Render Full Cart Page
  renderCartPage() {
    const container = document.getElementById('cart-items-container');
    const summaryContainer = document.getElementById('cart-summary-container');
    if (!container || !summaryContainer) return;

    const cart = StorageEngine.getCart();
    const totals = this.calculateTotals();

    if (cart.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 60px 20px; background: var(--bg-surface); border-radius: var(--radius-xl); border: 1px solid var(--border-card);">
          <div style="font-size: 4rem; margin-bottom: 16px;">🛍️</div>
          <h2 style="font-family: var(--font-serif); font-size: 1.8rem; color: var(--text-title); margin-bottom: 8px;">Your Cart is Empty</h2>
          <p style="color: var(--text-muted); max-width: 420px; margin: 0 auto 24px auto;">Explore our authentic sweets, crispy chaats, and hearty dishes to add delicious items to your order!</p>
          <a href="menu.html" class="btn btn-primary btn-lg">Explore Menu</a>
        </div>
      `;
      summaryContainer.innerHTML = '';
      return;
    }

    // Render items list
    container.innerHTML = `
      <div style="background: var(--bg-surface); border: 1px solid var(--border-card); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-sm);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding-bottom: 14px; border-bottom: 1px solid var(--border-subtle);">
          <h2 style="font-family: var(--font-display); font-size: 1.3rem; color: var(--text-title);">Order Items (${totals.itemCount})</h2>
          <button onclick="SwadCart.clearCart()" style="font-size: 0.85rem; color: #E53E3E; font-weight: 600;">Clear All</button>
        </div>

        <div style="display: flex; flex-direction: column; gap: 16px;">
          ${cart.map(item => `
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px; background: var(--bg-surface-subtle); border-radius: var(--radius-md); flex-wrap: wrap;">
              <div style="display: flex; align-items: center; gap: 14px; min-width: 200px;">
                <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; border-radius: 10px; object-fit: cover;">
                <div>
                  <div style="display: flex; align-items: center; gap: 6px;">
                    <span class="veg-badge"></span>
                    <h4 style="font-family: var(--font-display); font-size: 1rem; color: var(--text-title);">${item.name}</h4>
                  </div>
                  <div style="font-size: 0.8rem; color: var(--text-muted);">₹${item.price} each • ${item.portion}</div>
                </div>
              </div>

              <div style="display: flex; align-items: center; gap: 20px;">
                <div class="qty-stepper">
                  <button class="qty-btn" onclick="SwadCart.updateQuantity('${item.id}', ${item.quantity - 1})">−</button>
                  <span class="qty-val">${item.quantity}</span>
                  <button class="qty-btn" onclick="SwadCart.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                </div>
                <div style="font-family: var(--font-display); font-weight: 800; font-size: 1.1rem; color: var(--text-title); min-width: 70px; text-align: right;">
                  ₹${item.price * item.quantity}
                </div>
                <button onclick="SwadCart.removeItem('${item.id}')" style="color: var(--text-muted); font-size: 1.1rem; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center;" title="Remove Item">✕</button>
              </div>
            </div>
          `).join('')}
        </div>

        <div style="margin-top: 24px; padding-top: 18px; border-top: 1px dashed var(--border-subtle); display: flex; justify-content: space-between; align-items: center;">
          <a href="menu.html" style="color: var(--primary); font-weight: 700; font-size: 0.9rem; display: flex; align-items: center; gap: 6px;">
            ← Add More Items
          </a>
          <span style="font-size: 0.85rem; color: var(--veg-green); font-weight: 600;">
            ${totals.subtotal >= 499 ? '🎉 Eligible for FREE Delivery!' : `Add ₹${499 - totals.subtotal} more for FREE Delivery`}
          </span>
        </div>
      </div>
    `;

    // Render Order Summary Breakdown
    summaryContainer.innerHTML = `
      <div style="background: var(--bg-surface); border: 1px solid var(--border-card); border-radius: var(--radius-xl); padding: 28px; box-shadow: var(--shadow-md); position: sticky; top: 100px;">
        <h3 style="font-family: var(--font-display); font-size: 1.25rem; color: var(--text-title); margin-bottom: 20px;">Order Summary</h3>

        <!-- Coupon Box -->
        <div style="margin-bottom: 24px;">
          <label style="font-size: 0.85rem; font-weight: 700; color: var(--text-title); display: block; margin-bottom: 8px;">Apply Promo Code</label>
          <div style="display: flex; gap: 8px;">
            <input type="text" id="coupon-input" placeholder="e.g. WELCOME10" value="${this.activeCoupon ? this.activeCoupon.code : ''}" style="flex-grow: 1; padding: 10px 14px; background: var(--bg-surface-subtle); border: 1.5px solid var(--border-card); border-radius: var(--radius-md); font-family: var(--font-display); font-weight: 700; text-transform: uppercase;">
            ${this.activeCoupon 
              ? `<button class="btn btn-secondary" onclick="SwadCart.removeCoupon()" style="padding: 8px 14px;">Remove</button>`
              : `<button class="btn btn-primary" onclick="SwadCart.applyCoupon(document.getElementById('coupon-input').value)" style="padding: 8px 18px;">Apply</button>`
            }
          </div>
          ${this.activeCoupon ? `<div style="font-size: 0.78rem; color: var(--veg-green); font-weight: 600; margin-top: 6px;">✓ Applied: ${this.activeCoupon.description}</div>` : ''}

          <!-- Available Coupons Pill Suggestions -->
          <div style="margin-top: 12px; display: flex; flex-wrap: wrap; gap: 6px;">
            <span class="offer-code-pill" onclick="SwadCart.applyCoupon('WELCOME10')">WELCOME10</span>
            <span class="offer-code-pill" onclick="SwadCart.applyCoupon('SWEET20')">SWEET20</span>
            <span class="offer-code-pill" onclick="SwadCart.applyCoupon('FIRSTORDER')">FIRSTORDER</span>
          </div>
        </div>

        <!-- Bill Details -->
        <div style="display: flex; flex-direction: column; gap: 12px; padding-top: 18px; border-top: 1px dashed var(--border-subtle); margin-bottom: 20px;">
          <div style="display: flex; justify-content: space-between; font-size: 0.92rem; color: var(--text-body);">
            <span>Item Subtotal</span>
            <span style="font-weight: 700; color: var(--text-title);">₹${totals.subtotal}</span>
          </div>

          ${totals.discount > 0 ? `
            <div style="display: flex; justify-content: space-between; font-size: 0.92rem; color: var(--veg-green);">
              <span>Coupon Discount</span>
              <span style="font-weight: 700;">− ₹${totals.discount}</span>
            </div>
          ` : ''}

          <div style="display: flex; justify-content: space-between; font-size: 0.92rem; color: var(--text-body);">
            <span>Delivery Partner Fee</span>
            <span>${totals.deliveryFee === 0 ? '<strong style="color:var(--veg-green)">FREE</strong>' : `₹${totals.deliveryFee}`}</span>
          </div>

          <div style="display: flex; justify-content: space-between; font-size: 0.92rem; color: var(--text-body);">
            <span>GST & Restaurant Charges (5%)</span>
            <span style="font-weight: 600;">₹${totals.tax}</span>
          </div>

          <div style="display: flex; justify-content: space-between; font-size: 1.25rem; font-family: var(--font-display); font-weight: 800; color: var(--text-title); padding-top: 14px; border-top: 2px solid var(--border-subtle);">
            <span>Total Payable</span>
            <span style="color: var(--primary);">₹${totals.grandTotal}</span>
          </div>
        </div>

        <a href="checkout.html" class="btn btn-primary btn-lg" style="width: 100%;">
          Proceed to Checkout →
        </a>
      </div>
    `;
  }
};

SwadCart.init();
