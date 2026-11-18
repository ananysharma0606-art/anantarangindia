// Anantrang Marketplace - UI Components

const Components = {
  // Top Notice Bar
  renderNoticeBar() {
    return `
      <div class="bg-gradient-to-r from-amber-700 via-amber-600 to-indigo-950 text-white text-xs sm:text-sm py-2 px-4 text-center font-medium shadow-inner flex items-center justify-center gap-2">
        <span class="bg-amber-400 text-amber-950 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full tracking-wider animate-pulse">Launch Special</span>
        <span>From the city of weavers to your home — Zero middleman markups! Free delivery across India on direct weaver orders over ₹999.</span>
      </div>
    `;
  },

  // Main Header
  renderHeader(state) {
    const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const wishlistCount = state.wishlist.length;
    const isMaker = state.user && state.user.role === 'maker';

    return `
      <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-100 shadow-sm transition-all">
        ${this.renderNoticeBar()}
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-20 gap-4">
            
            <!-- Logo & Tagline -->
            <div class="flex items-center gap-3 cursor-pointer shrink-0" onclick="App.navigate('home')">
              <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-900 via-indigo-950 to-amber-700 flex items-center justify-center text-white shadow-md border border-amber-300/30">
                <span class="text-2xl font-serif font-black tracking-tighter">अ</span>
              </div>
              <div class="flex flex-col">
                <div class="flex items-center gap-1.5">
                  <span class="text-2xl font-serif font-extrabold tracking-tight text-indigo-950">Anantrang</span>
                  <span class="origin-seal-panipat text-[10px] py-0.5 px-1.5 font-bold">Panipat Launch</span>
                </div>
                <span class="text-[11px] font-medium text-amber-800 tracking-wide hidden sm:block">From the city of weavers to your home</span>
              </div>
            </div>

            <!-- Search Bar with Suggestions -->
            <div class="hidden md:flex flex-1 max-w-lg mx-4 relative">
              <div class="relative w-full">
                <input 
                  type="text" 
                  id="header-search-input"
                  placeholder="Search bedsheets, brassware, Banarasi silk, rugs..."
                  value="${state.searchQuery || ''}"
                  oninput="App.handleSearchInput(this.value)"
                  onkeydown="if(event.key==='Enter') App.executeSearch(this.value)"
                  class="w-full pl-11 pr-10 py-2.5 rounded-full border border-slate-300 bg-amber-50/30 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-600 transition"
                />
                <div class="absolute left-3.5 top-3 text-slate-400">
                  ${Icons.search("w-4 h-4")}
                </div>
                ${state.searchQuery ? `
                  <button onclick="App.clearSearch()" class="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600">
                    ${Icons.x("w-4 h-4")}
                  </button>
                ` : ''}
              </div>
              <!-- Instant Dropdown Suggestions Container -->
              <div id="search-suggestions" class="hidden absolute top-12 left-0 right-0 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden text-sm"></div>
            </div>

            <!-- Header Action Items -->
            <div class="flex items-center gap-2 sm:gap-4 shrink-0">
              
              <!-- City Filter Dropdown -->
              <div class="relative hidden lg:block">
                <button 
                  onclick="App.toggleCityDropdown()" 
                  class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:border-amber-400 text-xs font-semibold text-slate-700 bg-white hover:bg-amber-50/50 transition"
                >
                  ${Icons.mapPin("w-3.5 h-3.5 text-amber-600")}
                  <span>${state.selectedCity ? CITIES.find(c => c.id === state.selectedCity)?.name : 'All 8 Cities'}</span>
                  ${Icons.chevronDown("w-3.5 h-3.5 text-slate-400")}
                </button>
                <div id="city-header-dropdown" class="hidden absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 text-xs">
                  <button onclick="App.filterByCity(null)" class="w-full text-left px-4 py-2 hover:bg-amber-50 flex items-center justify-between font-medium">
                    <span>All Cities</span>
                    <span class="text-slate-400">68 Products</span>
                  </button>
                  <div class="border-t border-slate-100 my-1"></div>
                  ${CITIES.map(c => `
                    <button onclick="App.filterByCity('${c.id}')" class="w-full text-left px-4 py-2 hover:bg-amber-50 flex items-center justify-between ${c.isLaunchCity ? 'text-amber-900 font-bold bg-amber-50/60' : 'text-slate-700'}">
                      <span class="flex items-center gap-1.5">
                        ${c.name} ${c.isLaunchCity ? '🚀' : ''}
                      </span>
                      <span class="text-[10px] text-slate-400">${c.speciality.split('&')[0]}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <!-- Catalog / Explore Button -->
              <button 
                onclick="App.navigate('catalog')" 
                class="hidden sm:flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold text-indigo-950 hover:bg-indigo-50 border border-transparent hover:border-indigo-100 transition"
              >
                <span>Browse All</span>
              </button>

              <!-- Wishlist -->
              <button 
                onclick="App.showWishlistModal()" 
                class="relative p-2.5 rounded-xl text-slate-700 hover:text-rose-600 hover:bg-rose-50/50 transition"
                title="Wishlist"
              >
                ${Icons.heart("w-5 h-5", wishlistCount > 0)}
                ${wishlistCount > 0 ? `
                  <span class="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    ${wishlistCount}
                  </span>
                ` : ''}
              </button>

              <!-- Cart Button -->
              <button 
                onclick="App.toggleCartDrawer()" 
                class="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-950 hover:bg-indigo-900 text-white text-xs font-semibold shadow-sm transition"
              >
                ${Icons.shoppingBag("w-4 h-4 text-amber-300")}
                <span class="hidden sm:inline">Cart</span>
                <span class="bg-amber-500 text-indigo-950 font-bold text-[11px] px-1.5 py-0.2 rounded-full min-w-4 text-center">
                  ${cartCount}
                </span>
              </button>

              <!-- User / Role Toggle -->
              <div class="relative">
                <button 
                  onclick="App.toggleUserMenu()" 
                  class="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl border border-slate-200 hover:border-amber-400 bg-amber-50/40 text-xs font-medium text-slate-800 transition"
                >
                  <div class="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-600 to-indigo-950 text-white flex items-center justify-center font-bold text-xs">
                    ${isMaker ? '🧵' : '👤'}
                  </div>
                  <div class="hidden xl:flex flex-col text-left">
                    <span class="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">${isMaker ? 'Maker Mode' : 'Buyer'}</span>
                    <span class="font-bold text-slate-900 text-xs truncate max-w-[90px]">${state.user.name}</span>
                  </div>
                  ${Icons.chevronDown("w-3 h-3 text-slate-400 hidden sm:block")}
                </button>

                <!-- User Dropdown Menu -->
                <div id="user-header-dropdown" class="hidden absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2.5 z-50 text-xs">
                  <div class="px-4 py-2 border-b border-slate-100">
                    <p class="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Signed in as</p>
                    <p class="font-bold text-slate-900 text-sm">${state.user.name}</p>
                    <p class="text-[11px] text-slate-500">${state.user.role === 'maker' ? 'Artisan / Manufacturer' : 'Direct Consumer'}</p>
                  </div>

                  <div class="py-1">
                    ${isMaker ? `
                      <button onclick="App.navigate('maker-dashboard')" class="w-full text-left px-4 py-2 hover:bg-amber-50 flex items-center gap-2 font-bold text-indigo-950">
                        ${Icons.chart("w-4 h-4 text-amber-600")}
                        <span>Maker Dashboard & Sales</span>
                      </button>
                    ` : ''}

                    <button onclick="App.showLoginModal()" class="w-full text-left px-4 py-2 hover:bg-amber-50 flex items-center gap-2 text-slate-700">
                      ${Icons.user("w-4 h-4 text-slate-400")}
                      <span>Switch Demo Profile</span>
                    </button>

                    <button onclick="App.toggleDemoRole()" class="w-full text-left px-4 py-2 hover:bg-amber-50 flex items-center gap-2 text-amber-800 font-semibold">
                      <span>⚡ Switch to ${isMaker ? 'Buyer View' : 'Maker Dashboard'}</span>
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <!-- Mobile Search Bar -->
          <div class="pb-3 md:hidden">
            <div class="relative w-full">
              <input 
                type="text" 
                placeholder="Search bedsheets, brass, Banarasi silk..."
                value="${state.searchQuery || ''}"
                oninput="App.handleSearchInput(this.value)"
                onkeydown="if(event.key==='Enter') App.executeSearch(this.value)"
                class="w-full pl-10 pr-8 py-2 rounded-xl border border-slate-300 bg-amber-50/30 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
              <div class="absolute left-3 top-2.5 text-slate-400">
                ${Icons.search("w-4 h-4")}
              </div>
            </div>
          </div>

        </div>
      </header>
    `;
  },

  // Hero Section
  renderHero(state) {
    return `
      <section class="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-[#4A0E4E] text-white py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
        <!-- Heritage Background Decoration -->
        <div class="absolute inset-0 opacity-10 bg-jharokha-pattern pointer-events-none"></div>
        <div class="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-amber-500/20 blur-3xl pointer-events-none"></div>
        <div class="absolute -left-20 -top-20 w-96 h-96 rounded-full bg-rose-600/20 blur-3xl pointer-events-none"></div>

        <div class="max-w-7xl mx-auto relative z-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <!-- Left Hero Content -->
            <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold tracking-wide uppercase">
                <span class="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                <span>Panipat Launch Edition — City of Weavers</span>
              </div>

              <h1 class="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-tight sm:leading-none text-white">
                From the city of weavers <br/>
                <span class="bg-gradient-to-r from-amber-300 via-amber-200 to-rose-300 bg-clip-text text-transparent">
                  to your home.
                </span>
              </h1>

              <p class="text-slate-300 text-sm sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Every Indian city has a heritage craft. Anantrang connects you directly to local manufacturers and master weavers — no intermediaries, no inflated markups.
              </p>

              <!-- Origin Seal Authenticity Callout -->
              <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15 text-xs text-amber-200">
                  ${Icons.shieldCheck("w-4 h-4 text-amber-400")}
                  <span>Certified City Origin Seal</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15 text-xs text-emerald-200">
                  ${Icons.checkCircle("w-4 h-4 text-emerald-400")}
                  <span>Direct-from-Maker Pricing</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15 text-xs text-sky-200">
                  <span class="font-bold">7%</span>
                  <span>Fair Platform Fee Only</span>
                </div>
              </div>

              <!-- CTA Buttons -->
              <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button 
                  onclick="App.filterByCity('panipat')" 
                  class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-indigo-950 font-bold text-sm shadow-xl shadow-amber-900/30 flex items-center justify-center gap-2 transition hover:scale-[1.02] active:scale-95"
                >
                  <span>Explore Panipat Launch (22 Weaves)</span>
                  ${Icons.arrowRight("w-4 h-4")}
                </button>

                <button 
                  onclick="App.navigate('catalog')" 
                  class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm backdrop-blur-md transition hover:scale-[1.02] active:scale-95"
                >
                  Browse All 8 Cities
                </button>
              </div>

              <!-- Quick Stats Bar -->
              <div class="grid grid-cols-4 gap-2 pt-4 border-t border-white/10 text-center">
                <div>
                  <p class="text-xl sm:text-2xl font-serif font-black text-amber-300">68</p>
                  <p class="text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider">Direct Crafts</p>
                </div>
                <div>
                  <p class="text-xl sm:text-2xl font-serif font-black text-amber-300">8</p>
                  <p class="text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider">Heritage Cities</p>
                </div>
                <div>
                  <p class="text-xl sm:text-2xl font-serif font-black text-amber-300">14</p>
                  <p class="text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider">Master Guilds</p>
                </div>
                <div>
                  <p class="text-xl sm:text-2xl font-serif font-black text-emerald-400">0</p>
                  <p class="text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider">Middlemen</p>
                </div>
              </div>

            </div>

            <!-- Right Hero Visual Card -->
            <div class="lg:col-span-5 relative">
              <div class="relative mx-auto max-w-md bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-xl p-4 sm:p-5 rounded-3xl border border-white/20 shadow-2xl">
                
                <!-- Main Featured Visual -->
                <div class="relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80" 
                    alt="Panipat Master Weaves" 
                    class="w-full h-full object-cover object-center transform hover:scale-105 transition duration-700"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  
                  <!-- Stamped Seal Overlay -->
                  <div class="absolute top-3 right-3 origin-seal-panipat font-black tracking-wider text-xs">
                    ★ Made in Panipat ★
                  </div>

                  <div class="absolute bottom-3 left-3 right-3 text-white">
                    <p class="text-[10px] font-bold text-amber-300 uppercase tracking-wider">Featured Launch Craft</p>
                    <h3 class="font-serif font-bold text-base sm:text-lg">Royal 400 TC Cotton Jacquard Bedsheet</h3>
                    <div class="flex items-center justify-between mt-1">
                      <div class="flex items-center gap-1.5">
                        <span class="text-lg font-black font-sans text-amber-300">₹1,299</span>
                        <span class="text-xs text-slate-300 line-through">₹2,499</span>
                        <span class="text-[10px] bg-emerald-500/80 text-white font-bold px-1.5 py-0.5 rounded">48% OFF</span>
                      </div>
                      <span class="text-xs text-slate-300">By Shiva Handloom Creations</span>
                    </div>
                  </div>
                </div>

                <!-- Transparent Weaver Split Banner -->
                <div class="mt-4 bg-white/10 rounded-xl p-3 border border-white/10 text-xs space-y-1.5">
                  <div class="flex items-center justify-between text-slate-300">
                    <span>Direct Artisan Payout (93%)</span>
                    <span class="font-bold text-emerald-300">₹1,208</span>
                  </div>
                  <div class="w-full bg-white/20 h-2 rounded-full overflow-hidden flex">
                    <div class="bg-emerald-400 h-full w-[93%]"></div>
                    <div class="bg-amber-400 h-full w-[7%]"></div>
                  </div>
                  <div class="flex items-center justify-between text-[10px] text-slate-400">
                    <span>Platform Service Fee: 7% (₹91)</span>
                    <span class="text-amber-200">Zero distributor cuts!</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    `;
  },

  // Shop by City Section
  renderCityRow(state) {
    return `
      <section class="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div class="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-wider mb-1">
              ${Icons.mapPin("w-4 h-4")}
              <span>India's Speciality Clusters</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-serif font-black text-indigo-950">
              Shop by City of Origin
            </h2>
            <p class="text-xs sm:text-sm text-slate-600 mt-1">
              Every city has its heritage speciality. Every craft carries the city's verified seal.
            </p>
          </div>
          <button 
            onclick="App.navigate('catalog')" 
            class="inline-flex items-center gap-1 text-xs font-bold text-indigo-900 hover:text-amber-700 self-start md:self-auto"
          >
            <span>View all cities & products</span>
            ${Icons.arrowRight("w-4 h-4")}
          </button>
        </div>

        <!-- City Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          ${CITIES.map(city => {
            const isPanipat = city.isLaunchCity;
            const productCount = PRODUCTS.filter(p => p.city.toLowerCase() === city.name.toLowerCase()).length;

            return `
              <div 
                onclick="App.filterByCity('${city.id}')"
                class="group relative rounded-2xl overflow-hidden cursor-pointer bg-white border ${isPanipat ? 'border-amber-400 ring-2 ring-amber-400/30' : 'border-slate-200/80'} shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <!-- City Image Banner -->
                <div class="relative h-44 overflow-hidden">
                  <img 
                    src="${city.image}" 
                    alt="${city.name} - ${city.speciality}" 
                    class="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
                  
                  <!-- Launch City Tag or Product Count -->
                  <div class="absolute top-3 left-3">
                    ${isPanipat ? `
                      <span class="bg-gradient-to-r from-amber-500 to-amber-600 text-indigo-950 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-md tracking-wider flex items-center gap-1">
                        🚀 Launch City
                      </span>
                    ` : `
                      <span class="bg-black/50 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        ${city.state}
                      </span>
                    `}
                  </div>

                  <!-- Origin Seal Badge -->
                  <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                    <div>
                      <h3 class="font-serif font-black text-xl text-white group-hover:text-amber-300 transition">
                        ${city.name}
                      </h3>
                      <p class="text-xs text-amber-200/90 font-medium">
                        ${city.speciality}
                      </p>
                    </div>
                    <span class="text-[11px] bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded-md font-semibold shrink-0">
                      ${productCount} items
                    </span>
                  </div>
                </div>

                <!-- City Body Details -->
                <div class="p-4 space-y-2.5 bg-white">
                  <div class="flex items-center justify-between">
                    <span class="origin-seal text-[10px]">
                      ${Icons.badgeCheck("w-3 h-3 text-amber-700")}
                      ${city.seal}
                    </span>
                    <span class="text-[11px] font-semibold text-slate-500">${city.sealSub}</span>
                  </div>
                  <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    ${city.description}
                  </p>
                  <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-800 group-hover:text-indigo-950">
                    <span>Explore ${city.name} crafts</span>
                    <span class="transform group-hover:translate-x-1 transition">→</span>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  },

  // Shop by Category Grid
  renderCategoryGrid(state) {
    return `
      <section class="py-12 bg-amber-50/50 border-y border-amber-100/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-2xl mx-auto mb-10">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-800">Direct From Specialist Towns</span>
            <h2 class="text-2xl sm:text-3xl font-serif font-black text-indigo-950 mt-1">
              Shop by Category
            </h2>
            <p class="text-xs sm:text-sm text-slate-600 mt-2">
              From Panipat home textiles and beddings to Moradabad brass and Varanasi silks.
            </p>
          </div>

          <!-- Category Tiles -->
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            ${CATEGORIES.map(cat => {
              const count = PRODUCTS.filter(p => p.category === cat.id).length;
              return `
                <div 
                  onclick="App.filterByCategory('${cat.id}')"
                  class="group p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-amber-400 hover:shadow-lg transition-all text-center cursor-pointer flex flex-col items-center justify-center space-y-2"
                >
                  <div class="w-14 h-14 rounded-2xl bg-amber-50 group-hover:bg-amber-100/80 flex items-center justify-center text-2xl transition transform group-hover:scale-110">
                    ${cat.icon}
                  </div>
                  <h3 class="text-xs font-bold text-slate-800 group-hover:text-amber-800 transition line-clamp-1">
                    ${cat.name}
                  </h3>
                  <span class="text-[10px] text-slate-400 font-medium">
                    ${count} Products
                  </span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  },

  // Panipat Launch Spotlight Featurette
  renderLaunchCitySpotlight(state) {
    return `
      <section class="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-950 via-indigo-950 to-indigo-900 text-white p-6 sm:p-10 lg:p-12 shadow-2xl border border-amber-500/30">
          <div class="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div class="lg:col-span-7 space-y-4">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold tracking-wider uppercase border border-amber-400/30">
                <span>🚀 Launch Cluster Focus</span>
              </div>
              <h2 class="text-2xl sm:text-4xl font-serif font-black tracking-tight leading-snug">
                Panipat: The City of Weavers <br/>
                <span class="text-amber-300 font-normal italic">Direct from the Loom to Your Bedroom</span>
              </h2>
              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                Panipat is India’s textile heartland, housing over 50,000 shuttle looms. Traditionally, sheets and blankets go through 4 layers of brokers before reaching metro retail shelves at a 300% markup.
                <br/><br/>
                On Anantrang, master weavers like <strong>Shiva Handloom Creations</strong> and <strong>Saraswati Loom Craft</strong> sell their 400 TC bedsheets, waffle towels, and winter quilts directly to you.
              </p>

              <div class="grid grid-cols-3 gap-3 pt-2 max-w-lg">
                <div class="bg-white/10 p-3 rounded-xl border border-white/10">
                  <p class="text-amber-300 font-serif font-black text-xl">22</p>
                  <p class="text-[10px] text-slate-300 font-medium">Launch Products</p>
                </div>
                <div class="bg-white/10 p-3 rounded-xl border border-white/10">
                  <p class="text-emerald-400 font-serif font-black text-xl">40-55%</p>
                  <p class="text-[10px] text-slate-300 font-medium">Buyer Savings</p>
                </div>
                <div class="bg-white/10 p-3 rounded-xl border border-white/10">
                  <p class="text-amber-300 font-serif font-black text-xl">100%</p>
                  <p class="text-[10px] text-slate-300 font-medium">Panipat Verified</p>
                </div>
              </div>

              <div class="pt-2">
                <button 
                  onclick="App.filterByCity('panipat')" 
                  class="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-indigo-950 font-bold text-xs sm:text-sm shadow-lg transition flex items-center gap-2"
                >
                  <span>Shop Panipat Collection Now</span>
                  ${Icons.arrowRight("w-4 h-4")}
                </button>
              </div>
            </div>

            <!-- Spotlight Visual -->
            <div class="lg:col-span-5 grid grid-cols-2 gap-3">
              <div class="space-y-3">
                <img 
                  src="https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=400&q=80" 
                  alt="Jacquard Bedsheets" 
                  class="rounded-2xl h-40 w-full object-cover shadow-md border border-white/20"
                />
                <div class="p-3 bg-white/10 rounded-2xl border border-white/10 text-xs">
                  <span class="text-amber-300 font-bold block">400 TC Jacquards</span>
                  <span class="text-slate-300 text-[11px]">Direct from Old Tehsil Looms</span>
                </div>
              </div>
              <div class="space-y-3 pt-6">
                <div class="p-3 bg-white/10 rounded-2xl border border-white/10 text-xs">
                  <span class="text-amber-300 font-bold block">Waffle Bath Linens</span>
                  <span class="text-slate-300 text-[11px]">Zero-twist combed yarn</span>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=400&q=80" 
                  alt="Panipat Towels" 
                  class="rounded-2xl h-40 w-full object-cover shadow-md border border-white/20"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    `;
  },

  // Product Card
  renderProductCard(product, state) {
    const maker = getMakerById(product.makerId);
    const inWishlist = state.wishlist.includes(product.id);
    const cartItem = state.cart.find(i => i.id === product.id);
    const isPanipat = product.city.toLowerCase() === 'panipat';
    const discountPercent = Math.round(((product.mrp - product.price) / product.mrp) * 100);

    return `
      <div class="product-card group bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col justify-between shadow-sm relative">
        
        <!-- Image & Badges Container -->
        <div class="relative h-56 bg-slate-100 overflow-hidden cursor-pointer" onclick="App.openProductModal('${product.id}')">
          <img 
            src="${product.image}" 
            alt="${product.name}" 
            loading="lazy"
            class="w-full h-full object-cover object-center transform group-hover:scale-105 transition duration-500"
          />

          <!-- Wishlist Heart Button -->
          <button 
            type="button"
            onclick="event.stopPropagation(); App.toggleWishlist('${product.id}')"
            class="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 hover:bg-white shadow-md transition z-10"
            title="Add to Wishlist"
          >
            ${Icons.heart("w-4 h-4", inWishlist)}
          </button>

          <!-- Origin Seal Badge -->
          <div class="absolute top-2.5 left-2.5 z-10">
            <span class="${isPanipat ? 'origin-seal-panipat' : 'origin-seal'} text-[10px]">
              ${Icons.badgeCheck("w-3 h-3 text-amber-700")}
              Made in ${product.city}
            </span>
          </div>

          <!-- Discount Pill -->
          ${discountPercent > 0 ? `
            <div class="absolute bottom-2.5 left-2.5 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
              ${discountPercent}% OFF
            </div>
          ` : ''}
        </div>

        <!-- Card Body -->
        <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
          
          <!-- Maker Brand & City -->
          <div>
            <div class="flex items-center justify-between text-[11px] mb-1">
              <span class="font-bold text-amber-900 truncate max-w-[170px]" title="${maker.name}">
                ${maker.name}
              </span>
              <span class="text-slate-400 font-medium">${product.city}</span>
            </div>

            <!-- Product Title -->
            <h4 
              onclick="App.openProductModal('${product.id}')" 
              class="font-medium text-xs sm:text-sm text-slate-900 group-hover:text-indigo-950 font-sans line-clamp-2 cursor-pointer transition leading-snug"
              title="${product.name}"
            >
              ${product.name}
            </h4>
          </div>

          <!-- Rating & Spec Snippet -->
          <div class="flex items-center justify-between text-xs pt-1">
            <div class="flex items-center gap-1 bg-amber-50 border border-amber-200/60 px-1.5 py-0.5 rounded text-[11px] font-bold text-amber-900">
              ${Icons.star("w-3 h-3 text-amber-500 fill-amber-500")}
              <span>${product.rating}</span>
              <span class="text-slate-400 font-normal">(${product.reviewsCount})</span>
            </div>
            <span class="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">
              Direct from Maker
            </span>
          </div>

          <!-- Price & Action Button -->
          <div class="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
            <div>
              <div class="flex items-baseline gap-1.5">
                <span class="text-base sm:text-lg font-black font-sans text-indigo-950">₹${product.price.toLocaleString('en-IN')}</span>
                <span class="text-xs text-slate-400 line-through">₹${product.mrp.toLocaleString('en-IN')}</span>
              </div>
              <span class="text-[10px] text-slate-500 block">incl. all taxes</span>
            </div>

            <!-- Add to Cart or Stepper -->
            ${cartItem ? `
              <div class="flex items-center border border-indigo-950 rounded-xl overflow-hidden text-xs bg-indigo-50 font-bold">
                <button onclick="event.stopPropagation(); App.updateCartQuantity('${product.id}', ${cartItem.quantity - 1})" class="px-2 py-1 text-indigo-950 hover:bg-indigo-200">-</button>
                <span class="px-2 py-1 text-indigo-950">${cartItem.quantity}</span>
                <button onclick="event.stopPropagation(); App.updateCartQuantity('${product.id}', ${cartItem.quantity + 1})" class="px-2 py-1 text-indigo-950 hover:bg-indigo-200">+</button>
              </div>
            ` : `
              <button 
                onclick="event.stopPropagation(); App.addToCart('${product.id}')"
                class="px-3 py-1.5 rounded-xl bg-indigo-950 hover:bg-indigo-900 text-white text-xs font-semibold shadow-sm transition active:scale-95 flex items-center gap-1"
              >
                ${Icons.shoppingBag("w-3.5 h-3.5 text-amber-300")}
                <span>Add</span>
              </button>
            `}
          </div>

        </div>

      </div>
    `;
  },

  // Featured Products Row with Quick Filters
  renderFeaturedSection(state) {
    const featuredList = PRODUCTS.filter(p => p.isFeatured).slice(0, 8);

    return `
      <section class="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-amber-800">Direct From Specialist Workshops</span>
            <h2 class="text-2xl sm:text-3xl font-serif font-black text-indigo-950 mt-1">
              Featured Artisan Masterpieces
            </h2>
            <p class="text-xs sm:text-sm text-slate-600 mt-1">
              Hand-picked crafts certified by local city guilds and master weavers.
            </p>
          </div>

          <div class="flex items-center gap-2">
            <button 
              onclick="App.navigate('catalog')" 
              class="px-4 py-2 rounded-xl text-xs font-bold text-indigo-950 border border-slate-300 hover:bg-amber-50 transition"
            >
              View Full Catalog (68)
            </button>
          </div>
        </div>

        <!-- Products Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          ${featuredList.map(prod => this.renderProductCard(prod, state)).join('')}
        </div>
      </section>
    `;
  },

  // Meet the Makers Section
  renderMeetMakersSection(state) {
    const makersToShow = MAKERS.slice(0, 4);

    return `
      <section class="py-14 bg-gradient-to-b from-amber-50/70 to-orange-50/40 border-t border-amber-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-2xl mx-auto mb-10">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-800">The Hands Behind the Craft</span>
            <h2 class="text-2xl sm:text-3xl font-serif font-black text-indigo-950 mt-1">
              Meet the Masters & Guilds
            </h2>
            <p class="text-xs sm:text-sm text-slate-600 mt-2">
              On Anantrang, you don’t buy from faceless labels. You buy directly from generational weavers, metalsmiths, and woodcarvers.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            ${makersToShow.map(maker => {
              return `
                <div class="bg-white rounded-2xl p-5 border border-amber-200/70 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4">
                  <div class="space-y-3">
                    <div class="flex items-center gap-3">
                      <img 
                        src="${maker.avatar}" 
                        alt="${maker.founder}" 
                        class="w-13 h-13 rounded-full object-cover border-2 border-amber-400"
                      />
                      <div>
                        <h4 class="font-bold text-sm text-indigo-950 leading-tight">${maker.name}</h4>
                        <p class="text-xs text-amber-800 font-medium">${maker.founder}</p>
                        <p class="text-[11px] text-slate-400">${maker.city}, ${maker.state}</p>
                      </div>
                    </div>

                    <div class="bg-amber-50/80 p-2.5 rounded-xl border border-amber-100 text-xs">
                      <span class="font-bold text-amber-950 block text-[11px]">Certified Origin:</span>
                      <span class="text-slate-700">${maker.verifiedBadge}</span>
                    </div>

                    <p class="text-xs text-slate-600 leading-relaxed italic">
                      "${maker.bio}"
                    </p>
                  </div>

                  <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span class="font-black text-indigo-950 font-sans">${maker.experienceYears} Years</span>
                      <span class="text-[10px] text-slate-400 block">Heritage Craft</span>
                    </div>
                    <button 
                      onclick="App.filterByMaker('${maker.id}')"
                      class="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-950 font-bold text-[11px] transition"
                    >
                      View Workshop
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  },

  // The Anantrang Fair Trade Guarantee / Economics Explainer
  renderWhyAnantrang() {
    return `
      <section class="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-indigo-950 text-white rounded-3xl p-6 sm:p-10 border border-amber-500/30 shadow-xl">
          <div class="text-center max-w-2xl mx-auto mb-8">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-300">Direct-to-Consumer Economics</span>
            <h2 class="text-2xl sm:text-3xl font-serif font-black mt-1">
              How Your Money Empowers Indian Artisans
            </h2>
            <p class="text-xs sm:text-sm text-slate-300 mt-2">
              Compare the standard retail middleman supply chain with Anantrang’s 7% transparent commission model.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <!-- Traditional Way -->
            <div class="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-rose-400 font-bold text-xs uppercase tracking-wider">Traditional Retail Chain</span>
                <span class="text-xs text-rose-300 bg-rose-500/20 px-2 py-0.5 rounded">High Middlemen Margin</span>
              </div>
              <p class="text-xs text-slate-300">
                A Panipat bedsheet made for ₹500 passes through local agents, regional distributors, wholesalers, and mall showrooms, retailing for <strong>₹2,499</strong>. The weaver receives only 20%.
              </p>
              
              <div class="space-y-2 text-xs pt-2">
                <div class="flex justify-between text-slate-400"><span>Weaver receives:</span><span class="font-bold text-white">₹500 (20%)</span></div>
                <div class="flex justify-between text-rose-300"><span>Brokers & Distributors cut:</span><span class="font-bold">₹1,100 (44%)</span></div>
                <div class="flex justify-between text-rose-300"><span>Retail showroom markup:</span><span class="font-bold">₹899 (36%)</span></div>
                <div class="w-full bg-white/20 h-2 rounded-full overflow-hidden flex">
                  <div class="bg-amber-400 w-[20%]"></div>
                  <div class="bg-rose-500 w-[80%]"></div>
                </div>
              </div>
            </div>

            <!-- Anantrang Way -->
            <div class="bg-gradient-to-br from-amber-500/10 to-indigo-900/50 border border-amber-400/40 rounded-2xl p-5 space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-amber-300 font-bold text-xs uppercase tracking-wider">Anantrang Direct Model</span>
                <span class="text-xs text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded font-bold">93% To Maker</span>
              </div>
              <p class="text-xs text-slate-300">
                You pay <strong>₹1,299</strong> directly to the Panipat weaver. Anantrang retains only 7% (₹91) to maintain the digital platform, verified origin seals, and payment infrastructure.
              </p>
              
              <div class="space-y-2 text-xs pt-2">
                <div class="flex justify-between text-emerald-400 font-bold"><span>Direct Maker Payout:</span><span>₹1,208 (93%)</span></div>
                <div class="flex justify-between text-amber-300 font-medium"><span>Anantrang Platform Fee (7%):</span><span>₹91 (7%)</span></div>
                <div class="flex justify-between text-slate-400"><span>Middlemen & Broker cut:</span><span class="text-emerald-400 font-bold">₹0 (ZERO)</span></div>
                <div class="w-full bg-white/20 h-2 rounded-full overflow-hidden flex">
                  <div class="bg-emerald-400 w-[93%]"></div>
                  <div class="bg-amber-400 w-[7%]"></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    `;
  },

  // Footer Component
  renderFooter(state) {
    return `
      <footer class="bg-indigo-950 text-slate-300 border-t border-amber-500/20 pt-12 pb-8">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-white/10">
            
            <!-- Col 1: Brand Info -->
            <div class="lg:col-span-2 space-y-4">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-900 to-amber-700 flex items-center justify-center text-white border border-amber-300/30">
                  <span class="text-xl font-serif font-black">अ</span>
                </div>
                <div>
                  <span class="text-2xl font-serif font-bold text-white tracking-tight">Anantrang</span>
                  <span class="block text-[11px] text-amber-300 font-medium">From the city of weavers to your home</span>
                </div>
              </div>
              <p class="text-xs text-slate-400 leading-relaxed max-w-sm">
                India’s premier origin-verified marketplace connecting city speciality makers directly to buyers. Every product is stamped with its authentic city origin seal. Launch City: Panipat, Haryana.
              </p>
              <div class="flex items-center gap-2 text-xs text-amber-200">
                ${Icons.shieldCheck("w-4 h-4 text-amber-400")}
                <span>100% Genuine Origin Authenticity Guaranteed</span>
              </div>
            </div>

            <!-- Col 2: Heritage Cities -->
            <div class="space-y-3">
              <h4 class="text-xs font-bold uppercase tracking-wider text-white">Artisan Cities</h4>
              <ul class="space-y-2 text-xs text-slate-400">
                <li><a href="#" onclick="event.preventDefault(); App.filterByCity('panipat')" class="hover:text-amber-300 flex items-center gap-1 font-semibold text-amber-200">Panipat (Launch City 🚀)</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCity('jaipur')" class="hover:text-amber-300">Jaipur (Blockprints)</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCity('moradabad')" class="hover:text-amber-300">Moradabad (Brassware)</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCity('firozabad')" class="hover:text-amber-300">Firozabad (Glassware)</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCity('varanasi')" class="hover:text-amber-300">Varanasi (Silk Sarees)</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCity('ludhiana')" class="hover:text-amber-300">Ludhiana (Woollens)</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCity('kanpur')" class="hover:text-amber-300">Kanpur (Leather Goods)</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCity('saharanpur')" class="hover:text-amber-300">Saharanpur (Wood Decor)</a></li>
              </ul>
            </div>

            <!-- Col 3: Categories -->
            <div class="space-y-3">
              <h4 class="text-xs font-bold uppercase tracking-wider text-white">Categories</h4>
              <ul class="space-y-2 text-xs text-slate-400">
                <li><a href="#" onclick="event.preventDefault(); App.filterByCategory('bedsheets')" class="hover:text-amber-300">Bedsheets & Bedding</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCategory('towels')" class="hover:text-amber-300">Towels & Bath Linen</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCategory('curtains')" class="hover:text-amber-300">Curtains & Drapes</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCategory('blankets')" class="hover:text-amber-300">Blankets & Quilts</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCategory('brassware')" class="hover:text-amber-300">Brassware & Metal</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.filterByCategory('sarees')" class="hover:text-amber-300">Sarees & Handloom</a></li>
              </ul>
            </div>

            <!-- Col 4: Platform & Makers -->
            <div class="space-y-3">
              <h4 class="text-xs font-bold uppercase tracking-wider text-white">For Artisans & Buyers</h4>
              <ul class="space-y-2 text-xs text-slate-400">
                <li><a href="#" onclick="event.preventDefault(); App.showLoginModal('maker')" class="hover:text-amber-300 font-semibold text-amber-200">Sell on Anantrang (7% Fee)</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.navigate('maker-dashboard')" class="hover:text-amber-300">Maker Dashboard Demo</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.showDemoInfoModal()" class="hover:text-amber-300">How Origin Seals Work</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.showDemoInfoModal()" class="hover:text-amber-300">Direct NEFT Settlement</a></li>
                <li><a href="#" onclick="event.preventDefault(); App.showDemoInfoModal()" class="hover:text-amber-300">University Presentation Notes</a></li>
              </ul>
            </div>

          </div>

          <!-- Bottom Copyright -->
          <div class="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>© 2026 Anantrang Marketplace — Prototype Built for University Demo. All dummy craft data.</p>
            <div class="flex items-center gap-4 text-xs">
              <span class="text-amber-400 font-medium">Panipat Launch City</span>
              <span>•</span>
              <span>Direct Handloom Trade</span>
              <span>•</span>
              <span>100% Zero Middlemen</span>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
};
