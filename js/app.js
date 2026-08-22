/**
 * Swad Rasoi & Mithai - Master Application Engine
 * UI Controllers, Global State, Toast System, Modals, Sliders & Micro-interactions
 */

window.SwadApp = {
  // Toast notification dispatcher
  toast(message, type = 'info', duration = 3200) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = '🔔';
    if (type === 'success') icon = '✅';
    if (type === 'warning') icon = '⚠️';
    if (type === 'error') icon = '❌';

    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(50px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  // Update Cart badge across navbar & mobile bottom bar
  updateCartCounters() {
    const cart = StorageEngine.getCart();
    const count = cart.reduce((total, item) => total + (item.quantity || 1), 0);

    const badges = document.querySelectorAll('.cart-badge-count, .bottom-cart-badge');
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  // Wishlist toggle
  toggleWishlist(productId, btnElement) {
    let wishlist = StorageEngine.getWishlist();
    const index = wishlist.indexOf(productId);
    const products = StorageEngine.getProducts();
    const product = products.find(p => p.id === productId);
    const prodName = product ? product.name : 'Item';

    if (index > -1) {
      wishlist.splice(index, 1);
      if (btnElement) btnElement.classList.remove('favorited');
      this.toast(`Removed ${prodName} from favorites`, 'info');
    } else {
      wishlist.push(productId);
      if (btnElement) btnElement.classList.add('favorited');
      this.toast(`Added ${prodName} to favorites! ❤️`, 'success');
    }

    StorageEngine.saveWishlist(wishlist);
    this.syncWishlistIcons();
  },

  // Sync wishlist button states on the page
  syncWishlistIcons() {
    const wishlist = StorageEngine.getWishlist();
    document.querySelectorAll('.food-favorite-btn').forEach(btn => {
      const prodId = btn.getAttribute('data-id');
      if (wishlist.includes(prodId)) {
        btn.classList.add('favorited');
      } else {
        btn.classList.remove('favorited');
      }
    });
  },

  // Render standardized food card HTML
  renderFoodCardHTML(product) {
    const wishlist = StorageEngine.getWishlist();
    const isFav = wishlist.includes(product.id);
    const isDiscounted = product.originalPrice && product.originalPrice > product.price;

    return `
      <div class="food-card" data-category="${product.category}" data-id="${product.id}" data-price="${product.price}">
        <div class="food-card-media" onclick="SwadApp.openQuickView('${product.id}')" style="cursor: pointer;">
          <img src="${product.image}" alt="${product.name}" class="food-card-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80'">
          ${product.badge ? `<span class="food-badge-tag">${product.badge}</span>` : ''}
          <button class="food-favorite-btn ${isFav ? 'favorited' : ''}" data-id="${product.id}" onclick="event.stopPropagation(); SwadApp.toggleWishlist('${product.id}', this)" title="Add to favorites">
            ♥
          </button>
          <span class="food-prep-pill">⏱ ${product.prepTime || '15 mins'}</span>
        </div>
        <div class="food-card-body">
          <div class="food-card-header">
            <h3 class="food-name" onclick="SwadApp.openQuickView('${product.id}')" style="cursor: pointer;">${product.name}</h3>
            <span class="veg-badge" title="100% Pure Veg"></span>
          </div>
          <p class="food-description">${product.description}</p>
          <div class="food-card-meta">
            <div class="food-price-wrap">
              <span class="food-price">₹${product.price}</span>
              ${isDiscounted ? `<span class="food-original-price">₹${product.originalPrice}</span>` : ''}
            </div>
            <div class="rating-pill">⭐ ${product.rating || '4.8'} <span style="font-size:0.7rem; color:var(--text-muted);">(${product.reviewsCount || 120})</span></div>
          </div>
          <div class="food-card-footer">
            <div class="qty-stepper" id="qty-stepper-${product.id}">
              <button class="qty-btn" onclick="SwadApp.decrementLocalQty('${product.id}')">−</button>
              <span class="qty-val" id="qty-val-${product.id}">1</span>
              <button class="qty-btn" onclick="SwadApp.incrementLocalQty('${product.id}')">+</button>
            </div>
            <button class="btn-add-cart" onclick="SwadCart.addItem('${product.id}', SwadApp.getLocalQty('${product.id}'))">
              <span>🛒</span> Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  },

  // Local card quantity helpers
  getLocalQty(productId) {
    const el = document.getElementById(`qty-val-${productId}`);
    return el ? parseInt(el.textContent) || 1 : 1;
  },

  incrementLocalQty(productId) {
    const el = document.getElementById(`qty-val-${productId}`);
    if (el) {
      let val = parseInt(el.textContent) || 1;
      if (val < 20) el.textContent = val + 1;
    }
  },

  decrementLocalQty(productId) {
    const el = document.getElementById(`qty-val-${productId}`);
    if (el) {
      let val = parseInt(el.textContent) || 1;
      if (val > 1) el.textContent = val - 1;
    }
  },

  // Quick View Modal
  openQuickView(productId) {
    const products = StorageEngine.getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let modalBackdrop = document.getElementById('quick-view-modal');
    if (!modalBackdrop) {
      modalBackdrop = document.createElement('div');
      modalBackdrop.id = 'quick-view-modal';
      modalBackdrop.className = 'modal-backdrop';
      document.body.appendChild(modalBackdrop);
    }

    const tagsHtml = (product.tags || []).map(t => `<span class="section-tag" style="margin:0; font-size:0.75rem;">${t}</span>`).join(' ');

    modalBackdrop.innerHTML = `
      <div class="modal-dialog" style="max-width: 650px; overflow: hidden;">
        <button class="modal-close-btn" onclick="SwadApp.closeQuickView()">✕</button>
        <div style="display: grid; grid-template-columns: 1fr 1.1fr; gap: 20px;">
          <div style="height: 100%; min-height: 280px; position: relative;">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
            ${product.badge ? `<span class="food-badge-tag" style="top:12px; left:12px;">${product.badge}</span>` : ''}
          </div>
          <div style="padding: 24px 24px 24px 0; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                <span class="veg-badge"></span>
                <span class="rating-pill">⭐ ${product.rating}</span>
                <span style="font-size:0.8rem; color:var(--text-muted);">(${product.portion || 'Regular Portion'})</span>
              </div>
              <h2 style="font-family: var(--font-display); font-size: 1.5rem; color: var(--text-title); margin-bottom: 10px;">${product.name}</h2>
              <p style="font-size: 0.9rem; color: var(--text-body); line-height: 1.6; margin-bottom: 14px;">${product.description}</p>
              <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px;">
                ${tagsHtml}
              </div>
            </div>
            <div>
              <div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 16px;">
                <span style="font-family: var(--font-display); font-size: 1.6rem; font-weight: 800; color: var(--text-title);">₹${product.price}</span>
                ${product.originalPrice ? `<span style="font-size:1rem; color:var(--text-light); text-decoration:line-through;">₹${product.originalPrice}</span>` : ''}
              </div>
              <div style="display: flex; gap: 12px;">
                <div class="qty-stepper" id="modal-qty-stepper">
                  <button class="qty-btn" onclick="SwadApp.decrementModalQty()">−</button>
                  <span class="qty-val" id="modal-qty-val">1</span>
                  <button class="qty-btn" onclick="SwadApp.incrementModalQty()">+</button>
                </div>
                <button class="btn btn-primary" style="flex-grow: 1;" onclick="SwadCart.addItem('${product.id}', SwadApp.getModalQty()); SwadApp.closeQuickView();">
                  <span>🛒</span> Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    modalBackdrop.classList.add('active');
  },

  getModalQty() {
    const el = document.getElementById('modal-qty-val');
    return el ? parseInt(el.textContent) || 1 : 1;
  },

  incrementModalQty() {
    const el = document.getElementById('modal-qty-val');
    if (el) {
      let val = parseInt(el.textContent) || 1;
      if (val < 20) el.textContent = val + 1;
    }
  },

  decrementModalQty() {
    const el = document.getElementById('modal-qty-val');
    if (el) {
      let val = parseInt(el.textContent) || 1;
      if (val > 1) el.textContent = val - 1;
    }
  },

  closeQuickView() {
    const modalBackdrop = document.getElementById('quick-view-modal');
    if (modalBackdrop) modalBackdrop.classList.remove('active');
  },

  // Mobile Drawer Toggle
  toggleDrawer(open) {
    let drawer = document.getElementById('mobile-drawer');
    let backdrop = document.getElementById('drawer-backdrop');

    if (!drawer) return;

    if (open) {
      drawer.classList.add('open');
      if (backdrop) backdrop.classList.add('open');
    } else {
      drawer.classList.remove('open');
      if (backdrop) backdrop.classList.remove('open');
    }
  },

  // Countdown timer for promotional banner
  initCountdownTimer() {
    const hoursEl = document.getElementById('timer-hours');
    const minsEl = document.getElementById('timer-mins');
    const secsEl = document.getElementById('timer-secs');

    if (!hoursEl || !minsEl || !secsEl) return;

    let targetTime = new Date().getTime() + (4 * 60 * 60 * 1000) + (35 * 60 * 1000); // 4 hrs 35 mins from now

    setInterval(() => {
      const now = new Date().getTime();
      const diff = targetTime - now;

      if (diff <= 0) {
        targetTime = new Date().getTime() + (6 * 60 * 60 * 1000); // reset loop
        return;
      }

      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      hoursEl.textContent = String(h).padStart(2, '0');
      minsEl.textContent = String(m).padStart(2, '0');
      secsEl.textContent = String(s).padStart(2, '0');
    }, 1000);
  },

  // Review Testimonial Slider
  initReviewSlider() {
    const slides = document.querySelectorAll('.review-slide');
    const dots = document.querySelectorAll('.slider-dot');
    if (slides.length === 0) return;

    let currentIndex = 0;
    let autoSlideInterval = null;

    const showSlide = (index) => {
      slides.forEach((s, i) => s.classList.toggle('active', i === index));
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
      currentIndex = index;
    };

    window.nextReviewSlide = () => {
      let next = (currentIndex + 1) % slides.length;
      showSlide(next);
    };

    window.prevReviewSlide = () => {
      let prev = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(prev);
    };

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        showSlide(idx);
        resetAuto();
      });
    });

    const startAuto = () => {
      autoSlideInterval = setInterval(window.nextReviewSlide, 5000);
    };

    const resetAuto = () => {
      clearInterval(autoSlideInterval);
      startAuto();
    };

    startAuto();
  },

  // Contact form submission
  handleContactSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('contact-name')?.value;
    const phone = document.getElementById('contact-phone')?.value;
    const msg = document.getElementById('contact-message')?.value;

    if (!name || !phone || !msg) {
      this.toast('Please fill out all required fields!', 'warning');
      return;
    }

    this.toast(`Thank you, ${name}! Your inquiry has been sent to Swad Rasoi. We will call you back shortly.`, 'success', 4500);
    e.target.reset();
  },

  // Live Quick Search Dropdown
  initSearchDropdown() {
    const searchInput = document.getElementById('header-search-input');
    const searchResults = document.getElementById('header-search-results');
    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (q.length < 2) {
        searchResults.style.display = 'none';
        searchResults.innerHTML = '';
        return;
      }

      const products = StorageEngine.getProducts();
      const matches = products.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) || 
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
      ).slice(0, 5);

      if (matches.length === 0) {
        searchResults.innerHTML = `<div style="padding: 14px; text-align: center; color: var(--text-muted); font-size: 0.88rem;">No dishes found matching "${q}"</div>`;
      } else {
        searchResults.innerHTML = matches.map(p => `
          <div onclick="window.location.href='menu.html?search=${encodeURIComponent(p.name)}'" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; cursor: pointer; border-bottom: 1px solid var(--border-subtle); transition: background 0.2s ease;">
            <img src="${p.image}" style="width: 38px; height: 38px; border-radius: 8px; object-fit: cover;">
            <div style="flex-grow: 1;">
              <div style="font-weight: 700; font-size: 0.88rem; color: var(--text-title);">${p.name}</div>
              <div style="font-size: 0.76rem; color: var(--text-muted);">₹${p.price} • ${p.category}</div>
            </div>
            <span class="veg-badge"></span>
          </div>
        `).join('');
      }
      searchResults.style.display = 'block';
    });

    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.style.display = 'none';
      }
    });
  },

  // Global init
  init() {
    this.updateCartCounters();
    this.syncWishlistIcons();
    this.initCountdownTimer();
    this.initReviewSlider();
    this.initSearchDropdown();

    // Sticky header shadow
    window.addEventListener('scroll', () => {
      const header = document.querySelector('.site-header');
      if (header) {
        header.classList.toggle('scrolled', window.scrollY > 20);
      }
    });
  }
};

// Auto init on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  window.SwadApp.init();
});
