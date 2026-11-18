// Anantrang Marketplace - Core Application & State Controller

const App = {
  state: {
    currentRoute: 'home', // 'home' | 'catalog' | 'maker-dashboard' | 'checkout'
    selectedCity: null,
    selectedCategory: null,
    selectedMaker: null,
    searchQuery: '',
    maxPrice: 5000,
    minRating: null,
    sortBy: 'featured',
    
    // Persistent Data (Cart, Wishlist, User)
    cart: [],
    wishlist: [],
    user: {
      name: 'Pooja Sharma',
      role: 'buyer',
      city: 'New Delhi'
    },
    
    // Checkout State
    shippingAddress: {
      name: 'Pooja Sharma',
      phone: '9811234567',
      pincode: '110049',
      city: 'New Delhi',
      street: 'A-42, South Extension Part II',
      state: 'Delhi'
    },
    paymentMethod: 'upi',
    checkoutStep: 1,
    lastOrderId: 'ANTR-PAN-98241',
    appliedCoupon: null,

    // Maker Orders State (for Maker Dashboard)
    makerOrders: [
      { id: "ORD-9842", productName: "Royal Panipat 400 TC Cotton Bedsheet", destination: "New Delhi (110049)", amount: 1299, status: "Pending Dispatch" },
      { id: "ORD-9839", productName: "Heavyweight Reversible Cotton Dhurrie", destination: "Bengaluru (560001)", amount: 1850, status: "Shipped" },
      { id: "ORD-9831", productName: "Ultra-Plush Waffle Weave Bath Towel Set", destination: "Mumbai (400050)", amount: 899, status: "Delivered" },
      { id: "ORD-9820", productName: "Slub Linen Textured Blackout Curtains", destination: "Chandigarh (160017)", amount: 1450, status: "Delivered" },
      { id: "ORD-9812", productName: "Cloud-Warm Panipat Micro-Mink Blanket", destination: "Pune (411001)", amount: 1699, status: "Delivered" }
    ],

    // UI Modals
    activeModal: null, // 'product' | 'cart' | 'login' | 'wishlist' | 'addProduct'
    selectedProductId: null,
    loginRoleTab: 'buyer'
  },

  // Initialize Application
  init() {
    this.loadStateFromStorage();
    this.render();
    window.addEventListener('popstate', () => this.handlePopState());

    // Close open menus when clicking outside
    document.addEventListener('click', (e) => {
      const cityDropdown = document.getElementById('city-header-dropdown');
      const userDropdown = document.getElementById('user-header-dropdown');
      if (cityDropdown && !e.target.closest('#city-header-dropdown') && !e.target.closest('button[onclick*="toggleCityDropdown"]')) {
        cityDropdown.classList.add('hidden');
      }
      if (userDropdown && !e.target.closest('#user-header-dropdown') && !e.target.closest('button[onclick*="toggleUserMenu"]')) {
        userDropdown.classList.add('hidden');
      }
    });

    console.log("Anantrang Prototype Initialized - Ready with 68 authentic products.");
  },

  // Load cart & wishlist from localStorage
  loadStateFromStorage() {
    try {
      const savedCart = localStorage.getItem('anantrang_cart');
      if (savedCart) {
        this.state.cart = JSON.parse(savedCart);
      } else {
        // Sample default item: Panipat Bedsheet
        this.state.cart = [{ id: 'pan-001', quantity: 1 }];
      }

      const savedWishlist = localStorage.getItem('anantrang_wishlist');
      if (savedWishlist) {
        this.state.wishlist = JSON.parse(savedWishlist);
      } else {
        this.state.wishlist = ['pan-001', 'jai-003'];
      }

      const savedUser = localStorage.getItem('anantrang_user');
      if (savedUser) {
        this.state.user = JSON.parse(savedUser);
      }
    } catch (e) {
      console.warn("Storage loading fallback", e);
    }
  },

  saveCart() {
    try {
      localStorage.setItem('anantrang_cart', JSON.stringify(this.state.cart));
    } catch (e) {}
  },

  saveWishlist() {
    try {
      localStorage.setItem('anantrang_wishlist', JSON.stringify(this.state.wishlist));
    } catch (e) {}
  },

  saveUser() {
    try {
      localStorage.setItem('anantrang_user', JSON.stringify(this.state.user));
    } catch (e) {}
  },

  // Render Full Page
  render() {
    const appEl = document.getElementById('app');
    if (!appEl) return;

    let contentHtml = '';

    // Route Switching
    if (this.state.currentRoute === 'home') {
      contentHtml = `
        ${Components.renderHero(this.state)}
        ${Components.renderCityRow(this.state)}
        ${Components.renderLaunchCitySpotlight(this.state)}
        ${Components.renderCategoryGrid(this.state)}
        ${Components.renderFeaturedSection(this.state)}
        ${Components.renderWhyAnantrang()}
        ${Components.renderMeetMakersSection(this.state)}
      `;
    } else if (this.state.currentRoute === 'catalog') {
      contentHtml = Views.renderCatalog(this.state);
    } else if (this.state.currentRoute === 'checkout') {
      contentHtml = Views.renderCheckout(this.state);
    } else if (this.state.currentRoute === 'maker-dashboard') {
      contentHtml = Views.renderMakerDashboard(this.state);
    }

    // Modal Overlays
    let modalHtml = '';
    if (this.state.activeModal === 'product') {
      modalHtml = Views.renderProductModal(this.state.selectedProductId, this.state);
    } else if (this.state.activeModal === 'cart') {
      modalHtml = Views.renderCartDrawer(this.state);
    } else if (this.state.activeModal === 'login') {
      modalHtml = Views.renderLoginModal(this.state);
    } else if (this.state.activeModal === 'wishlist') {
      modalHtml = Views.renderWishlistModal(this.state);
    } else if (this.state.activeModal === 'addProduct') {
      modalHtml = Views.renderAddProductModal();
    }

    appEl.innerHTML = `
      <div class="min-h-screen flex flex-col justify-between">
        ${Components.renderHeader(this.state)}
        <main class="flex-1">
          ${contentHtml}
        </main>
        ${Components.renderFooter(this.state)}
        ${modalHtml}
      </div>
    `;

    // Rebind search events & autofocus if appropriate
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  // Navigation
  navigate(route) {
    this.state.currentRoute = route;
    if (route !== 'catalog') {
      // Don't necessarily clear search query, but keep page state clean
    }
    this.render();
  },

  handlePopState() {
    this.render();
  },

  // Filtering Controls
  filterByCity(cityId) {
    this.state.selectedCity = cityId;
    this.state.currentRoute = 'catalog';
    this.render();
  },

  filterByCategory(catId) {
    this.state.selectedCategory = catId;
    this.state.currentRoute = 'catalog';
    this.render();
  },

  filterByMaker(makerId) {
    this.state.selectedMaker = makerId;
    this.state.currentRoute = 'catalog';
    this.render();
  },

  filterByRating(minRating) {
    this.state.minRating = minRating;
    this.render();
  },

  handlePriceSlider(val) {
    this.state.maxPrice = parseInt(val, 10);
    this.render();
  },

  handleSortChange(val) {
    this.state.sortBy = val;
    this.render();
  },

  handleSearchInput(query) {
    this.state.searchQuery = query;
    const suggestionsEl = document.getElementById('search-suggestions');
    if (!suggestionsEl) return;

    if (!query || query.trim().length < 2) {
      suggestionsEl.classList.add('hidden');
      return;
    }

    const q = query.toLowerCase().trim();
    const matches = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.city.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    ).slice(0, 5);

    if (matches.length === 0) {
      suggestionsEl.innerHTML = `
        <div class="p-3 text-slate-500 text-xs">No matching crafts found</div>
      `;
    } else {
      suggestionsEl.innerHTML = `
        <div class="p-2 border-b border-slate-100 text-[10px] uppercase font-bold text-slate-400">Products & Cities</div>
        ${matches.map(m => `
          <div 
            onclick="App.openProductModal('${m.id}')"
            class="flex items-center gap-3 p-2.5 hover:bg-amber-50 cursor-pointer border-b border-slate-50 last:border-0"
          >
            <img src="${m.image}" class="w-10 h-10 rounded-lg object-cover" />
            <div class="flex-1">
              <span class="font-bold text-slate-900 block truncate">${m.name}</span>
              <span class="text-[10px] text-amber-800">Made in ${m.city} • ₹${m.price}</span>
            </div>
          </div>
        `).join('')}
        <button onclick="App.executeSearch('${query}')" class="w-full text-center py-2 bg-indigo-950 text-white font-bold text-xs">
          View all results for "${query}" →
        </button>
      `;
    }
    suggestionsEl.classList.remove('hidden');
  },

  executeSearch(query) {
    this.state.searchQuery = query;
    const suggestionsEl = document.getElementById('search-suggestions');
    if (suggestionsEl) suggestionsEl.classList.add('hidden');
    this.state.currentRoute = 'catalog';
    this.render();
  },

  clearSearch() {
    this.state.searchQuery = '';
    const suggestionsEl = document.getElementById('search-suggestions');
    if (suggestionsEl) suggestionsEl.classList.add('hidden');
    this.render();
  },

  resetAllFilters() {
    this.state.selectedCity = null;
    this.state.selectedCategory = null;
    this.state.selectedMaker = null;
    this.state.searchQuery = '';
    this.state.maxPrice = 5000;
    this.state.minRating = null;
    this.state.sortBy = 'featured';
    this.render();
    this.showToast("All filters have been reset", "info");
  },

  // Modals Management
  openProductModal(productId) {
    this.state.selectedProductId = productId;
    this.state.activeModal = 'product';
    this.render();
  },

  closeProductModal(e) {
    if (e && e.target && e.target.id !== 'product-modal-backdrop' && !e.target.closest('button')) {
      return;
    }
    this.state.activeModal = null;
    this.state.selectedProductId = null;
    this.render();
  },

  toggleCartDrawer() {
    if (this.state.activeModal === 'cart') {
      this.state.activeModal = null;
    } else {
      this.state.activeModal = 'cart';
    }
    this.render();
  },

  showWishlistModal() {
    this.state.activeModal = 'wishlist';
    this.render();
  },

  closeWishlistModal() {
    this.state.activeModal = null;
    this.render();
  },

  showLoginModal(tab = 'buyer') {
    this.state.loginRoleTab = tab;
    this.state.activeModal = 'login';
    this.render();
  },

  closeLoginModal() {
    this.state.activeModal = null;
    this.render();
  },

  setLoginRoleTab(tab) {
    this.state.loginRoleTab = tab;
    this.render();
  },

  openAddProductModal() {
    this.state.activeModal = 'addProduct';
    this.render();
  },

  closeAddProductModal() {
    this.state.activeModal = null;
    this.render();
  },

  // Cart Operations
  addToCart(productId, qty = 1) {
    const existing = this.state.cart.find(i => i.id === productId);
    if (existing) {
      existing.quantity += qty;
    } else {
      this.state.cart.push({ id: productId, quantity: qty });
    }
    this.saveCart();
    this.render();

    const prod = PRODUCTS.find(p => p.id === productId);
    this.showToast(`Added "${prod ? prod.name : 'Product'}" to direct cart!`, 'success');
  },

  updateCartQuantity(productId, newQty) {
    if (newQty <= 0) {
      this.removeFromCart(productId);
    } else {
      const item = this.state.cart.find(i => i.id === productId);
      if (item) item.quantity = newQty;
      this.saveCart();
      this.render();
    }
  },

  removeFromCart(productId) {
    this.state.cart = this.state.cart.filter(i => i.id !== productId);
    this.saveCart();
    this.render();
    this.showToast("Item removed from cart", "info");
  },

  buyNow(productId) {
    this.addToCart(productId, 1);
    this.closeProductModal();
    this.startCheckout();
  },

  applyCoupon(code) {
    const cleanCode = (code || '').trim().toUpperCase();
    if (cleanCode === 'WEAVER10' || cleanCode === 'PANIPAT') {
      this.state.appliedCoupon = cleanCode;
      this.showToast(`🎉 Coupon ${cleanCode} applied!`, 'success');
    } else {
      this.state.appliedCoupon = null;
      this.showToast('Invalid coupon. Try WEAVER10 or PANIPAT', 'error');
    }
    this.render();
  },

  // Wishlist Operations
  toggleWishlist(productId) {
    const idx = this.state.wishlist.indexOf(productId);
    if (idx > -1) {
      this.state.wishlist.splice(idx, 1);
      this.showToast("Removed from Wishlist", "info");
    } else {
      this.state.wishlist.push(productId);
      this.showToast("Added to Wishlist ❤️", "success");
    }
    this.saveWishlist();
    this.render();
  },

  // Pincode Delivery Simulation
  checkPincodeDelivery(city) {
    const pinInput = document.getElementById('pincode-check-input');
    const resEl = document.getElementById('pincode-result');
    if (!pinInput || !resEl) return;

    const pin = pinInput.value.trim();
    if (pin.length !== 6 || isNaN(pin)) {
      resEl.innerHTML = `<span class="text-rose-600 font-bold">Please enter a valid 6-digit Indian pincode</span>`;
      return;
    }

    resEl.innerHTML = `
      <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-1">
        <div class="font-bold">✓ Direct Delivery Available to ${pin}</div>
        <div class="text-[10px] text-slate-600">Dispatched directly from ${city} loom cluster via Bluedart / SpeedPost. Estimated 3-4 working days. Cash on delivery available.</div>
      </div>
    `;
  },

  // Checkout Flow
  startCheckout() {
    if (this.state.cart.length === 0) {
      this.showToast("Your cart is empty!", "error");
      return;
    }
    this.state.activeModal = null;
    this.state.checkoutStep = 1;
    this.state.currentRoute = 'checkout';
    this.render();
  },

  setCheckoutStep(step) {
    this.state.checkoutStep = step;
    this.render();
  },

  prefillDemoAddress() {
    this.state.shippingAddress = {
      name: 'Pooja Sharma',
      phone: '9811234567',
      pincode: '110049',
      city: 'New Delhi',
      street: 'A-42, South Extension Part II',
      state: 'Delhi'
    };
    this.render();
    this.showToast("Demo address populated!", "info");
  },

  submitAddressForm() {
    const name = document.getElementById('ship-name')?.value;
    const phone = document.getElementById('ship-phone')?.value;
    const pincode = document.getElementById('ship-pincode')?.value;
    const city = document.getElementById('ship-city')?.value;
    const street = document.getElementById('ship-street')?.value;
    const state = document.getElementById('ship-state')?.value;

    this.state.shippingAddress = { name, phone, pincode, city, street, state };
    this.setCheckoutStep(2); // Go to Payment selection
  },

  setPaymentMethod(method) {
    this.state.paymentMethod = method;
    this.render();
  },

  triggerSimulatedPayment() {
    this.setCheckoutStep(3); // Show Spinner Gateway

    // Simulate 2-second realistic weaver gateway authorization
    setTimeout(() => {
      this.state.lastOrderId = 'ANTR-PAN-' + Math.floor(10000 + Math.random() * 90000);
      
      // Add order to Maker Orders list
      const subtotal = this.state.cart.reduce((sum, item) => {
        const prod = PRODUCTS.find(p => p.id === item.id);
        return sum + (prod ? prod.price * item.quantity : 0);
      }, 0);

      this.state.makerOrders.unshift({
        id: this.state.lastOrderId,
        productName: PRODUCTS.find(p => p.id === this.state.cart[0]?.id)?.name || "Handloom Collection",
        destination: `${this.state.shippingAddress.city} (${this.state.shippingAddress.pincode})`,
        amount: subtotal,
        status: "Pending Dispatch"
      });

      // Clear cart
      this.state.cart = [];
      this.saveCart();

      this.setCheckoutStep(4); // Order Confirmed
      this.showToast("Payment Successful! Order placed directly with maker.", "success");
    }, 2000);
  },

  // Maker Operations
  markOrderShipped(orderId) {
    const order = this.state.makerOrders.find(o => o.id === orderId);
    if (order) {
      order.status = "Shipped";
      this.render();
      this.showToast(`Order ${orderId} marked as Shipped via SpeedPost!`, "success");
    }
  },

  submitNewProduct() {
    const name = document.getElementById('new-prod-name')?.value;
    const cat = document.getElementById('new-prod-cat')?.value;
    const price = parseInt(document.getElementById('new-prod-price')?.value, 10);
    const mrp = parseInt(document.getElementById('new-prod-mrp')?.value, 10);
    const desc = document.getElementById('new-prod-desc')?.value;

    if (!name || isNaN(price)) {
      this.showToast("Please provide product title and price", "error");
      return;
    }

    const newProd = {
      id: "pan-custom-" + Date.now(),
      name: name,
      city: "Panipat",
      category: cat,
      makerId: "shiva_creations",
      price: price,
      mrp: mrp || Math.round(price * 1.8),
      rating: 5.0,
      reviewsCount: 1,
      isFeatured: true,
      isNewArrival: true,
      image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
      description: desc || "Crafted directly in Panipat weaving cluster.",
      specs: { "Origin": "Panipat Weaver Guild, Haryana", "Maker": "Shiva Handloom Creations" }
    };

    PRODUCTS.unshift(newProd);
    this.closeAddProductModal();
    this.render();
    this.showToast("New handloom product added to live marketplace!", "success");
  },

  // User / Persona Management
  loginAsDemo(role) {
    if (role === 'buyer') {
      this.state.user = {
        name: 'Pooja Sharma',
        role: 'buyer',
        city: 'New Delhi'
      };
      this.state.currentRoute = 'home';
      this.showToast("Logged in as Buyer: Pooja Sharma (Delhi)", "success");
    } else {
      this.state.user = {
        name: 'Rameshwar Sharma',
        role: 'maker',
        brand: 'Shiva Handloom Creations',
        city: 'Panipat'
      };
      this.state.currentRoute = 'maker-dashboard';
      this.showToast("Logged in as Maker: Shiva Creations (Panipat)", "success");
    }
    this.saveUser();
    this.closeLoginModal();
    this.render();
  },

  toggleDemoRole() {
    if (this.state.user.role === 'buyer') {
      this.loginAsDemo('maker');
    } else {
      this.loginAsDemo('buyer');
    }
  },

  toggleCityDropdown() {
    const el = document.getElementById('city-header-dropdown');
    if (el) el.classList.toggle('hidden');
  },

  toggleUserMenu() {
    const el = document.getElementById('user-header-dropdown');
    if (el) el.classList.toggle('hidden');
  },

  showDemoInfoModal() {
    alert("Anantrang Prototype Guide:\n\n• Origin Seals: Verified certification assigned to each city cluster (Made in Panipat, etc.).\n• Platform Commission: 7% standard fee shown transparently at checkout and in the Maker Dashboard.\n• You can switch roles between Buyer (Pooja) and Maker (Shiva Handloom) using the profile menu.");
  },

  // Toast Notification
  showToast(msg, type = 'info') {
    const existing = document.getElementById('app-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = `fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl shadow-2xl text-xs sm:text-sm font-bold flex items-center gap-2 animate-toast ${type === 'success' ? 'bg-indigo-950 text-white border border-amber-400' : (type === 'error' ? 'bg-rose-700 text-white' : 'bg-slate-900 text-white')}`;
    
    let icon = 'ℹ️';
    if (type === 'success') icon = '✨';
    if (type === 'error') icon = '⚠️';

    toast.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }
};

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => App.init());
