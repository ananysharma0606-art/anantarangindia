// Anantrang Marketplace - Views & Modals (Catalog, Product Modal, Cart, Checkout, Maker Dashboard, Login)

const Views = {
  // ==========================================
  // CATALOG / LISTING PAGE
  // ==========================================
  renderCatalog(state) {
    let filtered = [...PRODUCTS];

    // Filter by Search
    if (state.searchQuery && state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        getMakerById(p.makerId).name.toLowerCase().includes(q)
      );
    }

    // Filter by City
    if (state.selectedCity) {
      filtered = filtered.filter(p => p.city.toLowerCase() === state.selectedCity.toLowerCase());
    }

    // Filter by Category
    if (state.selectedCategory) {
      filtered = filtered.filter(p => p.category === state.selectedCategory);
    }

    // Filter by Maker
    if (state.selectedMaker) {
      filtered = filtered.filter(p => p.makerId === state.selectedMaker);
    }

    // Filter by Max Price
    if (state.maxPrice) {
      filtered = filtered.filter(p => p.price <= state.maxPrice);
    }

    // Filter by Min Rating
    if (state.minRating) {
      filtered = filtered.filter(p => p.rating >= state.minRating);
    }

    // Sorting
    if (state.sortBy === 'price_asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price_desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (state.sortBy === 'newest') {
      filtered.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    } else {
      // Default: Popularity / Featured
      filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    const currentCity = state.selectedCity ? CITIES.find(c => c.id === state.selectedCity) : null;
    const currentCategory = state.selectedCategory ? CATEGORIES.find(c => c.id === state.selectedCategory) : null;

    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <!-- Breadcrumb & Header -->
        <div class="mb-6">
          <div class="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <span class="cursor-pointer hover:text-indigo-950" onclick="App.navigate('home')">Home</span>
            <span>/</span>
            <span class="font-bold text-slate-800">
              ${currentCity ? `${currentCity.name} Collection` : (currentCategory ? currentCategory.name : 'All Products')}
            </span>
          </div>

          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div class="flex items-center gap-2">
                <h1 class="text-2xl sm:text-3xl font-serif font-black text-indigo-950">
                  ${currentCity ? `${currentCity.name} Craft Market` : (currentCategory ? currentCategory.name : 'Direct Artisan Catalog')}
                </h1>
                ${currentCity && currentCity.isLaunchCity ? `
                  <span class="origin-seal-panipat text-xs">🚀 Launch City</span>
                ` : ''}
              </div>
              <p class="text-xs sm:text-sm text-slate-600 mt-1">
                ${currentCity ? currentCity.tagline : 'Authentic origin-certified products sold directly by registered manufacturers.'}
              </p>
            </div>

            <!-- Sorting Dropdown -->
            <div class="flex items-center gap-2 shrink-0">
              <span class="text-xs text-slate-500 font-medium">Sort by:</span>
              <select 
                onchange="App.handleSortChange(this.value)"
                class="text-xs font-semibold bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/50 cursor-pointer"
              >
                <option value="featured" ${state.sortBy === 'featured' ? 'selected' : ''}>Featured & Popular</option>
                <option value="price_asc" ${state.sortBy === 'price_asc' ? 'selected' : ''}>Price: Low to High</option>
                <option value="price_desc" ${state.sortBy === 'price_desc' ? 'selected' : ''}>Price: High to Low</option>
                <option value="rating" ${state.sortBy === 'rating' ? 'selected' : ''}>Highest Rated (★ 4.8+)</option>
                <option value="newest" ${state.sortBy === 'newest' ? 'selected' : ''}>New Arrivals</option>
              </select>
            </div>
          </div>

          <!-- Active Filter Tags -->
          ${(state.selectedCity || state.selectedCategory || state.selectedMaker || state.searchQuery || state.minRating || state.maxPrice < 5000) ? `
            <div class="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-slate-200">
              <span class="text-xs text-slate-500 font-medium">Active Filters:</span>
              
              ${state.searchQuery ? `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-medium">
                  Search: "${state.searchQuery}"
                  <button onclick="App.clearSearch()" class="hover:text-red-700">×</button>
                </span>
              ` : ''}

              ${state.selectedCity ? `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-medium">
                  City: ${currentCity?.name}
                  <button onclick="App.filterByCity(null)" class="hover:text-red-700">×</button>
                </span>
              ` : ''}

              ${state.selectedCategory ? `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-950 text-xs font-medium">
                  Category: ${currentCategory?.name}
                  <button onclick="App.filterByCategory(null)" class="hover:text-red-700">×</button>
                </span>
              ` : ''}

              ${state.selectedMaker ? `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-200 text-slate-900 text-xs font-medium">
                  Maker: ${getMakerById(state.selectedMaker).name}
                  <button onclick="App.filterByMaker(null)" class="hover:text-red-700">×</button>
                </span>
              ` : ''}

              ${state.minRating ? `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-medium">
                  Rating: ${state.minRating}★+
                  <button onclick="App.filterByRating(null)" class="hover:text-red-700">×</button>
                </span>
              ` : ''}

              <button 
                onclick="App.resetAllFilters()" 
                class="text-xs text-rose-600 hover:text-rose-800 font-bold underline ml-2"
              >
                Clear All
              </button>
            </div>
          ` : ''}
        </div>

        <!-- Main Catalog Layout: Sidebar + Product Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          <!-- Filter Sidebar -->
          <aside class="lg:col-span-1 space-y-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm h-fit">
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
              <div class="flex items-center gap-2 font-bold text-sm text-indigo-950">
                ${Icons.filter("w-4 h-4 text-amber-600")}
                <span>Filters</span>
              </div>
              <button onclick="App.resetAllFilters()" class="text-[11px] font-bold text-slate-400 hover:text-rose-600">
                Reset All
              </button>
            </div>

            <!-- City Filter -->
            <div class="space-y-2">
              <h3 class="text-xs font-bold uppercase tracking-wider text-slate-700">Artisan City</h3>
              <div class="space-y-1 max-h-48 overflow-y-auto pr-1 text-xs">
                <label class="flex items-center justify-between p-1.5 rounded-lg hover:bg-amber-50 cursor-pointer ${!state.selectedCity ? 'font-bold text-indigo-950 bg-amber-50/50' : 'text-slate-600'}">
                  <div class="flex items-center gap-2">
                    <input type="radio" name="city-filter" ${!state.selectedCity ? 'checked' : ''} onchange="App.filterByCity(null)" class="text-amber-600 focus:ring-amber-500"/>
                    <span>All Cities</span>
                  </div>
                  <span class="text-slate-400">68</span>
                </label>
                ${CITIES.map(c => `
                  <label class="flex items-center justify-between p-1.5 rounded-lg hover:bg-amber-50 cursor-pointer ${state.selectedCity === c.id ? 'font-bold text-indigo-950 bg-amber-50/80' : 'text-slate-600'}">
                    <div class="flex items-center gap-2">
                      <input type="radio" name="city-filter" ${state.selectedCity === c.id ? 'checked' : ''} onchange="App.filterByCity('${c.id}')" class="text-amber-600 focus:ring-amber-500"/>
                      <span>${c.name} ${c.isLaunchCity ? '🚀' : ''}</span>
                    </div>
                    <span class="text-slate-400 text-[11px]">${PRODUCTS.filter(p => p.city.toLowerCase() === c.name.toLowerCase()).length}</span>
                  </label>
                `).join('')}
              </div>
            </div>

            <!-- Category Filter -->
            <div class="space-y-2 border-t border-slate-100 pt-4">
              <h3 class="text-xs font-bold uppercase tracking-wider text-slate-700">Category</h3>
              <div class="space-y-1 max-h-56 overflow-y-auto pr-1 text-xs">
                <label class="flex items-center justify-between p-1.5 rounded-lg hover:bg-amber-50 cursor-pointer ${!state.selectedCategory ? 'font-bold text-indigo-950 bg-amber-50/50' : 'text-slate-600'}">
                  <div class="flex items-center gap-2">
                    <input type="radio" name="cat-filter" ${!state.selectedCategory ? 'checked' : ''} onchange="App.filterByCategory(null)" class="text-indigo-900"/>
                    <span>All Categories</span>
                  </div>
                  <span class="text-slate-400">68</span>
                </label>
                ${CATEGORIES.map(cat => `
                  <label class="flex items-center justify-between p-1.5 rounded-lg hover:bg-amber-50 cursor-pointer ${state.selectedCategory === cat.id ? 'font-bold text-indigo-950 bg-amber-50/80' : 'text-slate-600'}">
                    <div class="flex items-center gap-2">
                      <input type="radio" name="cat-filter" ${state.selectedCategory === cat.id ? 'checked' : ''} onchange="App.filterByCategory('${cat.id}')" class="text-indigo-900"/>
                      <span>${cat.icon} ${cat.name}</span>
                    </div>
                    <span class="text-slate-400 text-[11px]">${PRODUCTS.filter(p => p.category === cat.id).length}</span>
                  </label>
                `).join('')}
              </div>
            </div>

            <!-- Price Range Filter -->
            <div class="space-y-2 border-t border-slate-100 pt-4 text-xs">
              <div class="flex justify-between items-center">
                <h3 class="font-bold uppercase tracking-wider text-slate-700">Max Price</h3>
                <span class="font-black text-indigo-950 font-sans">₹${(state.maxPrice || 5000).toLocaleString('en-IN')}</span>
              </div>
              <input 
                type="range" 
                min="400" 
                max="5000" 
                step="200" 
                value="${state.maxPrice || 5000}" 
                oninput="App.handlePriceSlider(this.value)"
                class="w-full accent-amber-600 cursor-pointer"
              />
              <div class="flex justify-between text-[10px] text-slate-400">
                <span>₹400</span>
                <span>₹2,500</span>
                <span>₹5,000+</span>
              </div>
            </div>

            <!-- Rating Filter -->
            <div class="space-y-2 border-t border-slate-100 pt-4 text-xs">
              <h3 class="font-bold uppercase tracking-wider text-slate-700">Minimum Rating</h3>
              <div class="space-y-1">
                <button 
                  onclick="App.filterByRating(null)" 
                  class="w-full text-left px-2 py-1 rounded hover:bg-slate-100 ${!state.minRating ? 'font-bold text-indigo-950 bg-amber-50' : 'text-slate-600'}"
                >
                  All Ratings
                </button>
                <button 
                  onclick="App.filterByRating(4.8)" 
                  class="w-full text-left px-2 py-1 rounded hover:bg-slate-100 flex items-center justify-between ${state.minRating === 4.8 ? 'font-bold text-amber-900 bg-amber-50' : 'text-slate-600'}"
                >
                  <span>★ 4.8 & Above</span>
                  <span class="text-slate-400 text-[10px]">Top Rated</span>
                </button>
                <button 
                  onclick="App.filterByRating(4.5)" 
                  class="w-full text-left px-2 py-1 rounded hover:bg-slate-100 flex items-center justify-between ${state.minRating === 4.5 ? 'font-bold text-amber-900 bg-amber-50' : 'text-slate-600'}"
                >
                  <span>★ 4.5 & Above</span>
                  <span class="text-slate-400 text-[10px]">Popular</span>
                </button>
              </div>
            </div>

          </aside>

          <!-- Products Listing Area -->
          <main class="lg:col-span-3">
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs text-slate-500 font-medium">
                Showing <strong>${filtered.length}</strong> authentic products
              </span>
            </div>

            ${filtered.length === 0 ? `
              <div class="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-4">
                <div class="w-16 h-16 mx-auto bg-amber-50 rounded-full flex items-center justify-center text-3xl">
                  🔍
                </div>
                <h3 class="text-lg font-bold text-slate-800">No craft products match your filters</h3>
                <p class="text-xs text-slate-500 max-w-sm mx-auto">
                  Try clearing some filter tags or search terms to browse India's handloom and craft collection.
                </p>
                <button 
                  onclick="App.resetAllFilters()"
                  class="px-5 py-2.5 rounded-xl bg-indigo-950 text-white font-bold text-xs"
                >
                  Reset All Filters
                </button>
              </div>
            ` : `
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                ${filtered.map(prod => Components.renderProductCard(prod, state)).join('')}
              </div>
            `}
          </main>

        </div>

      </div>
    `;
  },

  // ==========================================
  // PRODUCT DETAIL MODAL / VIEW
  // ==========================================
  renderProductModal(productId, state) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return '';

    const maker = getMakerById(product.makerId);
    const inWishlist = state.wishlist.includes(product.id);
    const cartItem = state.cart.find(i => i.id === product.id);
    const isPanipat = product.city.toLowerCase() === 'panipat';
    const savings = product.mrp - product.price;
    const discountPercent = Math.round((savings / product.mrp) * 100);

    return `
      <div id="product-modal-backdrop" class="fixed inset-0 z-50 overflow-y-auto modal-overlay flex items-center justify-center p-3 sm:p-6" onclick="App.closeProductModal(event)">
        <div class="relative bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-100 text-slate-800" onclick="event.stopPropagation()">
          
          <!-- Close Button -->
          <button 
            onclick="App.closeProductModal()"
            class="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 hover:bg-slate-100 shadow text-slate-700 transition"
          >
            ${Icons.x("w-5 h-5")}
          </button>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
            
            <!-- Left: Product Image & Gallery -->
            <div class="space-y-4">
              <div class="relative rounded-2xl overflow-hidden bg-slate-100 h-80 sm:h-96 border border-slate-200">
                <img 
                  id="modal-main-image"
                  src="${product.image}" 
                  alt="${product.name}" 
                  class="w-full h-full object-cover object-center"
                />

                <!-- Origin Seal Badge -->
                <div class="absolute top-3 left-3">
                  <span class="${isPanipat ? 'origin-seal-panipat' : 'origin-seal'} text-xs">
                    ${Icons.badgeCheck("w-3.5 h-3.5 text-amber-700")}
                    Official Seal: Made in ${product.city}
                  </span>
                </div>

                <div class="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-[11px] px-2.5 py-1 rounded-md">
                  Zero Middlemen Sourced
                </div>
              </div>

              <!-- Thumbnails -->
              <div class="flex items-center gap-2">
                <img src="${product.image}" class="w-16 h-16 rounded-xl object-cover border-2 border-amber-600 cursor-pointer shadow-sm" />
                <div class="p-2 rounded-xl bg-amber-50 text-[10px] text-amber-900 border border-amber-200/80 flex-1 flex items-center gap-2">
                  <span class="text-lg">📜</span>
                  <span>Includes numbered Certificate of Authenticity signed by ${maker.name}.</span>
                </div>
              </div>

              <!-- Maker Card inside Modal -->
              <div class="p-4 rounded-2xl bg-gradient-to-br from-amber-50/80 to-indigo-50/50 border border-amber-200/70 space-y-2.5">
                <div class="flex items-center gap-3">
                  <img src="${maker.avatar}" alt="${maker.founder}" class="w-12 h-12 rounded-full object-cover border-2 border-amber-400" />
                  <div>
                    <span class="text-[10px] font-bold text-amber-900 uppercase tracking-wider block">Sold Directly By Artisan Maker</span>
                    <h4 class="font-bold text-sm text-indigo-950">${maker.name}</h4>
                    <p class="text-xs text-slate-500">${maker.founder} • ${maker.city}, ${maker.state}</p>
                  </div>
                </div>
                <div class="text-xs text-slate-600 bg-white/70 p-2.5 rounded-xl border border-white">
                  <span class="font-bold text-emerald-800">✓ ${maker.verifiedBadge}</span>
                  <p class="text-[11px] text-slate-500 mt-0.5">${maker.experienceYears} years practicing hereditary craftsmanship with ${maker.ordersCompleted}+ verified deliveries.</p>
                </div>
              </div>

            </div>

            <!-- Right: Details & Purchase Options -->
            <div class="space-y-5 flex flex-col justify-between">
              
              <div class="space-y-3">
                <div class="flex items-center justify-between text-xs">
                  <span class="text-amber-800 font-bold uppercase tracking-wider">${product.city} Handloom & Craft</span>
                  <button onclick="App.toggleWishlist('${product.id}')" class="flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600">
                    ${Icons.heart("w-4 h-4", inWishlist)}
                    <span>${inWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                  </button>
                </div>

                <h2 class="text-xl sm:text-2xl font-serif font-black text-indigo-950 leading-snug">
                  ${product.name}
                </h2>

                <!-- Rating -->
                <div class="flex items-center gap-2 text-xs">
                  <div class="flex items-center gap-1 bg-amber-100 text-amber-950 font-bold px-2 py-0.5 rounded">
                    ${Icons.star("w-3.5 h-3.5 text-amber-600 fill-amber-600")}
                    <span>${product.rating}</span>
                  </div>
                  <span class="text-slate-500">Based on ${product.reviewsCount} customer reviews</span>
                  <span class="text-slate-300">•</span>
                  <span class="text-emerald-700 font-semibold">100% In Stock</span>
                </div>

                <!-- Price Breakdown Box -->
                <div class="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
                  <div class="flex items-baseline gap-2">
                    <span class="text-2xl sm:text-3xl font-black font-sans text-indigo-950">₹${product.price.toLocaleString('en-IN')}</span>
                    <span class="text-sm text-slate-400 line-through">₹${product.mrp.toLocaleString('en-IN')}</span>
                    <span class="text-xs bg-emerald-600 text-white font-bold px-2 py-0.5 rounded">
                      Save ₹${savings.toLocaleString('en-IN')} (${discountPercent}% OFF)
                    </span>
                  </div>
                  <p class="text-[11px] text-slate-500">
                    Direct workshop price without showroom commissions. Inclusive of all taxes.
                  </p>
                </div>

                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  ${product.description}
                </p>

                <!-- Color Options -->
                ${product.colors ? `
                  <div class="space-y-1.5 text-xs">
                    <span class="font-bold text-slate-700">Artisan Colour:</span>
                    <div class="flex flex-wrap gap-2">
                      ${product.colors.map((c, idx) => `
                        <button class="px-3 py-1.5 rounded-xl border text-xs font-semibold ${idx === 0 ? 'border-amber-600 bg-amber-50 text-amber-950' : 'border-slate-200 text-slate-700'}">
                          ${c}
                        </button>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                <!-- Size Options -->
                ${product.sizes ? `
                  <div class="space-y-1.5 text-xs">
                    <span class="font-bold text-slate-700">Size / Variant:</span>
                    <div class="flex flex-wrap gap-2">
                      ${product.sizes.map((s, idx) => `
                        <button class="px-3 py-1.5 rounded-xl border text-xs font-semibold ${idx === 0 ? 'border-indigo-950 bg-indigo-50 text-indigo-950' : 'border-slate-200 text-slate-700'}">
                          ${s}
                        </button>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                <!-- Pincode Delivery Check -->
                <div class="pt-2 border-t border-slate-100 space-y-2 text-xs">
                  <span class="font-bold text-slate-700 flex items-center gap-1.5">
                    ${Icons.truck("w-4 h-4 text-amber-700")}
                    <span>Direct Weaver Delivery Check</span>
                  </span>
                  <div class="flex items-center gap-2 max-w-sm">
                    <input 
                      type="text" 
                      id="pincode-check-input"
                      placeholder="Enter 6-digit Pincode (e.g. 110001)" 
                      maxlength="6"
                      class="flex-1 px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                    <button 
                      onclick="App.checkPincodeDelivery('${product.city}')" 
                      class="px-4 py-2 rounded-xl bg-slate-800 text-white font-bold text-xs hover:bg-slate-900"
                    >
                      Check
                    </button>
                  </div>
                  <div id="pincode-result" class="text-[11px] text-emerald-800 font-medium">
                    ✓ Direct shipping available to all Indian pincodes via SpeedPost / Bluedart.
                  </div>
                </div>

                <!-- Product Specifications -->
                ${product.specs ? `
                  <div class="pt-2 border-t border-slate-100 space-y-1.5 text-xs">
                    <span class="font-bold text-slate-700">Authentic Specifications:</span>
                    <div class="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-2.5 rounded-xl">
                      ${Object.entries(product.specs).map(([key, val]) => `
                        <div>
                          <span class="text-slate-400 block">${key}</span>
                          <span class="font-semibold text-slate-800">${val}</span>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

              </div>

              <!-- Action Buttons -->
              <div class="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-3">
                <button 
                  onclick="App.addToCart('${product.id}'); App.closeProductModal()"
                  class="w-full sm:flex-1 py-3.5 rounded-xl bg-indigo-950 hover:bg-indigo-900 text-white font-bold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2"
                >
                  ${Icons.shoppingBag("w-4 h-4 text-amber-300")}
                  <span>Add to Cart</span>
                </button>

                <button 
                  onclick="App.buyNow('${product.id}')"
                  class="w-full sm:flex-1 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-indigo-950 font-bold text-xs sm:text-sm shadow-md transition"
                >
                  Buy Now (Instant Checkout)
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    `;
  },

  // ==========================================
  // CART DRAWER / SLIDEOVER
  // ==========================================
  renderCartDrawer(state) {
    const subtotal = state.cart.reduce((sum, item) => {
      const prod = PRODUCTS.find(p => p.id === item.id);
      return sum + (prod ? prod.price * item.quantity : 0);
    }, 0);

    const discount = state.appliedCoupon === 'WEAVER10' ? Math.round(subtotal * 0.1) : 
                     (state.appliedCoupon === 'PANIPAT' ? 150 : 0);
    const shipping = subtotal > 999 || subtotal === 0 ? 0 : 79;
    const finalTotal = Math.max(0, subtotal - discount + shipping);

    return `
      <div id="cart-drawer-backdrop" class="fixed inset-0 z-50 overflow-hidden modal-overlay transition-opacity" onclick="App.toggleCartDrawer()">
        <div class="absolute inset-y-0 right-0 max-w-full flex pl-10" onclick="event.stopPropagation()">
          <div class="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between text-slate-800">
            
            <!-- Drawer Header -->
            <div class="p-5 border-b border-slate-100 flex items-center justify-between bg-amber-50/50">
              <div class="flex items-center gap-2">
                ${Icons.shoppingBag("w-5 h-5 text-indigo-950")}
                <h3 class="font-serif font-black text-lg text-indigo-950">Direct Weaver Cart</h3>
                <span class="bg-amber-200 text-amber-950 text-xs font-bold px-2 py-0.5 rounded-full">
                  ${state.cart.reduce((s, i) => s + i.quantity, 0)} Items
                </span>
              </div>
              <button onclick="App.toggleCartDrawer()" class="p-2 text-slate-400 hover:text-slate-700">
                ${Icons.x("w-5 h-5")}
              </button>
            </div>

            <!-- Cart Items List -->
            <div class="flex-1 overflow-y-auto p-5 space-y-4">
              ${state.cart.length === 0 ? `
                <div class="text-center py-16 space-y-4">
                  <div class="w-16 h-16 mx-auto bg-amber-50 rounded-full flex items-center justify-center text-3xl">
                    🛍️
                  </div>
                  <h4 class="font-bold text-slate-800 text-base">Your cart is empty</h4>
                  <p class="text-xs text-slate-500 max-w-xs mx-auto">
                    Explore Panipat jacquard sheets, brassware, or Banarasi silk straight from artisan workshops.
                  </p>
                  <button 
                    onclick="App.toggleCartDrawer(); App.navigate('catalog')"
                    class="px-5 py-2.5 rounded-xl bg-indigo-950 text-white font-bold text-xs"
                  >
                    Start Shopping
                  </button>
                </div>
              ` : `
                ${state.cart.map(item => {
                  const prod = PRODUCTS.find(p => p.id === item.id);
                  if (!prod) return '';
                  const maker = getMakerById(prod.makerId);
                  const isPanipat = prod.city.toLowerCase() === 'panipat';

                  return `
                    <div class="flex gap-3 p-3 bg-white rounded-2xl border border-slate-200/80 shadow-sm relative">
                      <img src="${prod.image}" alt="${prod.name}" class="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-100" />
                      
                      <div class="flex-1 flex flex-col justify-between text-xs">
                        <div>
                          <div class="flex items-center justify-between">
                            <span class="${isPanipat ? 'origin-seal-panipat' : 'origin-seal'} text-[9px] py-0 px-1.5">
                              ${prod.city}
                            </span>
                            <button onclick="App.removeFromCart('${prod.id}')" class="text-slate-400 hover:text-rose-600">
                              ${Icons.x("w-3.5 h-3.5")}
                            </button>
                          </div>
                          <h4 class="font-bold text-slate-900 mt-1 line-clamp-1">${prod.name}</h4>
                          <span class="text-[10px] text-slate-500">By ${maker.name}</span>
                        </div>

                        <div class="flex items-center justify-between pt-1">
                          <span class="font-black text-indigo-950 font-sans text-sm">₹${(prod.price * item.quantity).toLocaleString('en-IN')}</span>
                          <div class="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50 font-bold">
                            <button onclick="App.updateCartQuantity('${prod.id}', ${item.quantity - 1})" class="px-2 py-0.5 hover:bg-slate-200">-</button>
                            <span class="px-2 py-0.5 text-xs">${item.quantity}</span>
                            <button onclick="App.updateCartQuantity('${prod.id}', ${item.quantity + 1})" class="px-2 py-0.5 hover:bg-slate-200">+</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  `;
                }).join('')}

                <!-- Free Shipping Progress Bar -->
                <div class="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs space-y-1.5">
                  <div class="flex justify-between font-bold text-emerald-900">
                    <span>${subtotal >= 999 ? '🎉 You unlocked FREE Weaver Delivery!' : `Add ₹${(999 - subtotal).toLocaleString('en-IN')} more for FREE delivery`}</span>
                  </div>
                  <div class="w-full bg-emerald-200 h-1.5 rounded-full overflow-hidden">
                    <div class="bg-emerald-600 h-full transition-all" style="width: ${Math.min(100, (subtotal / 999) * 100)}%"></div>
                  </div>
                </div>

                <!-- Promo Code Box -->
                <div class="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2 text-xs">
                  <span class="font-bold text-slate-700">Apply Weaver Promo Code:</span>
                  <div class="flex gap-2">
                    <input 
                      type="text" 
                      id="cart-coupon-input"
                      placeholder="Try WEAVER10 or PANIPAT"
                      value="${state.appliedCoupon || ''}"
                      class="flex-1 px-3 py-1.5 border border-slate-300 rounded-xl text-xs uppercase uppercase focus:outline-none"
                    />
                    <button 
                      onclick="App.applyCoupon(document.getElementById('cart-coupon-input').value)"
                      class="px-3 py-1.5 bg-indigo-950 text-white font-bold rounded-xl text-xs"
                    >
                      Apply
                    </button>
                  </div>
                  ${state.appliedCoupon ? `
                    <p class="text-[11px] text-emerald-700 font-bold">✓ Promo code "${state.appliedCoupon}" applied successfully!</p>
                  ` : `
                    <p class="text-[10px] text-slate-400">Use code <strong>WEAVER10</strong> for 10% off or <strong>PANIPAT</strong> for ₹150 off</p>
                  `}
                </div>
              `}
            </div>

            <!-- Drawer Footer Summary -->
            ${state.cart.length > 0 ? `
              <div class="p-5 border-t border-slate-200 bg-white space-y-3">
                <div class="space-y-1.5 text-xs text-slate-600">
                  <div class="flex justify-between"><span>Items Subtotal:</span><span class="font-bold text-slate-900">₹${subtotal.toLocaleString('en-IN')}</span></div>
                  ${discount > 0 ? `<div class="flex justify-between text-emerald-700 font-bold"><span>Promo Discount:</span><span>-₹${discount.toLocaleString('en-IN')}</span></div>` : ''}
                  <div class="flex justify-between">
                    <span>Direct Weaver Delivery:</span>
                    <span>${shipping === 0 ? '<strong class="text-emerald-700">FREE</strong>' : `₹${shipping}`}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Protective Packaging:</span>
                    <span class="text-emerald-700 font-bold">FREE (Artisan Guild)</span>
                  </div>
                  <div class="pt-2 border-t border-slate-100 flex justify-between text-sm font-black text-indigo-950">
                    <span>Total Payable:</span>
                    <span class="text-base font-sans font-black">₹${finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button 
                  onclick="App.toggleCartDrawer(); App.startCheckout()"
                  class="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-indigo-950 font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                >
                  <span>Proceed to Direct Checkout</span>
                  ${Icons.arrowRight("w-4 h-4")}
                </button>
              </div>
            ` : ''}

          </div>
        </div>
      </div>
    `;
  },

  // ==========================================
  // CHECKOUT & SIMULATED PAYMENT FLOW
  // ==========================================
  renderCheckout(state) {
    const subtotal = state.cart.reduce((sum, item) => {
      const prod = PRODUCTS.find(p => p.id === item.id);
      return sum + (prod ? prod.price * item.quantity : 0);
    }, 0);

    const discount = state.appliedCoupon === 'WEAVER10' ? Math.round(subtotal * 0.1) : 
                     (state.appliedCoupon === 'PANIPAT' ? 150 : 0);
    const shipping = subtotal > 999 || subtotal === 0 ? 0 : 79;
    const finalTotal = Math.max(0, subtotal - discount + shipping);

    // Platform Commission (7%) and Maker Direct Payout (93%)
    const platformCommission = Math.round(finalTotal * 0.07);
    const makerPayout = finalTotal - platformCommission;

    const step = state.checkoutStep || 1;

    return `
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <!-- Checkout Steps Progress Bar -->
        <div class="mb-8">
          <div class="flex items-center justify-between max-w-2xl mx-auto relative">
            <div class="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
            <div class="absolute top-1/2 left-0 h-0.5 bg-amber-600 -translate-y-1/2 z-0 transition-all duration-500" style="width: ${((step - 1) / 3) * 100}%"></div>

            <!-- Step 1 -->
            <div class="relative z-10 flex flex-col items-center">
              <div class="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-amber-600 text-white ring-4 ring-amber-100' : 'bg-slate-200 text-slate-500'}">
                1
              </div>
              <span class="text-[11px] font-semibold mt-1.5 ${step >= 1 ? 'text-indigo-950 font-bold' : 'text-slate-400'}">Delivery Address</span>
            </div>

            <!-- Step 2 -->
            <div class="relative z-10 flex flex-col items-center">
              <div class="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-amber-600 text-white ring-4 ring-amber-100' : 'bg-slate-200 text-slate-500'}">
                2
              </div>
              <span class="text-[11px] font-semibold mt-1.5 ${step >= 2 ? 'text-indigo-950 font-bold' : 'text-slate-400'}">Payment Method</span>
            </div>

            <!-- Step 3 -->
            <div class="relative z-10 flex flex-col items-center">
              <div class="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-amber-600 text-white ring-4 ring-amber-100' : 'bg-slate-200 text-slate-500'}">
                3
              </div>
              <span class="text-[11px] font-semibold mt-1.5 ${step >= 3 ? 'text-indigo-950 font-bold' : 'text-slate-400'}">Verifying Payment</span>
            </div>

            <!-- Step 4 -->
            <div class="relative z-10 flex flex-col items-center">
              <div class="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${step >= 4 ? 'bg-emerald-600 text-white ring-4 ring-emerald-100' : 'bg-slate-200 text-slate-500'}">
                4
              </div>
              <span class="text-[11px] font-semibold mt-1.5 ${step >= 4 ? 'text-emerald-900 font-bold' : 'text-slate-400'}">Order Confirmed</span>
            </div>
          </div>
        </div>

        <!-- ========================================== -->
        <!-- STEP 1: DELIVERY ADDRESS -->
        <!-- ========================================== -->
        ${step === 1 ? `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div class="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div class="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 class="text-xl font-serif font-black text-indigo-950">Shipping & Delivery Details</h2>
                  <p class="text-xs text-slate-500">Shipped directly from city cluster workshops</p>
                </div>
                <button 
                  onclick="App.prefillDemoAddress()"
                  class="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 font-bold text-xs hover:bg-amber-200 transition flex items-center gap-1"
                >
                  <span>⚡ Fill Demo Address</span>
                </button>
              </div>

              <form onsubmit="event.preventDefault(); App.submitAddressForm()" class="space-y-4 text-xs">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block font-bold text-slate-700 mb-1">Full Name *</label>
                    <input type="text" id="ship-name" required value="${state.shippingAddress.name || 'Pooja Sharma'}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500/50" />
                  </div>
                  <div>
                    <label class="block font-bold text-slate-700 mb-1">Mobile Number (+91) *</label>
                    <input type="tel" id="ship-phone" required value="${state.shippingAddress.phone || '9811234567'}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500/50" />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block font-bold text-slate-700 mb-1">Pincode *</label>
                    <input type="text" id="ship-pincode" required maxlength="6" value="${state.shippingAddress.pincode || '110049'}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500/50" />
                  </div>
                  <div>
                    <label class="block font-bold text-slate-700 mb-1">City / Town *</label>
                    <input type="text" id="ship-city" required value="${state.shippingAddress.city || 'New Delhi'}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500/50" />
                  </div>
                </div>

                <div>
                  <label class="block font-bold text-slate-700 mb-1">Flat, House no., Building, Street *</label>
                  <input type="text" id="ship-street" required value="${state.shippingAddress.street || 'A-42, South Extension Part II'}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500/50" />
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block font-bold text-slate-700 mb-1">State *</label>
                    <select id="ship-state" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500/50">
                      <option value="Delhi" selected>Delhi</option>
                      <option value="Haryana">Haryana</option>
                      <option value="Uttar Pradesh">Uttar Pradesh</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Rajasthan">Rajasthan</option>
                    </select>
                  </div>
                  <div>
                    <label class="block font-bold text-slate-700 mb-1">Landmark (Optional)</label>
                    <input type="text" id="ship-landmark" value="Near Heritage Park" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500/50" />
                  </div>
                </div>

                <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button type="button" onclick="App.navigate('catalog')" class="text-slate-500 hover:text-slate-800 font-bold">
                    ← Back to Catalog
                  </button>
                  <button type="submit" class="px-7 py-3 rounded-xl bg-indigo-950 text-white font-bold text-xs sm:text-sm hover:bg-indigo-900 shadow-md">
                    Continue to Payment Method →
                  </button>
                </div>
              </form>
            </div>

            <!-- Summary Col -->
            <div class="lg:col-span-5 space-y-4">
              ${this.renderOrderSummaryCard(state, subtotal, discount, shipping, finalTotal, platformCommission, makerPayout)}
            </div>
          </div>
        ` : ''}

        <!-- ========================================== -->
        <!-- STEP 2: PAYMENT METHOD SELECTION -->
        <!-- ========================================== -->
        ${step === 2 ? `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div class="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div class="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 class="text-xl font-serif font-black text-indigo-950">Select Payment Method</h2>
                  <p class="text-xs text-slate-500">Demo payment simulation (NO real money charged)</p>
                </div>
                <span class="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-1 rounded-md">
                  🔒 Safe & Encrypted
                </span>
              </div>

              <!-- Payment Method Tabs -->
              <div class="space-y-3">
                
                <!-- Option A: UPI -->
                <div class="p-4 rounded-2xl border ${state.paymentMethod === 'upi' ? 'border-amber-600 bg-amber-50/40 ring-2 ring-amber-500/20' : 'border-slate-200'} cursor-pointer transition" onclick="App.setPaymentMethod('upi')">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <input type="radio" name="payment-method" ${state.paymentMethod === 'upi' ? 'checked' : ''} class="text-amber-600 focus:ring-amber-500" />
                      <div class="font-bold text-sm text-indigo-950 flex items-center gap-2">
                        <span>UPI (Instant QR Code / Virtual ID)</span>
                        <span class="bg-amber-200 text-amber-950 text-[10px] font-black px-1.5 py-0.2 rounded">Fastest</span>
                      </div>
                    </div>
                    <span class="text-xs text-slate-400">GPay, PhonePe, Paytm, BHIM</span>
                  </div>

                  ${state.paymentMethod === 'upi' ? `
                    <div class="mt-4 pt-4 border-t border-amber-200/60 space-y-4 text-xs">
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                        <div class="text-center p-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
                          <!-- Simulated QR Canvas -->
                          <div class="w-36 h-36 mx-auto bg-slate-900 rounded-xl flex flex-col items-center justify-center text-white p-2">
                            <div class="w-28 h-28 bg-white p-1 rounded-lg flex flex-col items-center justify-center">
                              <!-- SVG QR Code pattern -->
                              <svg class="w-full h-full text-slate-950" viewBox="0 0 100 100" fill="currentColor">
                                <rect x="5" y="5" width="25" height="25" rx="3" fill="none" stroke="currentColor" stroke-width="5"/>
                                <rect x="12" y="12" width="11" height="11"/>
                                <rect x="70" y="5" width="25" height="25" rx="3" fill="none" stroke="currentColor" stroke-width="5"/>
                                <rect x="77" y="12" width="11" height="11"/>
                                <rect x="5" y="70" width="25" height="25" rx="3" fill="none" stroke="currentColor" stroke-width="5"/>
                                <rect x="12" y="77" width="11" height="11"/>
                                <rect x="45" y="10" width="10" height="20"/>
                                <rect x="40" y="40" width="20" height="20"/>
                                <rect x="10" y="45" width="20" height="10"/>
                                <rect x="70" y="45" width="20" height="10"/>
                                <rect x="45" y="70" width="10" height="20"/>
                                <rect x="70" y="70" width="10" height="10"/>
                                <rect x="85" y="85" width="10" height="10"/>
                              </svg>
                            </div>
                          </div>
                          <span class="text-[10px] text-slate-500 font-semibold mt-2 block">Scan using any UPI App</span>
                        </div>

                        <div class="space-y-3">
                          <label class="block font-bold text-slate-700">Or Enter UPI ID / VPA:</label>
                          <input type="text" id="upi-id-input" value="ananya@okhdfcbank" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono" />
                          <button 
                            type="button" 
                            onclick="App.triggerSimulatedPayment()"
                            class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition flex items-center justify-center gap-1.5"
                          >
                            <span>✓ Simulate Instant UPI Approval</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ` : ''}
                </div>

                <!-- Option B: Cards -->
                <div class="p-4 rounded-2xl border ${state.paymentMethod === 'card' ? 'border-amber-600 bg-amber-50/40 ring-2 ring-amber-500/20' : 'border-slate-200'} cursor-pointer transition" onclick="App.setPaymentMethod('card')">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <input type="radio" name="payment-method" ${state.paymentMethod === 'card' ? 'checked' : ''} class="text-amber-600" />
                      <span class="font-bold text-sm text-indigo-950">Credit / Debit Card (RuPay, Visa, Mastercard)</span>
                    </div>
                    <span class="text-xs text-slate-400">All Indian Banks</span>
                  </div>

                  ${state.paymentMethod === 'card' ? `
                    <div class="mt-4 pt-4 border-t border-amber-200/60 space-y-3 text-xs">
                      <div>
                        <label class="block font-bold text-slate-700 mb-1">Card Number</label>
                        <input type="text" value="4532 •••• •••• 8910" readonly class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono bg-white" />
                      </div>
                      <div class="grid grid-cols-2 gap-3">
                        <div>
                          <label class="block font-bold text-slate-700 mb-1">Expiry</label>
                          <input type="text" value="12/28" readonly class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono bg-white" />
                        </div>
                        <div>
                          <label class="block font-bold text-slate-700 mb-1">CVV</label>
                          <input type="password" value="•••" readonly class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono bg-white" />
                        </div>
                      </div>
                    </div>
                  ` : ''}
                </div>

                <!-- Option C: Net Banking -->
                <div class="p-4 rounded-2xl border ${state.paymentMethod === 'netbanking' ? 'border-amber-600 bg-amber-50/40 ring-2 ring-amber-500/20' : 'border-slate-200'} cursor-pointer transition" onclick="App.setPaymentMethod('netbanking')">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <input type="radio" name="payment-method" ${state.paymentMethod === 'netbanking' ? 'checked' : ''} class="text-amber-600" />
                      <span class="font-bold text-sm text-indigo-950">Net Banking</span>
                    </div>
                    <span class="text-xs text-slate-400">HDFC, SBI, ICICI, Axis</span>
                  </div>
                  ${state.paymentMethod === 'netbanking' ? `
                    <div class="mt-3 pt-3 border-t border-amber-200/60 flex flex-wrap gap-2 text-xs">
                      <span class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-semibold">HDFC Bank</span>
                      <span class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-semibold">State Bank of India</span>
                      <span class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-semibold">ICICI Bank</span>
                      <span class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-semibold">Axis Bank</span>
                    </div>
                  ` : ''}
                </div>

                <!-- Option D: Cash on Delivery -->
                <div class="p-4 rounded-2xl border ${state.paymentMethod === 'cod' ? 'border-amber-600 bg-amber-50/40 ring-2 ring-amber-500/20' : 'border-slate-200'} cursor-pointer transition" onclick="App.setPaymentMethod('cod')">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <input type="radio" name="payment-method" ${state.paymentMethod === 'cod' ? 'checked' : ''} class="text-amber-600" />
                      <span class="font-bold text-sm text-indigo-950">Cash on Delivery (COD)</span>
                    </div>
                    <span class="text-xs text-emerald-700 font-bold">Available</span>
                  </div>
                  ${state.paymentMethod === 'cod' ? `
                    <p class="mt-2 text-xs text-slate-500">Pay via cash or UPI to the courier upon doorstep delivery.</p>
                  ` : ''}
                </div>

              </div>

              <!-- Action Bar -->
              <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button type="button" onclick="App.setCheckoutStep(1)" class="text-slate-500 hover:text-slate-800 font-bold text-xs">
                  ← Back to Address
                </button>
                <button 
                  type="button" 
                  onclick="App.triggerSimulatedPayment()"
                  class="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-indigo-950 font-bold text-sm shadow-md transition"
                >
                  Pay ₹${finalTotal.toLocaleString('en-IN')} & Place Order →
                </button>
              </div>

            </div>

            <!-- Summary Col -->
            <div class="lg:col-span-5 space-y-4">
              ${this.renderOrderSummaryCard(state, subtotal, discount, shipping, finalTotal, platformCommission, makerPayout)}
            </div>
          </div>
        ` : ''}

        <!-- ========================================== -->
        <!-- STEP 3: PROCESSING PAYMENT SPINNER SCREEN -->
        <!-- ========================================== -->
        ${step === 3 ? `
          <div class="max-w-md mx-auto bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center space-y-6">
            <div class="w-20 h-20 mx-auto rounded-full bg-amber-50 border-4 border-amber-500 border-t-transparent animate-spin flex items-center justify-center">
            </div>
            <div class="space-y-2">
              <h3 class="text-xl font-serif font-black text-indigo-950">Authorizing Payment...</h3>
              <p class="text-xs text-slate-500 leading-relaxed">
                Connecting directly with the Panipat Artisan Settlement Gateway. Validating city origin serial certificate...
              </p>
            </div>
            <div class="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-1 text-left">
              <div class="flex justify-between"><span>Buyer Transfer:</span><span class="font-bold text-slate-900">₹${finalTotal.toLocaleString('en-IN')}</span></div>
              <div class="flex justify-between text-emerald-700"><span>Direct Maker Allocation (93%):</span><span class="font-bold">₹${makerPayout.toLocaleString('en-IN')}</span></div>
              <div class="flex justify-between text-amber-800"><span>Platform Commission (7%):</span><span class="font-bold">₹${platformCommission.toLocaleString('en-IN')}</span></div>
            </div>
            <p class="text-[11px] text-slate-400 italic">Please do not refresh or hit the back button.</p>
          </div>
        ` : ''}

        <!-- ========================================== -->
        <!-- STEP 4: ORDER SUCCESS PAGE WITH FEE SPLIT -->
        <!-- ========================================== -->
        ${step === 4 ? `
          <div class="max-w-3xl mx-auto space-y-8">
            
            <!-- Confirmed Header Card -->
            <div class="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-200 shadow-lg text-center space-y-4">
              <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                ${Icons.checkCircle("w-10 h-10")}
              </div>

              <div>
                <span class="text-xs font-bold text-emerald-700 uppercase tracking-wider">Direct Order Confirmed!</span>
                <h2 class="text-2xl sm:text-3xl font-serif font-black text-indigo-950 mt-1">
                  Thank You, ${state.shippingAddress.name || 'Pooja'}!
                </h2>
                <p class="text-xs sm:text-sm text-slate-600 mt-1">
                  Your order has been routed directly to the artisan workshop in <strong>Panipat</strong>.
                </p>
              </div>

              <div class="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl text-xs font-mono font-bold text-amber-950">
                <span>Order ID: ${state.lastOrderId || 'ANTR-PAN-98241'}</span>
              </div>
            </div>

            <!-- HOW YOUR PAYMENT WORKS - THE STAR EXPLAINER PANEL -->
            <div class="bg-gradient-to-br from-indigo-950 to-indigo-900 text-white rounded-3xl p-6 sm:p-8 border border-amber-400/40 shadow-xl space-y-6">
              
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div class="flex items-center gap-2">
                  <span class="text-2xl">💡</span>
                  <div>
                    <h3 class="text-lg font-serif font-black text-white">How Your Payment Works</h3>
                    <p class="text-xs text-amber-200">100% Transparent Financial Breakdown</p>
                  </div>
                </div>
                <span class="text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full self-start sm:self-auto">
                  Zero Middleman Markup
                </span>
              </div>

              <!-- Visual Split Bar -->
              <div class="space-y-2">
                <div class="flex items-center justify-between text-xs font-bold">
                  <span class="text-emerald-300">Direct Maker Payout (93%): ₹${makerPayout.toLocaleString('en-IN')}</span>
                  <span class="text-amber-300">Platform Commission (7%): ₹${platformCommission.toLocaleString('en-IN')}</span>
                </div>
                <div class="w-full bg-white/20 h-4 rounded-full overflow-hidden flex shadow-inner">
                  <div class="bg-gradient-to-r from-emerald-400 to-emerald-500 h-full w-[93%] flex items-center justify-center text-[9px] font-black text-emerald-950">
                    93% To Artisan
                  </div>
                  <div class="bg-gradient-to-r from-amber-400 to-amber-500 h-full w-[7%] flex items-center justify-center text-[8px] font-black text-amber-950">
                    7%
                  </div>
                </div>
              </div>

              <!-- Detailed 3-Column Explainer -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
                <div class="bg-white/10 p-4 rounded-2xl border border-white/10 space-y-1">
                  <span class="text-slate-400 text-[11px] block">Buyer Paid</span>
                  <span class="text-xl font-serif font-bold text-white font-sans">₹${finalTotal.toLocaleString('en-IN')}</span>
                  <p class="text-[11px] text-slate-300">Total amount debited from your UPI / Card.</p>
                </div>

                <div class="bg-amber-500/15 p-4 rounded-2xl border border-amber-400/30 space-y-1">
                  <span class="text-amber-300 text-[11px] block">Anantrang Fee (7%)</span>
                  <span class="text-xl font-serif font-bold text-amber-300 font-sans">₹${platformCommission.toLocaleString('en-IN')}</span>
                  <p class="text-[11px] text-amber-100/80">Funds server hosting, origin verification stamps, and buyer support.</p>
                </div>

                <div class="bg-emerald-500/15 p-4 rounded-2xl border border-emerald-400/30 space-y-1">
                  <span class="text-emerald-300 text-[11px] block">Maker Direct Bank NEFT (93%)</span>
                  <span class="text-xl font-serif font-bold text-emerald-400 font-sans">₹${makerPayout.toLocaleString('en-IN')}</span>
                  <p class="text-[11px] text-emerald-100/80">Transferred straight to Shiva Creations weaver account.</p>
                </div>
              </div>

            </div>

            <!-- Delivery Tracking Timeline -->
            <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 text-xs">
              <h4 class="font-bold text-sm text-indigo-950">Estimated Direct Delivery Timeline</h4>
              
              <div class="space-y-4 relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                <div class="relative">
                  <div class="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-emerald-600 ring-4 ring-emerald-100"></div>
                  <p class="font-bold text-slate-900">Today: Order Routed to Panipat Loom Workshop</p>
                  <p class="text-slate-500 text-[11px]">Master weaver packing with serial origin certificate.</p>
                </div>

                <div class="relative">
                  <div class="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-slate-300"></div>
                  <p class="font-bold text-slate-700">Tomorrow: Handed to IndiaPost / Bluedart Express</p>
                  <p class="text-slate-500 text-[11px]">Direct dispatch from Panipat Hub.</p>
                </div>

                <div class="relative">
                  <div class="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-slate-300"></div>
                  <p class="font-bold text-slate-700">3-4 Days: Delivered to ${state.shippingAddress.city || 'New Delhi'}</p>
                  <p class="text-slate-500 text-[11px]">Contactless delivery with signature.</p>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onclick="App.navigate('home')" 
                class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-indigo-950 hover:bg-indigo-900 text-white font-bold text-xs sm:text-sm shadow-md transition"
              >
                Return to Home
              </button>
              <button 
                onclick="App.navigate('maker-dashboard')" 
                class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-indigo-950 font-bold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-1.5"
              >
                <span>View in Maker Dashboard Demo →</span>
              </button>
            </div>

          </div>
        ` : ''}

      </div>
    `;
  },

  // Helper: Checkout Order Summary Card
  renderOrderSummaryCard(state, subtotal, discount, shipping, finalTotal, platformCommission, makerPayout) {
    return `
      <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-xs">
        <h3 class="font-serif font-black text-base text-indigo-950 border-b border-slate-100 pb-3">
          Order Summary (${state.cart.reduce((s, i) => s + i.quantity, 0)} Items)
        </h3>

        <div class="max-h-48 overflow-y-auto space-y-3 pr-1">
          ${state.cart.map(item => {
            const prod = PRODUCTS.find(p => p.id === item.id);
            if (!prod) return '';
            return `
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 truncate">
                  <img src="${prod.image}" class="w-10 h-10 rounded-lg object-cover shrink-0" />
                  <div class="truncate">
                    <span class="font-bold text-slate-900 block truncate">${prod.name}</span>
                    <span class="text-[10px] text-slate-500">Qty: ${item.quantity} • ${prod.city}</span>
                  </div>
                </div>
                <span class="font-black text-indigo-950 font-sans shrink-0">₹${(prod.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div class="pt-3 border-t border-slate-100 space-y-1.5 text-slate-600">
          <div class="flex justify-between"><span>Items Subtotal:</span><span class="font-bold text-slate-900">₹${subtotal.toLocaleString('en-IN')}</span></div>
          ${discount > 0 ? `<div class="flex justify-between text-emerald-700 font-bold"><span>Weaver Promo Discount:</span><span>-₹${discount.toLocaleString('en-IN')}</span></div>` : ''}
          <div class="flex justify-between"><span>Direct Express Shipping:</span><span>${shipping === 0 ? '<strong class="text-emerald-700">FREE</strong>' : `₹${shipping}`}</span></div>
          <div class="pt-2 border-t border-slate-100 flex justify-between text-sm font-black text-indigo-950">
            <span>Total Payable:</span>
            <span class="text-base font-sans font-black">₹${finalTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <!-- Explainer Teaser Box -->
        <div class="p-3 bg-amber-50/70 rounded-2xl border border-amber-200/80 text-[11px] text-amber-950 space-y-1">
          <div class="flex items-center justify-between font-bold">
            <span>Fair Trade Split:</span>
            <span>7% Platform / 93% Artisan</span>
          </div>
          <p class="text-slate-600 text-[10px]">
            Your payment goes straight to the workshop. Detailed split shown on confirmation.
          </p>
        </div>
      </div>
    `;
  },

  // ==========================================
  // MAKER DASHBOARD (DEMO VIEW)
  // ==========================================
  renderMakerDashboard(state) {
    const maker = MAKERS[0]; // Shiva Handloom Creations, Panipat
    const makerProducts = PRODUCTS.filter(p => p.makerId === maker.id || p.city.toLowerCase() === 'panipat');

    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        <!-- Maker Header Banner -->
        <div class="bg-gradient-to-r from-indigo-950 via-indigo-900 to-amber-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-500/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="flex items-center gap-4">
            <img src="${maker.avatar}" alt="${maker.founder}" class="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 shadow-lg" />
            <div>
              <div class="flex items-center gap-2">
                <h1 class="text-xl sm:text-2xl font-serif font-black">${maker.name}</h1>
                <span class="origin-seal-panipat text-[10px]">Made in Panipat</span>
              </div>
              <p class="text-xs text-amber-200 mt-0.5">
                ${maker.founder} • Master Weaver Partner • ${maker.verifiedBadge}
              </p>
              <p class="text-[11px] text-slate-300 mt-1">Direct Bank Account: State Bank of India (Panipat Main Branch) ****9014</p>
            </div>
          </div>

          <div class="flex items-center gap-3 self-start md:self-auto">
            <button 
              onclick="App.openAddProductModal()"
              class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-indigo-950 font-bold text-xs shadow-md transition flex items-center gap-1.5"
            >
              <span>+ Add Handloom Product</span>
            </button>
            <button 
              onclick="App.toggleDemoRole()"
              class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition"
            >
              Switch to Buyer View
            </button>
          </div>
        </div>

        <!-- 4 KPI Stat Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <div class="flex items-center justify-between text-xs text-slate-500">
              <span>Gross Sales (6 Months)</span>
              <span class="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold">+18.4%</span>
            </div>
            <p class="text-2xl font-black font-sans text-indigo-950">₹1,48,250</p>
            <p class="text-[11px] text-slate-400">Total direct buyer orders</p>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <div class="flex items-center justify-between text-xs text-slate-500">
              <span>Platform Fee (7%)</span>
              <span class="text-amber-800 bg-amber-50 px-2 py-0.5 rounded font-bold">Standard Tier</span>
            </div>
            <p class="text-2xl font-black font-sans text-amber-800">₹10,377</p>
            <p class="text-[11px] text-slate-400">Anantrang service & QA charge</p>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm space-y-2 bg-gradient-to-br from-emerald-50/40 to-white">
            <div class="flex items-center justify-between text-xs text-emerald-800 font-bold">
              <span>Net Weaver Payout (93%)</span>
              <span class="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded text-[10px]">Direct NEFT</span>
            </div>
            <p class="text-2xl font-black font-sans text-emerald-950">₹1,37,873</p>
            <p class="text-[11px] text-emerald-700 font-medium">Credited to weaver account</p>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <div class="flex items-center justify-between text-xs text-slate-500">
              <span>Active Orders & Rating</span>
              <span class="text-amber-600 font-bold">★ 4.9</span>
            </div>
            <p class="text-2xl font-black font-sans text-indigo-950">84 Orders</p>
            <p class="text-[11px] text-slate-400">0 customer dispute cases</p>
          </div>

        </div>

        <!-- Visual SVG Chart: Monthly Revenue Trend -->
        <div class="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h3 class="font-serif font-black text-lg text-indigo-950">Monthly Handloom Revenue Trend</h3>
              <p class="text-xs text-slate-500">Zero Middlemen Sourced Revenue (June - November 2026)</p>
            </div>
            <div class="flex items-center gap-4 text-xs font-semibold">
              <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-emerald-600 inline-block"></span> Net Weaver Payout (93%)</span>
              <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-amber-500 inline-block"></span> Platform Commission (7%)</span>
            </div>
          </div>

          <!-- SVG Responsive Bar Chart -->
          <div class="h-64 w-full relative pt-4">
            <svg class="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="none">
              <!-- Grid lines -->
              <line x1="0" y1="40" x2="600" y2="40" stroke="#F1F5F9" stroke-width="1" />
              <line x1="0" y1="90" x2="600" y2="90" stroke="#F1F5F9" stroke-width="1" />
              <line x1="0" y1="140" x2="600" y2="140" stroke="#F1F5F9" stroke-width="1" />
              <line x1="0" y1="180" x2="600" y2="180" stroke="#CBD5E1" stroke-width="1" />

              <!-- Bar 1: June (₹16k) -->
              <rect x="40" y="80" width="40" height="90" rx="4" fill="#059669" />
              <rect x="40" y="73" width="40" height="7" rx="2" fill="#D97706" />
              <text x="60" y="195" text-anchor="middle" font-size="10" fill="#64748B">June</text>
              <text x="60" y="65" text-anchor="middle" font-size="9" font-weight="bold" fill="#1E293B">₹16.4k</text>

              <!-- Bar 2: July (₹21k) -->
              <rect x="130" y="60" width="40" height="110" rx="4" fill="#059669" />
              <rect x="130" y="52" width="40" height="8" rx="2" fill="#D97706" />
              <text x="150" y="195" text-anchor="middle" font-size="10" fill="#64748B">July</text>
              <text x="150" y="45" text-anchor="middle" font-size="9" font-weight="bold" fill="#1E293B">₹21.2k</text>

              <!-- Bar 3: August (₹24k) -->
              <rect x="220" y="50" width="40" height="120" rx="4" fill="#059669" />
              <rect x="220" y="41" width="40" height="9" rx="2" fill="#D97706" />
              <text x="240" y="195" text-anchor="middle" font-size="10" fill="#64748B">August</text>
              <text x="240" y="35" text-anchor="middle" font-size="9" font-weight="bold" fill="#1E293B">₹24.8k</text>

              <!-- Bar 4: September (₹28k) -->
              <rect x="310" y="38" width="40" height="132" rx="4" fill="#059669" />
              <rect x="310" y="28" width="40" height="10" rx="2" fill="#D97706" />
              <text x="330" y="195" text-anchor="middle" font-size="10" fill="#64748B">Sept</text>
              <text x="330" y="22" text-anchor="middle" font-size="9" font-weight="bold" fill="#1E293B">₹28.5k</text>

              <!-- Bar 5: October - Festive Diwali (₹34k) -->
              <rect x="400" y="20" width="40" height="150" rx="4" fill="#059669" />
              <rect x="400" y="9" width="40" height="11" rx="2" fill="#D97706" />
              <text x="420" y="195" text-anchor="middle" font-size="10" fill="#64748B">Oct (Diwali)</text>
              <text x="420" y="6" text-anchor="middle" font-size="9" font-weight="bold" fill="#047857">₹34.1k</text>

              <!-- Bar 6: November Current (₹23k) -->
              <rect x="490" y="55" width="40" height="115" rx="4" fill="#059669" />
              <rect x="490" y="46" width="40" height="9" rx="2" fill="#D97706" />
              <text x="510" y="195" text-anchor="middle" font-size="10" fill="#64748B">Nov (Live)</text>
              <text x="510" y="40" text-anchor="middle" font-size="9" font-weight="bold" fill="#1E293B">₹23.2k</text>
            </svg>
          </div>
        </div>

        <!-- Orders Management Table with live status toggling -->
        <div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
          <div class="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 class="font-serif font-black text-lg text-indigo-950">Recent Direct Buyer Orders</h3>
              <p class="text-xs text-slate-500">Shipped directly from your Panipat cluster</p>
            </div>
            <span class="text-xs font-bold text-amber-900 bg-amber-50 px-3 py-1 rounded-full">
              Live Workshop Feed
            </span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs text-slate-600">
              <thead class="bg-slate-50 text-[11px] uppercase font-bold text-slate-500 border-b border-slate-200">
                <tr>
                  <th class="py-3 px-4">Order ID</th>
                  <th class="py-3 px-4">Product</th>
                  <th class="py-3 px-4">Destination</th>
                  <th class="py-3 px-4">Gross Total</th>
                  <th class="py-3 px-4">Platform Fee (7%)</th>
                  <th class="py-3 px-4 text-emerald-800">Your Net Payout (93%)</th>
                  <th class="py-3 px-4">Status</th>
                  <th class="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 font-medium">
                ${state.makerOrders.map(order => `
                  <tr class="hover:bg-slate-50/80 transition">
                    <td class="py-3.5 px-4 font-mono font-bold text-indigo-950">${order.id}</td>
                    <td class="py-3.5 px-4 font-semibold text-slate-900">${order.productName}</td>
                    <td class="py-3.5 px-4">${order.destination}</td>
                    <td class="py-3.5 px-4 font-bold font-sans">₹${order.amount.toLocaleString('en-IN')}</td>
                    <td class="py-3.5 px-4 text-amber-800 font-sans">₹${Math.round(order.amount * 0.07).toLocaleString('en-IN')}</td>
                    <td class="py-3.5 px-4 font-black text-emerald-700 font-sans">₹${Math.round(order.amount * 0.93).toLocaleString('en-IN')}</td>
                    <td class="py-3.5 px-4">
                      <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${order.status === 'Shipped' ? 'bg-sky-100 text-sky-800' : (order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900')}">
                        ${order.status}
                      </span>
                    </td>
                    <td class="py-3.5 px-4 text-right">
                      ${order.status === 'Pending Dispatch' ? `
                        <button 
                          onclick="App.markOrderShipped('${order.id}')"
                          class="px-2.5 py-1 bg-indigo-950 hover:bg-indigo-900 text-white font-bold rounded-lg text-[10px] shadow"
                        >
                          Mark Shipped
                        </button>
                      ` : `
                        <span class="text-slate-400 text-[10px]">SpeedPost Dispatched</span>
                      `}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Products Catalog Table -->
        <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div class="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 class="font-serif font-black text-lg text-indigo-950">Your Panipat Workshop Catalog</h3>
              <p class="text-xs text-slate-500">Managed products with official "Made in Panipat" seal</p>
            </div>
            <button 
              onclick="App.openAddProductModal()"
              class="px-3 py-1.5 rounded-xl bg-indigo-950 text-white font-bold text-xs"
            >
              + Add New Item
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${makerProducts.slice(0, 6).map(prod => `
              <div class="flex items-center gap-3 p-3 rounded-2xl border border-slate-200 hover:border-amber-400 bg-white transition">
                <img src="${prod.image}" class="w-16 h-16 rounded-xl object-cover" />
                <div class="flex-1 text-xs">
                  <span class="origin-seal-panipat text-[9px] py-0 px-1">Made in Panipat</span>
                  <h4 class="font-bold text-slate-900 mt-1 line-clamp-1">${prod.name}</h4>
                  <div class="flex items-center justify-between mt-1">
                    <span class="font-black font-sans text-indigo-950">₹${prod.price.toLocaleString('en-IN')}</span>
                    <span class="text-emerald-700 text-[10px] font-bold">● Active on Portal</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    `;
  },

  // ==========================================
  // LOGIN / SIGN UP MODAL
  // ==========================================
  renderLoginModal(state) {
    const role = state.loginRoleTab || 'buyer';

    return `
      <div id="login-modal-backdrop" class="fixed inset-0 z-50 overflow-y-auto modal-overlay flex items-center justify-center p-4" onclick="App.closeLoginModal(event)">
        <div class="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 text-slate-800 space-y-6" onclick="event.stopPropagation()">
          
          <button onclick="App.closeLoginModal()" class="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700">
            ${Icons.x("w-5 h-5")}
          </button>

          <div class="text-center space-y-1">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-900 to-amber-700 mx-auto flex items-center justify-center text-white text-xl font-serif font-black shadow-md">
              अ
            </div>
            <h3 class="font-serif font-black text-xl text-indigo-950">Sign In to Anantrang</h3>
            <p class="text-xs text-slate-500">Select demo account type to preview experience</p>
          </div>

          <!-- Buyer vs Maker Toggle -->
          <div class="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl text-xs font-bold">
            <button 
              onclick="App.setLoginRoleTab('buyer')"
              class="py-2.5 rounded-xl transition ${role === 'buyer' ? 'bg-white text-indigo-950 shadow-sm' : 'text-slate-500 hover:text-slate-800'}"
            >
              👤 Buyer Profile
            </button>
            <button 
              onclick="App.setLoginRoleTab('maker')"
              class="py-2.5 rounded-xl transition ${role === 'maker' ? 'bg-white text-indigo-950 shadow-sm' : 'text-slate-500 hover:text-slate-800'}"
            >
              🧵 Artisan / Maker
            </button>
          </div>

          <!-- 1-Click Fast Demo Credentials -->
          <div class="space-y-3">
            <div class="p-3.5 bg-amber-50 rounded-2xl border border-amber-200/80 text-xs space-y-1.5">
              <span class="font-bold text-amber-950 block">Quick 1-Click University Presentation Login:</span>
              ${role === 'buyer' ? `
                <p class="text-[11px] text-slate-600">Simulate as direct retail customer <strong>Pooja Sharma (New Delhi)</strong> to browse, add to cart, and test simulated UPI payment.</p>
                <button 
                  onclick="App.loginAsDemo('buyer')"
                  class="w-full mt-2 py-2.5 bg-indigo-950 hover:bg-indigo-900 text-white font-bold rounded-xl text-xs shadow transition"
                >
                  ⚡ Login as Buyer (Pooja Sharma)
                </button>
              ` : `
                <p class="text-[11px] text-slate-600">Simulate as registered master weaver <strong>Rameshwar Sharma (Shiva Creations, Panipat)</strong> to manage loom orders, 7% fee ledger, and sales charts.</p>
                <button 
                  onclick="App.loginAsDemo('maker')"
                  class="w-full mt-2 py-2.5 bg-amber-600 hover:bg-amber-500 text-indigo-950 font-bold rounded-xl text-xs shadow transition"
                >
                  ⚡ Login as Maker (Shiva Creations, Panipat)
                </button>
              `}
            </div>
          </div>

          <p class="text-center text-[10px] text-slate-400">
            Front-end prototype for presentation demonstration. No password required.
          </p>

        </div>
      </div>
    `;
  },

  // ==========================================
  // ADD PRODUCT MODAL (FOR MAKER DASHBOARD)
  // ==========================================
  renderAddProductModal() {
    return `
      <div id="add-product-modal-backdrop" class="fixed inset-0 z-50 overflow-y-auto modal-overlay flex items-center justify-center p-4" onclick="App.closeAddProductModal(event)">
        <div class="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 text-slate-800 space-y-5" onclick="event.stopPropagation()">
          
          <button onclick="App.closeAddProductModal()" class="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700">
            ${Icons.x("w-5 h-5")}
          </button>

          <div>
            <span class="origin-seal-panipat text-[10px]">Panipat Cluster</span>
            <h3 class="font-serif font-black text-xl text-indigo-950 mt-1">Add Handloom Product</h3>
            <p class="text-xs text-slate-500">Every product is automatically stamped with your certified city origin seal.</p>
          </div>

          <form onsubmit="event.preventDefault(); App.submitNewProduct()" class="space-y-4 text-xs">
            <div>
              <label class="block font-bold text-slate-700 mb-1">Product Title *</label>
              <input type="text" id="new-prod-name" required placeholder="e.g. Panipat 500 TC Supima Cotton Sheet" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500/50" />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-slate-700 mb-1">Category *</label>
                <select id="new-prod-cat" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300">
                  <option value="bedsheets">Bedsheets & Bedding</option>
                  <option value="towels">Towels & Bath</option>
                  <option value="blankets">Blankets & Quilts</option>
                  <option value="curtains">Curtains & Drapes</option>
                  <option value="sofa_covers">Sofa Covers & Rugs</option>
                </select>
              </div>

              <div>
                <label class="block font-bold text-slate-700 mb-1">Origin Seal City *</label>
                <input type="text" value="Panipat (Haryana)" readonly class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-100 font-bold text-indigo-950" />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-slate-700 mb-1">Direct Price (₹) *</label>
                <input type="number" id="new-prod-price" required placeholder="1499" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
              </div>
              <div>
                <label class="block font-bold text-slate-700 mb-1">Retail MRP (₹) *</label>
                <input type="number" id="new-prod-mrp" required placeholder="2899" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
              </div>
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Short Craft Description</label>
              <textarea id="new-prod-desc" rows="3" placeholder="Woven on Panipat rapier looms with pure combed cotton..." class="w-full px-3.5 py-2 rounded-xl border border-slate-300"></textarea>
            </div>

            <div class="p-3 bg-amber-50 rounded-xl text-[11px] text-amber-950">
              <span class="font-bold">Transparent Split:</span>
              On a ₹1,499 sale, you receive <strong>₹1,394 (93%)</strong> direct to your bank. Platform fee is ₹105 (7%).
            </div>

            <button type="submit" class="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-indigo-950 font-bold text-xs sm:text-sm shadow-md transition">
              Publish Directly to Marketplace →
            </button>
          </form>

        </div>
      </div>
    `;
  },

  // ==========================================
  // WISHLIST MODAL
  // ==========================================
  renderWishlistModal(state) {
    const items = PRODUCTS.filter(p => state.wishlist.includes(p.id));

    return `
      <div id="wishlist-modal-backdrop" class="fixed inset-0 z-50 overflow-y-auto modal-overlay flex items-center justify-center p-4" onclick="App.closeWishlistModal(event)">
        <div class="relative bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 text-slate-800 space-y-6" onclick="event.stopPropagation()">
          
          <button onclick="App.closeWishlistModal()" class="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700">
            ${Icons.x("w-5 h-5")}
          </button>

          <div class="flex items-center gap-2 border-b border-slate-100 pb-4">
            ${Icons.heart("w-6 h-6 text-rose-500 fill-rose-500")}
            <h3 class="font-serif font-black text-xl text-indigo-950">Your Saved Crafts (${items.length})</h3>
          </div>

          <div class="max-h-96 overflow-y-auto space-y-3">
            ${items.length === 0 ? `
              <div class="text-center py-12 space-y-2">
                <span class="text-3xl">🤍</span>
                <p class="font-bold text-slate-700 text-sm">Your wishlist is empty</p>
                <p class="text-xs text-slate-400">Click the heart icon on any craft product to save it here.</p>
              </div>
            ` : `
              ${items.map(p => `
                <div class="flex items-center justify-between gap-3 p-3 rounded-2xl border border-slate-200">
                  <div class="flex items-center gap-3">
                    <img src="${p.image}" class="w-14 h-14 rounded-xl object-cover shrink-0" />
                    <div class="text-xs">
                      <span class="origin-seal text-[9px] py-0 px-1">Made in ${p.city}</span>
                      <h4 class="font-bold text-slate-900 line-clamp-1 mt-0.5">${p.name}</h4>
                      <span class="font-black font-sans text-indigo-950">₹${p.price.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button 
                      onclick="App.addToCart('${p.id}'); App.closeWishlistModal()"
                      class="px-3 py-1.5 rounded-xl bg-indigo-950 text-white font-bold text-xs"
                    >
                      Add to Cart
                    </button>
                    <button onclick="App.toggleWishlist('${p.id}')" class="p-1.5 text-slate-400 hover:text-rose-600">
                      ${Icons.x("w-4 h-4")}
                    </button>
                  </div>
                </div>
              `).join('')}
            `}
          </div>

        </div>
      </div>
    `;
  }
};
