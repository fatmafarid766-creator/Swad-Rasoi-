# 🍲 Swad Rasoi & Mithai - Online Restaurant & Food Ordering Web Platform

> **"स्वाद जो दिल जीत ले ❤️"**  
> *Authentic Indian Sweets, Crunchy Street Chaat, Indo-Chinese Sizzlers, Royal Main Course & Refreshing Beverages.*

A **modern, premium, fully responsive Online Restaurant & Sweets Ordering Website** and **Full-Featured Admin Management Dashboard** built using **pure HTML5, CSS3, and Vanilla JavaScript** with an **Organic Warm Light Aesthetic**.

---

## ✨ Live Demo & Features

### 🛍️ Customer-Facing Web App
- **Hero Showcase**: Animated floating badges (*"100% Pure Desi Ghee"*, *"4.9 ★ Rating"*, *"30 Min Fast Delivery"*), Hindi tagline, and call-to-action buttons.
- **35+ Authentic Food Items**:
  - 🍬 **Sweets (12 Items)**: Rasgulla, Rasmalai, Gulab Jamun, Kaju Katli, Soan Papdi, Kesariya Jalebi, Milk Cake, Motichoor Laddu, Besan Laddu, Barfi, Cham Cham, Sandesh.
  - 🌶️ **Chaat & Snacks (8 Items)**: Aloo Tikki Chaat, Papdi Chaat, Golgappa (Pani Puri platter), Dahi Bhalla, Punjabi Samosa, Pyaaz Kachori, Pav Bhaji, Veg Cutlet.
  - 🍜 **Chinese Delights (7 Items)**: Veg Chowmein, Hakka Noodles, Fried Rice, Veg Manchurian, Chilli Paneer, Spring Rolls, Steamed Momos.
  - 🍛 **Main Course (7 Items)**: Paneer Butter Masala, Shahi Paneer, Dal Makhani, Veg Biryani, Butter Naan, Tandoori Roti, Jeera Rice.
  - 🥤 **Beverages (9 Items)**: Kulhad Masala Chai, Cold Coffee with Ice Cream, Alphonso Mango Shake, Malai Lassi, Fresh Lime Soda, Coca-Cola, Sprite, Mineral Water, Fresh Orange Juice.
- **Live Search & Dynamic Filtering**: Category filter pills, instant name/description search, sort by price/popularity/rating, and max price slider.
- **Interactive Shopping Cart**: Add/remove items, quantity steppers `[ − 1 + ]`, dynamic 5% GST tax calculation, free delivery threshold (₹0 above ₹499, else ₹40).
- **Working Promo Coupons**:
  - `WELCOME10` — 10% discount on all orders $\ge$ ₹200
  - `SWEET20` — 20% discount on all sweets catalog items $\ge$ ₹300
  - `FIRSTORDER` — Flat ₹50 off on orders $\ge$ ₹250
  - `FESTIVE100` — Flat ₹100 off on orders $\ge$ ₹600
- **Checkout & Payment**: Address details with instant verification, Payment options (Instant UPI with QR code demo, Credit/Debit card, Cash on Delivery), and animated Order Success modal with generated Order ID.
- **Customer Dashboard & Live Tracker**: Step-by-step delivery progress timeline (*Pending* $\rightarrow$ *Confirmed* $\rightarrow$ *Preparing* $\rightarrow$ *Out for Delivery* $\rightarrow$ *Delivered*), 1-click past order re-ordering, saved favorites wishlist, and address manager.
- **Promotional Countdown Timer**: Real-time ticking festival offer clock.
- **Customer Testimonials Slider**: Auto-rotating review carousel.
- **Mobile-First App Bar**: Bottom navigation bar and slide-out touch drawer for native mobile app feel.

---

### 🧑‍💼 Dedicated Admin Panel (`admin.html`)
- **Protected Login**: Demo login (`admin@restaurant.com` / `admin123`) with 1-click autofill button.
- **KPI Metrics**: Total Revenue, Total Orders, Active Catalog Items, and Pending Orders.
- **Weekly Revenue Chart**: Visual sales performance graph.
- **Product Management (CRUD)**: Search catalog, filter by category, "+ Add Food Item" modal, "Edit Item" modal, stock toggle, featured badge switch, and delete confirmation.
- **Order Management**: Dynamic order status changer (*Pending, Confirmed, Preparing, Out for Delivery, Delivered, Cancelled*) that immediately syncs with customer's live tracking view.
- **Tax Invoice Modal**: Formatted printable invoice receipt generator.
- **Categories & Coupons Manager**: Enable/disable categories, add custom promo codes with expiry dates and discount rules.
- **Customer Directory & Reviews Moderation**.

---

## 🛠️ Technology Stack

- **Markup**: HTML5 (Semantic elements, accessible hierarchy)
- **Styling**: CSS3 (Organic Warm Light palette, Google Fonts, Glassmorphism, CSS Grid & Flexbox, Keyframe animations)
- **Scripting**: Vanilla JavaScript (ES6+ Modular Architecture)
- **Database / State**: Browser `LocalStorage` (Persistent catalog, orders, wishlist, cart, and authentication)
- **Dependencies**: 0 External Backend Dependencies (Zero build steps, 100% plug & play).

---

## 📂 Project Structure

```text
Swad-Rasoi-/
│
├── index.html          # Homepage (Hero, categories, bestsellers, offers, reviews, about, contact)
├── menu.html           # Full 35+ items catalog with multi-filter toolbar and search
├── cart.html           # Shopping cart with live bill breakdown and coupon discounts
├── checkout.html       # Multi-step checkout with UPI QR, Card, COD and confirmation modal
├── login.html          # Customer & admin authentication with demo autofill
├── register.html       # Customer onboarding registration
├── profile.html        # Customer profile, live order progress timeline, and favorites
├── admin.html          # Admin dashboard (Stats, charts, product CRUD, order status modifier)
│
├── css/
│   ├── style.css       # Core design tokens, typography, food cards, modals, toast system
│   ├── responsive.css  # Mobile bottom sticky app bar, slide-out drawer & tablet breakpoints
│   └── admin.css       # Admin dashboard styles, sidebar, KPI cards, charts, and tables
│
└── js/
    ├── products.js     # 35+ item seed catalog, categories, default coupons, and LocalStorage engine
    ├── app.js          # Shared UI state, toasts, quick view modal, wishlist toggler, review slider
    ├── cart.js         # Cart operations, coupon validator, tax/delivery calculator, storage sync
    ├── auth.js         # Customer session, profile settings, live order progress tracker
    └── admin.js        # Admin dashboard analytics, SVG charts, product CRUD, and order manager
```

---

## 🚀 Getting Started

Simply open `index.html` in any web browser!

### Demo Login Credentials:
- **Admin Panel**: `admin@restaurant.com` / `admin123`
- **Customer Account**: `customer@restaurant.com` / `password123`

---

## 📄 License
MIT License © 2026 Swad Rasoi & Mithai. All rights reserved.
