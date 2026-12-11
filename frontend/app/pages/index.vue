<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero">
      <div 
        v-for="(slide, index) in heroSlidesList" 
        :key="index"
        class="hero-bg-layer"
        :class="{ active: currentBgIndex === index, 'is-custom': isCustomSlide(slide.image) }"
        :style="!isCustomSlide(slide.image) ? { backgroundImage: `url(${getHeroBgUrl(slide.image)})` } : {}"
      >
        <!-- Custom right-side image slide with fixed left brand theme -->
        <template v-if="isCustomSlide(slide.image)">
          <div 
            class="hero-custom-right-img" 
            :style="{ backgroundImage: `url(${getHeroBgUrl(slide.image)})` }"
          ></div>

          <!-- Rainbow Paint Splash Arch Frame (when tick is ON) -->
          <div 
            v-if="slide.show_splash !== false" 
            class="hero-rainbow-splash-frame"
          ></div>

          <!-- Clean soft dark scrim (when tick is OFF) -->
          <div 
            v-else 
            class="hero-custom-left-scrim"
          ></div>
        </template>
      </div>
      <div class="container hero-content">
        <div class="hero-text">
          <div class="section-subtitle">COLORING YOUR WORLD</div>
          <h1 class="hero-title">
            Quality Paints.<br />
            <span class="text-gradient-beautiful">Beautiful</span><br />
            Possibilities.
          </h1>
          <p class="hero-desc">
            Universal Paints is a leading manufacturer and distributor of premium quality paints and coatings trusted by professionals and homeowners.
          </p>
          <div class="hero-actions">
            <NuxtLink to="/shop" class="btn btn-primary">
              Explore Our Products <span class="arrow">→</span>
            </NuxtLink>
            <NuxtLink to="/about" class="btn btn-outline">
              Discover More <span class="arrow">→</span>
            </NuxtLink>
          </div>
        </div>
        <div class="hero-image">
          <!-- Background handles the image now -->
        </div>
      </div>
      
      <!-- Slider Navigation Dots -->
      <div class="hero-slider-nav" v-if="heroSlidesList && heroSlidesList.length > 1">
        <button 
          v-for="(_, index) in heroSlidesList" 
          :key="'dot-'+index"
          class="slider-dot"
          :class="{ active: currentBgIndex === index }"
          @click="setHeroSlide(index)"
          :aria-label="'Change slide ' + (index + 1)"
        ></button>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <div class="container features-grid">
        <div class="feature-card">
          <div class="feature-icon bg-light-red text-red">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"></path><path d="M11 3 8 9l4 12 4-12-3-6"></path><path d="M2 9h20"></path></svg>
          </div>
          <div class="feature-text">
            <h4>Premium Quality</h4>
            <p>International standards with superior quality</p>
          </div>
        </div>
        <div class="feature-card">
          <div class="feature-icon bg-light-orange text-orange">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>
          </div>
          <div class="feature-text">
            <h4>Long Lasting</h4>
            <p>Durable protection for years to come</p>
          </div>
        </div>
        <div class="feature-card">
          <div class="feature-icon bg-light-green text-green">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>
          </div>
          <div class="feature-text">
            <h4>Eco Friendly</h4>
            <p>Low VOC, safe for you and the environment</p>
          </div>
        </div>
        <div class="feature-card">
          <div class="feature-icon bg-light-blue text-blue">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 12 2 2 4-4"></path><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"></path></svg>
          </div>
          <div class="feature-text">
            <h4>Trusted by Experts</h4>
            <p>Preferred choice of professionals</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories (Product Categories from Backend) -->
    <section class="categories-section" v-if="displayCategories && displayCategories.length > 0">
      <div class="container">
        <div class="categories-header">
          <div>
            <div class="section-subtitle">PRODUCT CATEGORIES</div>
            <h2 class="section-title">Paints for Every Surface</h2>
          </div>
          <NuxtLink to="/shop" class="btn btn-outline">
            Find the Right Paint <span class="arrow">→</span>
          </NuxtLink>
        </div>
        
        <div class="categories-grid">
          <NuxtLink 
            v-for="cat in displayCategories" 
            :key="cat.id || cat.name" 
            :to="cat.link" 
            class="category-card"
          >
            <div class="card-img">
              <img :src="cat.image" :alt="cat.name" loading="lazy" decoding="async" />
            </div>
            <div class="card-content">
              <div class="card-title-wrap">
                <div class="card-icon" :class="cat.iconBg">
                  <!-- Exterior Icon -->
                  <svg v-if="cat.iconKey === 'exterior'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                  
                  <!-- Interior Icon -->
                  <svg v-else-if="cat.iconKey === 'interior'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"></rect><path d="M9 22v-4h6v4"></path><path d="M8 6h.01"></path><path d="M16 6h.01"></path><path d="M12 6h.01"></path><path d="M12 10h.01"></path><path d="M12 14h.01"></path><path d="M16 10h.01"></path><path d="M16 14h.01"></path><path d="M8 10h.01"></path><path d="M8 14h.01"></path></svg>
                  
                  <!-- Industrial Icon -->
                  <svg v-else-if="cat.iconKey === 'industrial'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M17 18h1"></path><path d="M12 18h1"></path><path d="M7 18h1"></path></svg>
                  
                  <!-- Wood Icon -->
                  <svg v-else-if="cat.iconKey === 'wood'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 12-8.5 8.5a2.12 2.12 0 1 1-3-3L11 9"></path><path d="M15 13 9 7l4-4 6 6h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1z"></path></svg>
                  
                  <!-- Default Emoji or SVG -->
                  <span v-else-if="cat.iconEmoji" style="font-size: 20px;">{{ cat.iconEmoji }}</span>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C22 6.5 17.5 2 12 2Z"/></svg>
                </div>
                <h3>{{ cat.name }}</h3>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Best Selling Products - Animated Full-Width Showcase -->
    <section class="products-section">
      <div class="products-container">
        <div class="section-header">
          <div>
            <div class="section-subtitle">POPULAR PICKS</div>
            <h2 class="section-title">Best Selling Products</h2>
          </div>
          <NuxtLink to="/shop" class="text-red font-semibold view-all-link">
            View All Products <span class="arrow">→</span>
          </NuxtLink>
        </div>

        <div
          v-if="bestSellingProducts && bestSellingProducts.length > 0 && activeShowcaseProduct"
          class="showcase-stage-wrapper"
          @mouseenter="pauseShowcase"
          @mouseleave="resumeShowcase"
        >
          <!-- Main Full-Width Card -->
          <div class="showcase-full-card">
            <!-- Dynamic Ambient Accent Glow -->
            <div
              class="showcase-ambient-bg"
              :style="{ background: `radial-gradient(circle at 75% 45%, ${activeAccentColor}26 0%, transparent 62%)` }"
            ></div>

            <div class="showcase-grid">
              <!-- Left Column: Product Information & Description -->
              <div class="showcase-info-col">
                <transition name="showcase-text" mode="out-in">
                  <div :key="activeShowcaseProduct.id" class="showcase-info-inner">
                    <div class="showcase-meta-top">
                      <span class="showcase-cat-pill">
                        {{ activeShowcaseProduct.category || 'Universal Coating' }}
                      </span>
                      <span class="showcase-counter">
                        {{ String(activeBestSellerIdx + 1).padStart(2, '0') }} / {{ String(bestSellingProducts.length).padStart(2, '0') }}
                      </span>
                    </div>

                    <h3 class="showcase-product-title">{{ activeShowcaseProduct.name }}</h3>

                    <p class="showcase-product-desc">
                      {{ getArticleExcerpt(activeShowcaseProduct.description, 230) || activeShowcaseProduct.subtitle }}
                    </p>

                    <!-- Key Highlights -->
                    <ul
                      v-if="activeShowcaseProduct.features && activeShowcaseProduct.features.length"
                      class="showcase-features-list"
                    >
                      <li
                        v-for="(feat, fIdx) in activeShowcaseProduct.features.slice(0, 3)"
                        :key="fIdx"
                      >
                        <span class="feat-check-dot">✓</span>
                        <span>{{ feat }}</span>
                      </li>
                    </ul>

                    <!-- Pack Sizes & CTA Row -->
                    <div class="showcase-bottom-bar">
                      <div
                        v-if="activeShowcaseProduct.pack_sizes && activeShowcaseProduct.pack_sizes.length"
                        class="showcase-sizes"
                      >
                        <span class="sizes-label">Available Packs:</span>
                        <div class="sizes-list">
                          <span
                            v-for="(size, sIdx) in activeShowcaseProduct.pack_sizes.slice(0, 4)"
                            :key="sIdx"
                            class="size-chip"
                          >
                            {{ typeof size === 'object' && size !== null ? size.size : size }}
                          </span>
                        </div>
                      </div>

                      <div class="showcase-cta-group">
                        <NuxtLink
                          :to="`/shop/${getProductSlug(activeShowcaseProduct)}`"
                          class="btn btn-primary showcase-explore-btn"
                        >
                          <span>Explore Product</span>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" class="btn-arrow-svg">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                          </svg>
                        </NuxtLink>
                        <button
                          type="button"
                          class="showcase-arrow-btn"
                          @click="prevBestSeller"
                          aria-label="Previous best selling product"
                        >
                          &#8592;
                        </button>
                        <button
                          type="button"
                          class="showcase-arrow-btn"
                          @click="nextBestSeller"
                          aria-label="Next best selling product"
                        >
                          &#8594;
                        </button>
                      </div>
                    </div>
                  </div>
                </transition>
              </div>

              <!-- Right Column: Large Angled Animated Paint Bucket -->
              <div class="showcase-bucket-col">
                <NuxtLink
                  :to="`/shop/${getProductSlug(activeShowcaseProduct)}`"
                  class="bucket-stage-link"
                  :aria-label="`View ${activeShowcaseProduct.name}`"
                >
                  <!-- Animated Color Halo Behind Bucket -->
                  <div
                    class="bucket-halo"
                    :style="{ '--halo-color': activeAccentColor }"
                  ></div>

                  <!-- Realistic Ground Shadow Under Angled Bucket -->
                  <div class="bucket-ground-shadow"></div>

                  <!-- Pre-rendered Stacked Bucket Stage (Zero-Delay Preloaded Shrink-Out / Pop-In) -->
                  <div class="bucket-stack-stage">
                    <div
                      v-for="(prod, idx) in bestSellingProducts"
                      :key="prod.id"
                      class="bucket-anim-wrap"
                      :class="{
                        'is-active': idx === activeBestSellerIdx,
                        'is-leaving': idx === prevBestSellerIdx && idx !== activeBestSellerIdx,
                        'is-first-render': !hasShowcaseCycled && idx === 0
                      }"
                    >
                      <img
                        :src="getProductImageUrl(prod.main_image)"
                        :alt="prod.name"
                        class="hero-bucket-img"
                        loading="eager"
                        decoding="sync"
                        :fetchpriority="idx === 0 ? 'high' : 'auto'"
                      />
                    </div>
                  </div>

                  <span class="bucket-hover-hint">
                    <span>Explore Shade &amp; Specs</span>
                    <span>&rarr;</span>
                  </span>
                </NuxtLink>
              </div>
            </div>

            <!-- Autoplay Cycle Progress Line -->
            <div class="showcase-progress-track">
              <div
                :key="`${activeShowcaseProduct.id}-${isShowcasePaused}`"
                class="showcase-progress-fill"
                :class="{ 'is-paused': isShowcasePaused }"
              ></div>
            </div>
          </div>

          <!-- Circular Carousel Loop Thumbnail Strip -->
          <div class="showcase-carousel-strip" role="tablist" aria-label="Best Selling Products Carousel">
            <button
              v-for="(prod, idx) in bestSellingProducts"
              :key="prod.id"
              type="button"
              class="carousel-thumb-item"
              :class="{ active: idx === activeBestSellerIdx }"
              @click="selectBestSeller(idx)"
            >
              <div
                class="thumb-bucket-ring"
                :style="{ '--thumb-accent': getShowcaseAccent(idx) }"
              >
                <img
                  :src="getProductImageUrl(prod.main_image)"
                  :alt="prod.name"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <span class="thumb-title">{{ prod.name }}</span>
            </button>
          </div>
        </div>

        <div v-else class="empty-products-box">
          <p>Explore our wide selection of paints and primers in the shop.</p>
          <NuxtLink to="/shop" class="btn btn-primary mt-4">Visit Shop</NuxtLink>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="about-section">
      <div class="about-image">
        <img :src="aboutSectionImage" alt="About Universal Paints" loading="lazy" decoding="async" />
      </div>
      <div class="about-content">
        <div class="section-subtitle">ABOUT UNIVERSAL PAINTS</div>
        <h2 class="section-title">A Legacy of Quality and Commitment</h2>
        <p class="about-desc">
          For over two decades, we have been committed to delivering innovative, reliable and sustainable paint solutions that beautify spaces and protect what matters most.
        </p>
        
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-icon text-red">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path></svg>
            </div>
            <div class="stat-number">20+</div>
            <div class="stat-label">Years of<br/>Excellence</div>
          </div>
          <div class="stat-item">
            <div class="stat-icon text-orange">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"></path><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"></path><path d="M2 7h20"></path></svg>
            </div>
            <div class="stat-number text-orange">1000+</div>
            <div class="stat-label">Retailers<br/>Nationwide</div>
          </div>
          <div class="stat-item">
            <div class="stat-icon text-green">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"></path><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path></svg>
            </div>
            <div class="stat-number text-green">500+</div>
            <div class="stat-label">Products<br/>Available</div>
          </div>
          <div class="stat-item">
            <div class="stat-icon text-blue">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            </div>
            <div class="stat-number text-blue">50+</div>
            <div class="stat-label">Expert<br/>Employees</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Network Section -->
    <section class="network-section">
      <div class="container network-content">
        <div class="network-text">
          <div class="section-subtitle">NATIONWIDE PRESENCE</div>
          <h2 class="section-title">Strong Network.<br/>Reliable Service.</h2>
          <p class="network-desc">
            Our wide distribution network ensures our products and services are always close to you across Sri Lanka.
          </p>
          <NuxtLink to="/contact" class="btn btn-outline">
            Find a Distributor <span class="arrow text-red">→</span>
          </NuxtLink>
        </div>
        <div class="network-map">
          <div class="map-container">
            <img src="/images/srilanka-map.svg" alt="Sri Lanka Map" class="sl-map" />
            <!-- Location Pins -->
            <div class="map-pin pin-colombo" title="Western Province"></div>
            <div class="map-pin pin-kandy" title="Central Province"></div>
            <div class="map-pin pin-galle" title="Southern Province"></div>
            <div class="map-pin pin-kurunegala" title="North Western Province"></div>
            <div class="map-pin pin-batticaloa" title="Eastern Province"></div>
            <div class="map-pin pin-anuradhapura" title="North Central Province"></div>
            <div class="map-pin pin-badulla" title="Uva Province"></div>
            <div class="map-pin pin-ratnapura" title="Sabaragamuwa Province"></div>
          </div>
        </div>
        <div class="network-features">
          <h4>We Are Everywhere</h4>
          <ul class="check-list">
            <li>Islandwide distribution network</li>
            <li>On-time delivery you can trust</li>
            <li>Dedicated technical support</li>
            <li>Growing stronger every day</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- News & Events Section -->
    <section class="news-section" v-if="latestArticles && latestArticles.length > 0">
      <div class="container">
        <div class="news-header">
          <div class="news-header-text">
            <div class="section-subtitle">LATEST UPDATES</div>
            <h2 class="section-title">News &amp; Events</h2>
            <p class="news-subtitle-desc">
              Discover company announcements, industry insights, technical innovations, and the latest happenings at Universal Paints.
            </p>
          </div>
          <div class="news-header-cta">
            <NuxtLink to="/blog" class="btn btn-outline-red btn-view-all-news">
              <span>View All News &amp; Events</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="btn-arrow-icon">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </NuxtLink>
          </div>
        </div>

        <div class="news-grid">
          <article 
            v-for="article in latestArticles" 
            :key="article.id || article.slug" 
            class="news-card"
          >
            <NuxtLink :to="`/blog/${article.slug}`" class="news-card-link">
              <div class="news-img-wrap">
                <img 
                  :src="getArticleImageUrl(article.image)" 
                  :alt="article.title" 
                  loading="lazy" 
                  decoding="async" 
                />
                <span class="news-tag-badge">{{ getArticleCategory(article) }}</span>
              </div>
              <div class="news-card-content">
                <div class="news-meta">
                  <span class="news-meta-item">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-3.5 h-3.5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                    </svg>
                    {{ formatArticleDate(article.published_at || article.created_at) }}
                  </span>
                  <span class="news-meta-dot">•</span>
                  <span class="news-meta-item">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-3.5 h-3.5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                    4 min read
                  </span>
                </div>
                <h3 class="news-card-title" :title="article.title">
                  {{ article.title }}
                </h3>
                <p class="news-card-excerpt">
                  {{ getArticleExcerpt(article.content) }}
                </p>
                <div class="news-card-footer">
                  <span class="news-read-more">
                    <span>Read Article</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="btn-arrow-icon">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </NuxtLink>
          </article>
        </div>

        <div class="news-mobile-cta">
          <NuxtLink to="/blog" class="btn btn-outline-red w-100 btn-view-more">
            <span>View All News &amp; Events</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="btn-arrow-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="why-us">
      <div class="container">
        <div class="section-subtitle">WHY CHOOSE US</div>
        <h2 class="section-title">More Than Just Paint</h2>
        
        <div class="reasons-grid">
          <div class="reason-card">
            <div class="reason-icon bg-light-red text-red">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31"></path><path d="M14 9.3V2"></path><path d="M8.5 2h7"></path><path d="M14 9.3a6.5 6.5 0 1 1-4 0"></path><path d="M5.52 16h12.96"></path></svg>
            </div>
            <div class="reason-text">
              <h4>Innovation</h4>
              <p>Continuous research and development for superior paint chemistry</p>
            </div>
          </div>
          <div class="reason-card">
            <div class="reason-icon bg-light-orange text-orange">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>
            </div>
            <div class="reason-text">
              <h4>Quality Assurance</h4>
              <p>Rigorous quality control and batch testing at every step</p>
            </div>
          </div>
          <div class="reason-card">
            <div class="reason-icon bg-light-green text-green">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 0 0 1.42 0l4.58-4.58a1 1 0 0 0 0-1.42l-3-3a1 1 0 0 0-1.42 0L13 11.58"></path><path d="m7 7 2-2a1 1 0 0 1 1.42 0l3 3a1 1 0 0 1 0 1.42L12 10.83"></path><path d="M18 21a8 8 0 0 0-8-8"></path><path d="M6 3a8 8 0 0 0 8 8"></path></svg>
            </div>
            <div class="reason-text">
              <h4>Customer First</h4>
              <p>Dedicated technical support and expert color consultancy</p>
            </div>
          </div>
          <div class="reason-card">
            <div class="reason-icon bg-light-blue text-blue">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path><path d="M15 18H9"></path><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path><circle cx="17" cy="18" r="2"></circle><circle cx="7" cy="18" r="2"></circle></svg>
            </div>
            <div class="reason-text">
              <h4>Reliable Distribution</h4>
              <p>Strong nationwide logistics ensuring prompt delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue';

useSeoMeta({
  title: 'Universal Paints | Premium Quality Paints & Coatings Sri Lanka',
  description: 'Leading manufacturer and distributor of premium architectural, decorative, and waterproofing paints for every surface. Over 20 years of excellence across Sri Lanka.',
  keywords: 'universal paints, universal paints sri lanka, buy paint sri lanka, exterior paint, interior emulsion, waterproofing paint, wall filler, wood finishes, paint dealers colombo',
  ogTitle: 'Universal Paints | Premium Quality Paints & Coatings',
  ogDescription: 'Discover high-performance paints and coatings designed to protect and beautify what matters most. Nationwide delivery and dealer network.',
  ogImage: 'https://universalpaints.lk/images/logo/Logo.webp',
  ogUrl: 'https://universalpaints.lk/',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Universal Paints | Premium Quality Paints & Coatings',
  twitterDescription: 'Discover high-performance paints and coatings designed to protect and beautify what matters most.',
  twitterImage: 'https://universalpaints.lk/images/logo/Logo.webp'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://universalpaints.lk/' }
  ]
})

const config = useRuntimeConfig()
const cleanApiBase = computed(() => (config.public.apiBase || 'https://api.universalpaints.lk').replace(/\/api\/?$/, ''))

const { data: allProducts } = await useFetch(() => `${cleanApiBase.value}/api/products`, { key: 'home-products' })
const bestSellingProducts = computed(() => {
  if (!allProducts.value) return []
  const list = Array.isArray(allProducts.value) ? allProducts.value : (allProducts.value?.data || [])
  return list.filter(p => p.is_best_seller).slice(0, 8)
})

const showcaseAccents = ['#E3000F', '#F59E0B', '#2563EB', '#10B981', '#D97706', '#0EA5E9', '#DC2626', '#6366F1']
const getShowcaseAccent = (idx) => showcaseAccents[idx % showcaseAccents.length]

const getProductImageUrl = (path) => {
  if (!path) return '/images/products/paint-bucket.webp'
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  if (path.startsWith('/images/')) return path
  return `${cleanApiBase.value}${path}`
}

const activeBestSellerIdx = ref(0)
const prevBestSellerIdx = ref(-1)
const hasShowcaseCycled = ref(false)
const isShowcasePaused = ref(false)
let showcaseTimer = null

const activeShowcaseProduct = computed(() => {
  const list = bestSellingProducts.value || []
  if (!list.length) return null
  return list[activeBestSellerIdx.value % list.length]
})

const activeAccentColor = computed(() => getShowcaseAccent(activeBestSellerIdx.value))

const preloadBestSellerImages = () => {
  if (typeof window === 'undefined') return
  for (const prod of bestSellingProducts.value || []) {
    const src = getProductImageUrl(prod.main_image)
    const img = new window.Image()
    img.src = src
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {})
    }
  }
}

watch(bestSellingProducts, () => {
  preloadBestSellerImages()
})

const setShowcaseIdx = (newIdx) => {
  if (newIdx === activeBestSellerIdx.value) return
  prevBestSellerIdx.value = activeBestSellerIdx.value
  activeBestSellerIdx.value = newIdx
  hasShowcaseCycled.value = true
}

const startShowcaseLoop = () => {
  if (showcaseTimer) clearInterval(showcaseTimer)
  showcaseTimer = setInterval(() => {
    const len = bestSellingProducts.value?.length || 0
    if (len > 1 && !isShowcasePaused.value) {
      setShowcaseIdx((activeBestSellerIdx.value + 1) % len)
    }
  }, 4600)
}

const nextBestSeller = () => {
  const len = bestSellingProducts.value?.length || 0
  if (len <= 1) return
  setShowcaseIdx((activeBestSellerIdx.value + 1) % len)
  startShowcaseLoop()
}

const prevBestSeller = () => {
  const len = bestSellingProducts.value?.length || 0
  if (len <= 1) return
  setShowcaseIdx((activeBestSellerIdx.value - 1 + len) % len)
  startShowcaseLoop()
}

const selectBestSeller = (idx) => {
  setShowcaseIdx(idx)
  startShowcaseLoop()
}

const pauseShowcase = () => {
  isShowcasePaused.value = true
}

const resumeShowcase = () => {
  isShowcasePaused.value = false
}

// Fetch active categories from backend
const { data: backendCategories } = await useFetch(() => `${cleanApiBase.value}/api/categories?active_only=true`, { key: 'home-categories' })

// Fetch latest blog articles for News & Events section directly from backend API
const { data: allBlogs } = await useFetch(() => `${cleanApiBase.value}/api/blogs`, { key: 'home-latest-blogs' })

// Fetch home page web layout configuration (hero slider images, media assets)
const { data: homeLayout } = await useFetch(() => `${cleanApiBase.value}/api/web-layout/home`, { key: 'home-web-layout' })

const latestArticles = computed(() => {
  const list = Array.isArray(allBlogs.value) ? allBlogs.value : (allBlogs.value?.data || [])
  return list.slice(0, 3)
})

const getArticleImageUrl = (path) => {
  if (!path) return '/images/about-us-page/hero.webp'
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  if (path.startsWith('/images/')) return path
  if (path.startsWith('/storage/')) return `${cleanApiBase.value}${path}`
  return `${cleanApiBase.value}${path}`
}

const getArticleExcerpt = (html, maxLen = 115) => {
  if (!html) return ''
  const clean = html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
  return clean.length > maxLen ? clean.substring(0, maxLen) + '...' : clean
}

const formatArticleDate = (dateStr) => {
  if (!dateStr) return 'Latest'
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  } catch (e) {
    return dateStr
  }
}

const getArticleCategory = (article) => {
  if (article.category) return article.category
  const title = (article.title || '').toLowerCase()
  if (title.includes('waterproof') || title.includes('technology') || title.includes('innovat')) return 'Innovation'
  if (title.includes('color') || title.includes('trend') || title.includes('interior')) return 'Trends & Ideas'
  if (title.includes('network') || title.includes('distribut') || title.includes('expand')) return 'Network & Growth'
  if (title.includes('event') || title.includes('exhibition') || title.includes('launch')) return 'Events'
  return 'Company News'
}

const getCategoryImageUrl = (path) => {
  if (!path) return '/images/products/exterior.webp'
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  if (path.startsWith('/storage/')) return `${cleanApiBase.value}${path}`
  return path
}

const getCategoryIconKey = (name) => {
  const n = (name || '').toLowerCase()
  if (n.includes('exterior') || n.includes('outdoor')) return 'exterior'
  if (n.includes('interior') || n.includes('indoor') || n.includes('wall')) return 'interior'
  if (n.includes('industrial') || n.includes('metal') || n.includes('floor') || n.includes('protective')) return 'industrial'
  if (n.includes('wood') || n.includes('varnish') || n.includes('timber')) return 'wood'
  return 'default'
}

const colorCycle = ['bg-red', 'bg-orange', 'bg-blue', 'bg-green']

const displayCategories = computed(() => {
  const list = Array.isArray(backendCategories.value) ? backendCategories.value : (backendCategories.value?.data || [])

  if (list && list.length > 0) {
    // If categories are marked for home display in admin, show those; otherwise show up to 4 active categories
    const homeList = list.filter(cat => cat.show_on_home)
    const effectiveList = homeList.length > 0 ? homeList : list.slice(0, 4)

    return effectiveList.map((cat, index) => {
      return {
        id: cat.id,
        name: cat.name,
        image: getCategoryImageUrl(cat.image),
        iconKey: getCategoryIconKey(cat.name),
        iconEmoji: cat.icon,
        iconBg: colorCycle[index % colorCycle.length],
        link: `/shop?category=${encodeURIComponent(cat.name)}`
      }
    })
  }
  return []
})

const defaultHeroSlides = [
  '/images/home-page/dark-hero-bg1.webp',
  '/images/home-page/dark-hero-bg2.webp',
  '/images/home-page/dark-hero-bg3.webp'
]

const heroSlidesList = computed(() => {
  const slides = homeLayout.value?.hero_slides
  if (Array.isArray(slides) && slides.length > 0) {
    const valid = slides
      .filter(s => {
        const img = typeof s === 'string' ? s : s?.image
        return Boolean(img && String(img).trim())
      })
      .map((s, idx) => {
        if (typeof s === 'string') {
          return { id: idx + 1, image: s, title: `Slide ${idx + 1}`, show_splash: true }
        }
        return {
          id: s.id || (idx + 1),
          image: s.image,
          title: s.title || `Slide ${idx + 1}`,
          show_splash: s.show_splash !== false
        }
      })
    if (valid.length > 0) return valid
  }
  return defaultHeroSlides.map((img, idx) => ({
    id: idx + 1,
    image: img,
    title: `Slide ${idx + 1}`,
    show_splash: true
  }))
})

const heroBackgrounds = computed(() => heroSlidesList.value)

const getHeroBgUrl = (bg) => {
  if (!bg) return '/images/home-page/dark-hero-bg1.webp'
  if (bg.startsWith('http://') || bg.startsWith('https://')) return bg
  if (bg.startsWith('/images/')) return bg
  if (bg.startsWith('/storage/')) return `${cleanApiBase.value}${bg}`
  return `${cleanApiBase.value}${bg}`
}

const aboutSectionImage = computed(() => {
  const img = homeLayout.value?.about_image
  if (img && typeof img === 'string' && img.trim() !== '') {
    return getHeroBgUrl(img.trim())
  }
  return '/images/home-page/about-universal-paint.webp'
})

const isCustomSlide = (bg) => {
  const url = typeof bg === 'string' ? bg : (bg?.image || '')
  if (!url) return false
  // Default pre-composited banner files have the full left dark wall + splash already built-in
  if (url.includes('dark-hero-bg1') || url.includes('dark-hero-bg2') || url.includes('dark-hero-bg3')) {
    return false
  }
  return true
}

const currentBgIndex = ref(0);
let bgInterval;

const setHeroSlide = (index) => {
  currentBgIndex.value = index;
  if (bgInterval) {
    clearInterval(bgInterval);
    bgInterval = setInterval(() => {
      const len = heroBackgrounds.value?.length || 1;
      currentBgIndex.value = (currentBgIndex.value + 1) % len;
    }, 5000);
  }
};

onMounted(async () => {
  bgInterval = setInterval(() => {
    const len = heroBackgrounds.value?.length || 1;
    currentBgIndex.value = (currentBgIndex.value + 1) % len;
  }, 5000);
  preloadBestSellerImages();
  startShowcaseLoop();

  // Client-side hydration retry for web layout
  if (!homeLayout.value?.hero_slides?.length) {
    try {
      const lRes = await $fetch(`${cleanApiBase.value}/api/web-layout/home`)
      if (lRes && lRes.hero_slides) {
        homeLayout.value = lRes
      }
    } catch (e) {}
  }

  // Client-side hydration retry if SSR payload was empty or failed
  const currentList = Array.isArray(backendCategories.value) ? backendCategories.value : (backendCategories.value?.data || [])
  if (!currentList.length) {
    try {
      const res = await $fetch(`${cleanApiBase.value}/api/categories?active_only=true`)
      if (res && (Array.isArray(res) ? res.length : res.data?.length)) {
        backendCategories.value = res
      }
    } catch (err) {
      try {
        const res2 = await $fetch('https://api.universalpaints.lk/api/categories?active_only=true')
        if (res2) backendCategories.value = res2
      } catch (e) {}
    }
  }

  // Client-side hydration retry for blogs
  const currentBlogList = Array.isArray(allBlogs.value) ? allBlogs.value : (allBlogs.value?.data || [])
  if (!currentBlogList.length) {
    try {
      const bRes = await $fetch(`${cleanApiBase.value}/api/blogs`)
      if (bRes && (Array.isArray(bRes) ? bRes.length : bRes.data?.length)) {
        allBlogs.value = bRes
      }
    } catch (e) {}
  }
});

onUnmounted(() => {
  if (bgInterval) clearInterval(bgInterval);
  if (showcaseTimer) clearInterval(showcaseTimer);
});
</script>

<style scoped>
.text-green { color: #10B981; }
.text-blue { color: #3B82F6; }
.text-orange { color: #F59E0B; }
.text-red { color: #E3000F; }

.bg-light-red { background-color: #FEE2E2; }
.bg-light-green { background-color: #D1FAE5; }
.bg-light-blue { background-color: #DBEAFE; }
.bg-light-orange { background-color: #FEF3C7; }

.text-gradient-beautiful {
  background: linear-gradient(90deg, #E3000F 0%, #F59E0B 50%, #84CC16 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.home-page {
  overflow-x: hidden;
  width: 100%;
  max-width: 100%;
}

/* Hero */
.hero {
  padding-top: 180px;
  padding-bottom: 120px;
  position: relative;
  overflow: hidden;
  background-color: #031a36;
}
.hero-bg-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0;
  transition: opacity 1.5s ease-in-out;
  z-index: 1;
}
.hero-bg-layer::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.4) 0%, rgba(15, 23, 42, 0.7) 100%);
  pointer-events: none;
}
.hero-bg-layer.active {
  opacity: 1;
}

/* Custom right-side image slide with fixed left brand theme */
.hero-bg-layer.is-custom {
  background-color: #031a36;
}
.hero-custom-right-img {
  position: absolute;
  top: 0;
  right: 0;
  width: 58%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 8%, black 22%);
  -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 8%, black 22%);
}
.hero-custom-left-scrim {
  position: absolute;
  top: 0;
  left: 0;
  width: 52%;
  height: 100%;
  background: linear-gradient(90deg, #031a36 0%, #031a36 75%, transparent 100%);
  pointer-events: none;
}
.hero-rainbow-splash-frame {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('/images/home-page/rainbow-splash-frame.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  pointer-events: none;
}
.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  position: relative;
  z-index: 2;
}
.hero-text {
  margin-top: -60px;
}
.hero-title {
  font-size: 54px;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 20px;
  color: #FFFFFF;
}
.hero-desc {
  font-size: 18px;
  color: #F0F0F0;
  margin-bottom: 40px;
  max-width: 90%;
  line-height: 1.6;
}
.hero-actions {
  display: flex;
  gap: 15px;
}
.hero-actions .btn-outline {
  border-color: #FFFFFF;
  color: #FFFFFF;
  background-color: transparent;
}
.hero-actions .btn-outline:hover {
  background-color: rgba(255, 255, 255, 0.15);
}

/* Slider Dots */
.hero-slider-nav {
  position: absolute;
  bottom: 120px;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 12px;
  z-index: 5;
}
.slider-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.4);
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}
.slider-dot:hover {
  background-color: rgba(255, 255, 255, 0.8);
}
.slider-dot.active {
  background-color: transparent;
  border-color: #E3000F;
  transform: scale(1.3);
}

/* Features */
.features-section {
  padding: 40px 0;
  background-color: var(--bg-light, #F8FAFC);
  position: relative;
  z-index: 10;
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  background: white;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.08);
  margin-top: -100px;
}
.feature-card {
  display: flex;
  align-items: center;
  gap: 15px;
  background: white;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.04);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.03);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.feature-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 16px -2px rgba(0, 0, 0, 0.08);
}
.feature-icon {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.feature-text h4 {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 4px;
  color: #0F172A;
}
.feature-text p {
  font-size: 13px;
  color: var(--text-light, #64748B);
  line-height: 1.4;
  margin: 0;
}

/* Categories */
.categories-section {
  padding: 80px 0;
  background-color: var(--bg-light, #F8FAFC);
}
.categories-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 40px;
}
.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 30px;
}
.category-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 20px -3px rgba(0, 0, 0, 0.06);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
  text-decoration: none;
  color: inherit;
  display: block;
}
.category-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
.card-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  height: auto;
  overflow: hidden;
  position: relative;
  background-color: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
}
.card-img img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.category-card:hover .card-img img {
  transform: scale(1.03);
}
.card-content {
  padding: 20px;
}
.card-title-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}
.card-icon {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
}
.bg-green { background-color: #10B981; }
.bg-blue { background-color: #3B82F6; }
.bg-orange { background-color: #F59E0B; }
.bg-red { background-color: #EF4444; }
.card-content h3 {
  font-size: 17px;
  font-weight: 700;
  margin: 0;
  color: #0F172A;
}

/* Best Selling Products - Full-Width Animated Showcase */
.products-section {
  padding: 76px 0;
  background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
  width: 100%;
  overflow: hidden;
}
.products-container {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 36px;
  box-sizing: border-box;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32px;
}
.view-all-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  text-decoration: none;
  transition: gap 0.2s ease;
}
.view-all-link:hover {
  gap: 12px;
}

.showcase-stage-wrapper {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.showcase-full-card {
  position: relative;
  width: 100%;
  border-radius: 28px;
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  box-shadow: 0 24px 60px -18px rgba(15, 23, 42, 0.12);
  overflow: hidden;
  padding: 46px 52px;
  box-sizing: border-box;
}

.showcase-ambient-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transition: background 0.6s ease;
}

.showcase-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.05fr);
  gap: 36px;
  align-items: center;
}

/* Left Info Column */
.showcase-info-col {
  min-height: 360px;
  display: flex;
  align-items: center;
}

.showcase-info-inner {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.showcase-meta-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.showcase-cat-pill {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border-radius: 999px;
  background: #FEF2F2;
  border: 1px solid #FECACA;
  color: #C4000D;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}

.showcase-counter {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 13px;
  font-weight: 700;
  color: #64748B;
  background: #F1F5F9;
  padding: 4px 10px;
  border-radius: 8px;
}

.showcase-product-title {
  font-size: clamp(24px, 2.8vw, 36px);
  font-weight: 800;
  color: #0F172A;
  line-height: 1.18;
  letter-spacing: -0.02em;
}

.showcase-product-desc {
  font-size: 15.5px;
  color: #475569;
  line-height: 1.65;
  max-width: 620px;
}

.showcase-features-list {
  list-style: none;
  padding: 0;
  margin: 2px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.showcase-features-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #1E293B;
}

.feat-check-dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #DCFCE7;
  color: #15803D;
  font-size: 11px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.showcase-bottom-bar {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-top: 6px;
}

.showcase-sizes {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.sizes-label {
  font-size: 12.5px;
  font-weight: 700;
  color: #64748B;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

.sizes-list {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.size-chip {
  font-size: 12px;
  font-weight: 700;
  color: #0F172A;
  background: #F1F5F9;
  border: 1px solid #E2E8F0;
  padding: 4px 10px;
  border-radius: 8px;
}

.showcase-cta-group {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.showcase-explore-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 26px;
  font-size: 15px;
  box-shadow: 0 10px 24px -6px rgba(227, 0, 15, 0.35);
}

.showcase-explore-btn .btn-arrow-svg {
  width: 18px;
  height: 18px;
  transition: transform 0.25s ease;
}

.showcase-explore-btn:hover .btn-arrow-svg {
  transform: translateX(4px);
}

.showcase-arrow-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1.5px solid #CBD5E1;
  background: #FFFFFF;
  color: #1E293B;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.showcase-arrow-btn:hover {
  border-color: #E3000F;
  color: #E3000F;
  background: #FFF5F5;
  transform: scale(1.06);
}

/* Right Column: Large Angled Bucket Stage */
.showcase-bucket-col {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.bucket-stage-link {
  position: relative;
  width: 100%;
  max-width: 540px;
  height: 450px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
}

.bucket-halo {
  position: absolute;
  width: 350px;
  height: 350px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--halo-color, #E3000F) 0%, transparent 70%);
  opacity: 0.24;
  filter: blur(28px);
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease;
  z-index: 1;
}

.bucket-ground-shadow {
  position: absolute;
  bottom: 18px;
  width: 260px;
  height: 30px;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(15, 23, 42, 0.3) 0%, transparent 72%);
  filter: blur(6px);
  z-index: 2;
  animation: shadowFloat 4s ease-in-out infinite;
  transition: transform 0.45s ease, opacity 0.45s ease;
}

@keyframes shadowFloat {
  0%, 100% { transform: scale(1); opacity: 0.85; }
  50% { transform: scale(0.86); opacity: 0.55; }
}

.bucket-stack-stage {
  position: relative;
  z-index: 3;
  width: 100%;
  height: 100%;
}

.bucket-anim-wrap {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(0.18) rotate(14deg);
  pointer-events: none;
  will-change: transform, opacity;
}

.bucket-anim-wrap.is-active {
  z-index: 4;
  pointer-events: auto;
  animation:
    bucketPopIn 0.54s cubic-bezier(0.22, 1.42, 0.36, 1) 0.14s both,
    bucketFloat 4s ease-in-out 0.68s infinite;
}

.bucket-anim-wrap.is-active.is-first-render {
  opacity: 1;
  transform: scale(1) translateY(0px);
  animation: bucketFloat 4s ease-in-out infinite;
}

.bucket-anim-wrap.is-leaving {
  z-index: 3;
  animation: bucketShrinkOut 0.24s cubic-bezier(0.55, 0.055, 0.675, 0.19) forwards;
}

@keyframes bucketPopIn {
  0% {
    opacity: 0;
    transform: scale(0.18) rotate(14deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

@keyframes bucketShrinkOut {
  0% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
  100% {
    opacity: 0;
    transform: scale(0.22) rotate(-18deg);
  }
}

@keyframes bucketFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.hero-bucket-img {
  width: 410px;
  max-width: 92%;
  max-height: 410px;
  object-fit: contain;
  transform: rotate(-8deg) scale(1);
  filter: drop-shadow(0 24px 32px rgba(15, 23, 42, 0.22));
  transition: transform 0.48s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.4s ease;
  will-change: transform;
}

/* Hover Elastic Enlarge & Straighten */
.bucket-stage-link:hover .bucket-anim-wrap.is-active .hero-bucket-img {
  transform: rotate(2deg) scale(1.16) translateY(-12px);
  filter: drop-shadow(0 36px 46px rgba(15, 23, 42, 0.3));
}

.bucket-stage-link:hover .bucket-halo {
  transform: scale(1.3);
  opacity: 0.4;
}

.bucket-stage-link:hover .bucket-ground-shadow {
  transform: scale(0.78);
  opacity: 0.5;
}

.bucket-hover-hint {
  position: absolute;
  bottom: 8px;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.88);
  color: #FFFFFF;
  font-size: 12px;
  font-weight: 700;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.25s ease, transform 0.25s ease;
  pointer-events: none;
}

.bucket-stage-link:hover .bucket-hover-hint {
  opacity: 1;
  transform: translateY(0);
}

/* Text Smooth Fade-Slide Transition */
.showcase-text-enter-active,
.showcase-text-leave-active {
  transition: opacity 0.26s ease, transform 0.28s ease;
}
.showcase-text-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.showcase-text-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Autoplay Bottom Progress Line */
.showcase-progress-track {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 4px;
  background: #F1F5F9;
  z-index: 4;
}

.showcase-progress-fill {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, #E3000F 0%, #F59E0B 100%);
  animation: showcaseProgress 4.6s linear forwards;
}

.showcase-progress-fill.is-paused {
  animation-play-state: paused;
}

@keyframes showcaseProgress {
  from { width: 0%; }
  to { width: 100%; }
}

/* Circular Loop Mini-Bucket Selector Strip */
.showcase-carousel-strip {
  display: flex;
  align-items: stretch;
  justify-content: center;
  gap: 12px;
  overflow-x: auto;
  padding: 6px 4px;
  scrollbar-width: thin;
}

.carousel-thumb-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px 8px 8px;
  border-radius: 999px;
  border: 1.5px solid #E2E8F0;
  background: #FFFFFF;
  cursor: pointer;
  transition: all 0.25s ease;
  flex-shrink: 0;
  max-width: 230px;
}

.carousel-thumb-item:hover {
  border-color: #CBD5E1;
  transform: translateY(-2px);
}

.carousel-thumb-item.active {
  border-color: #E3000F;
  background: #FFF5F5;
  box-shadow: 0 8px 20px -6px rgba(227, 0, 15, 0.25);
  transform: translateY(-2px);
}

.thumb-bucket-ring {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #F8FAFC;
  border: 2px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  padding: 4px;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.25s ease;
}

.carousel-thumb-item.active .thumb-bucket-ring {
  border-color: var(--thumb-accent, #E3000F);
  transform: scale(1.1);
}

.thumb-bucket-ring img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.thumb-title {
  font-size: 12px;
  font-weight: 700;
  color: #334155;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.carousel-thumb-item.active .thumb-title {
  color: #C4000D;
}

.empty-products-box {
  text-align: center;
  padding: 40px 20px;
  color: #64748B;
  background: #F8FAFC;
  border-radius: 12px;
}

/* About Section */
.about-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.about-image {
  height: 100%;
  min-height: 380px;
  position: relative;
}
.about-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.about-image::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 120px;
  height: 100%;
  background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%);
}
.about-content {
  padding: 60px 10%;
  background-color: var(--white, #FFFFFF);
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.about-desc {
  font-size: 16px;
  color: var(--text-light, #64748B);
  margin-bottom: 40px;
  line-height: 1.6;
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
.stat-item {
  text-align: center;
}
.stat-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 10px;
}
.stat-number {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 5px;
  color: #0F172A;
}
.stat-label {
  font-size: 13px;
  color: var(--text-dark, #334155);
  font-weight: 600;
  line-height: 1.3;
}

/* Network */
.network-section {
  padding: 80px 0;
  background-color: var(--bg-light, #F8FAFC);
  overflow: hidden;
}
.network-content {
  display: grid;
  grid-template-columns: 1fr 1.5fr 1fr;
  gap: 40px;
  align-items: center;
}
.network-desc {
  font-size: 16px;
  color: var(--text-light, #64748B);
  margin-bottom: 30px;
  line-height: 1.6;
}
/* Map styles */
.map-container {
  position: relative;
  width: 100%;
  height: 380px;
  display: flex;
  justify-content: center;
  transform: scale(1.2);
  margin: 30px 0;
}
.sl-map {
  height: 100%;
  opacity: 0.9;
  filter: grayscale(80%) contrast(1.2);
}
.map-pin {
  position: absolute;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid white;
  box-shadow: 0 3px 6px rgba(0,0,0,0.3);
  cursor: pointer;
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(227, 0, 15, 0.4); }
  70% { box-shadow: 0 0 0 10px rgba(227, 0, 15, 0); }
  100% { box-shadow: 0 0 0 0 rgba(227, 0, 15, 0); }
}
.pin-colombo { top: 72%; left: 35%; background-color: #E3000F; }
.pin-kandy { top: 65%; left: 52%; background-color: #F59E0B; }
.pin-galle { top: 88%; left: 45%; background-color: #10B981; }
.pin-kurunegala { top: 58%; left: 38%; background-color: #84CC16; }
.pin-batticaloa { top: 55%; left: 68%; background-color: #3B82F6; }
.pin-anuradhapura { top: 40%; left: 48%; background-color: #E3000F; }
.pin-badulla { top: 73%; left: 63%; background-color: #10B981; }
.pin-ratnapura { top: 78%; left: 46%; background-color: #F59E0B; }

.network-features h4 {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #0F172A;
}
.check-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.check-list li {
  position: relative;
  padding-left: 28px;
  margin-bottom: 15px;
  font-size: 15px;
  color: var(--text-dark, #334155);
}
.check-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  top: 0;
  color: #10B981;
  font-weight: 800;
  font-size: 16px;
}

/* News & Events Section */
.news-section {
  padding: 90px 0;
  background-color: #FFFFFF;
  border-top: 1px solid #F1F5F9;
  border-bottom: 1px solid #F1F5F9;
}
.news-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 48px;
  gap: 24px;
}
.news-header-text {
  max-width: 650px;
}
.news-subtitle-desc {
  font-size: 16px;
  color: #64748B;
  line-height: 1.6;
  margin: 10px 0 0;
}
.news-header-cta {
  flex-shrink: 0;
}
.btn-view-all-news {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  border-radius: 30px;
  font-size: 14.5px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.btn-view-all-news .btn-arrow-icon {
  width: 16px;
  height: 16px;
  transition: transform 0.25s ease;
}
.btn-view-all-news:hover .btn-arrow-icon {
  transform: translateX(4px);
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 30px;
}
.news-card {
  background: white;
  border: 1px solid #E2E8F0;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.news-card:hover {
  transform: translateY(-8px);
  border-color: #CBD5E1;
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
}
.news-card-link {
  display: flex;
  flex-direction: column;
  height: 100%;
  text-decoration: none;
  color: inherit;
}
.news-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: #F1F5F9;
}
.news-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  display: block;
}
.news-card:hover .news-img-wrap img {
  transform: scale(1.08);
}
.news-tag-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(8px);
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  padding: 5px 12px;
  border-radius: 20px;
  z-index: 2;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
}
.news-card-content {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
.news-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 600;
  color: #64748B;
  margin-bottom: 12px;
}
.news-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.news-meta-item svg {
  color: #E3000F;
}
.news-meta-dot {
  color: #CBD5E1;
}
.news-card-title {
  font-size: 18px;
  font-weight: 700;
  color: #0F172A;
  line-height: 1.4;
  margin: 0 0 12px 0;
  height: 50px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.25s ease;
}
.news-card:hover .news-card-title {
  color: #E3000F;
}
.news-card-excerpt {
  font-size: 14px;
  color: #475569;
  line-height: 1.6;
  margin: 0 0 20px 0;
  height: 68px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.news-card-footer {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid #F1F5F9;
}
.news-read-more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #E3000F;
  font-size: 13.5px;
  font-weight: 700;
  transition: all 0.25s ease;
}
.news-read-more .btn-arrow-icon {
  width: 15px;
  height: 15px;
  transition: transform 0.25s ease;
}
.news-card:hover .news-read-more {
  color: #B91C1C;
  gap: 9px;
}
.news-card:hover .news-read-more .btn-arrow-icon {
  transform: translateX(4px);
}
.news-mobile-cta {
  display: none;
  margin-top: 32px;
}

/* Why Us */
.why-us {
  padding: 80px 0;
  background-color: var(--white, #FFFFFF);
}
.reasons-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
}
.reason-card {
  display: flex;
  gap: 15px;
  padding: 24px 20px;
  border-radius: 14px;
  background: var(--bg-light, #F8FAFC);
  border: 1px solid rgba(0, 0, 0, 0.03);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.reason-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px -3px rgba(0, 0, 0, 0.05);
}
.reason-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.reason-text h4 {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 6px;
  color: #0F172A;
}
.reason-text p {
  font-size: 13px;
  color: var(--text-light, #64748B);
  line-height: 1.5;
  margin: 0;
}

/* Responsive */
@media (max-width: 1440px) {
  .products-container {
    padding: 0 32px;
  }
  .best-selling-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (max-width: 1200px) {
  .hero-title { font-size: 46px; }
  .products-container { padding: 0 24px; }
  .best-selling-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
  .categories-grid { grid-template-columns: repeat(2, 1fr); gap: 24px; }
}

@media (max-width: 992px) {
  .hero { 
    padding-top: 140px; 
    padding-bottom: 70px; 
    min-height: auto;
    overflow: hidden;
  }
  .hero-custom-right-img {
    width: 100%;
    mask-image: none;
    -webkit-mask-image: none;
    opacity: 0.45;
  }
  .hero-custom-left-scrim {
    width: 100%;
    background: rgba(3, 26, 54, 0.7);
  }
  .hero-content { 
    grid-template-columns: 1fr; 
    text-align: center; 
    width: 100%;
    transform: none;
    margin: 0 auto;
  }
  .hero-text {
    background: rgba(15, 23, 42, 0.65);
    padding: 32px 28px;
    border-radius: 16px;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
    margin: 0 auto;
    max-width: 600px;
    width: 100%;
    position: relative;
    z-index: 10;
  }
  .hero-title {
    font-size: 40px;
    margin-bottom: 16px;
  }
  .hero-desc { 
    margin: 16px auto 30px; 
    max-width: 100%;
    font-size: 15px;
  }
  .hero-actions { 
    justify-content: center; 
    gap: 14px;
  }
  .hero-slider-nav {
    position: absolute;
    bottom: 22px;
    left: 0;
    width: 100%;
    display: flex;
    justify-content: center;
    gap: 10px;
    z-index: 5;
  }
  
  /* Features */
  .features-section { 
    padding: 24px 0 50px 0; 
  }
  .features-grid { 
    grid-template-columns: repeat(2, 1fr); 
    margin-top: -36px; 
    gap: 16px;
    padding: 22px;
  }
  
  /* Categories */
  .categories-section {
    padding: 60px 0;
  }
  .categories-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  /* Best Selling Products Showcase */
  .products-section {
    padding: 60px 0;
  }
  .products-container { padding: 0 20px; }
  .showcase-full-card { padding: 32px 28px; }
  .showcase-grid { grid-template-columns: 1fr; gap: 28px; }
  .showcase-bucket-col { order: -1; }
  .showcase-info-col { min-height: auto; }
  .bucket-stage-link { height: 340px; }
  .hero-bucket-img { width: 310px; max-height: 315px; }
  
  /* About Section */
  .about-section { 
    grid-template-columns: 1fr; 
  }
  .about-image { 
    height: 320px; 
    min-height: auto; 
    position: relative;
    overflow: hidden;
  }
  .about-image::after {
    display: none;
  }
  .about-content { 
    padding: 48px 6%; 
  }
  .stats-grid { 
    grid-template-columns: repeat(2, 1fr); 
    gap: 20px; 
  }
  
  /* Network */
  .network-section {
    padding: 60px 0;
  }
  .network-content { 
    grid-template-columns: 1fr; 
    text-align: center;
    gap: 32px;
  }
  .network-text {
    max-width: 500px;
    margin: 0 auto;
  }
  .network-text .btn {
    margin: 0 auto;
  }
  .map-container { 
    transform: none; 
    width: 280px;
    height: 380px;
    margin: 10px auto;
  }
  .sl-map { 
    width: 100%; 
    height: 100%; 
    object-fit: contain; 
  }
  .network-features {
    background: white;
    padding: 24px 28px;
    border-radius: 14px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
    max-width: 420px;
    margin: 0 auto;
    width: 100%;
  }
  .network-features h4 {
    text-align: center;
    margin-bottom: 16px;
  }
  
  /* News & Events */
  .news-section {
    padding: 60px 0;
  }
  .news-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
  .news-header {
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: 32px;
    gap: 16px;
  }
  .news-header-cta {
    display: none;
  }
  .news-mobile-cta {
    display: block;
  }
  
  /* Why Us */
  .why-us {
    padding: 60px 0;
  }
  .reasons-grid { 
    grid-template-columns: repeat(2, 1fr); 
    gap: 16px;
  }
}

@media (max-width: 768px) {
  .section-title { 
    font-size: 28px; 
    margin-bottom: 24px;
  }
  .hero-title { 
    font-size: 34px; 
  }
  .categories-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 24px;
  }
  .categories-header .section-title {
    margin-bottom: 0;
  }
  .categories-header .btn {
    width: auto;
  }
  .categories-grid { 
    grid-template-columns: repeat(2, 1fr); 
    gap: 14px; 
  }
  /* Best Selling Products Showcase */
  .products-section {
    padding: 38px 0;
  }
  .products-container { 
    padding: 0 14px; 
  }
  .section-header { 
    flex-direction: row; 
    justify-content: space-between; 
    align-items: flex-end; 
    gap: 8px; 
    margin-bottom: 18px;
  }
  .section-header .section-title {
    margin-bottom: 0;
  }
  .view-all-link {
    font-size: 12.5px;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .showcase-full-card {
    padding: 22px 16px 24px;
    border-radius: 20px;
  }
  .showcase-grid {
    gap: 18px;
  }
  .bucket-stage-link {
    height: 280px;
  }
  .bucket-halo {
    width: 230px;
    height: 230px;
  }
  .hero-bucket-img {
    width: 255px;
    max-height: 260px;
  }
  .showcase-product-title {
    font-size: 20px;
  }
  .showcase-product-desc {
    font-size: 13.5px;
    line-height: 1.5;
  }
  .showcase-features-list li {
    font-size: 12.5px;
  }
  .showcase-explore-btn {
    padding: 11px 18px;
    font-size: 13.5px;
    flex: 1;
    justify-content: center;
  }
  .showcase-arrow-btn {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }
  .showcase-carousel-strip {
    justify-content: flex-start;
    gap: 8px;
  }
  .carousel-thumb-item {
    padding: 6px 12px 6px 6px;
    max-width: 185px;
  }
  .thumb-bucket-ring {
    width: 32px;
    height: 32px;
  }
  .about-image { 
    height: 260px; 
  }
  .about-content { 
    padding: 36px 4%; 
  }
}

@media (max-width: 576px) {
  .container {
    padding: 0 16px;
  }
  .section-title { 
    font-size: 22px; 
    line-height: 1.25; 
    margin-bottom: 14px;
  }
  .section-subtitle {
    font-size: 12px;
    letter-spacing: 0.8px;
    margin-bottom: 6px;
  }
  
  /* Hero */
  .hero { 
    padding-top: 105px; 
    padding-bottom: 50px; 
  }
  .hero-text {
    padding: 22px 16px;
    border-radius: 14px;
    max-width: 100%;
  }
  .hero-title { 
    font-size: clamp(24px, 7vw, 30px); 
    line-height: 1.15;
    margin-bottom: 12px;
  }
  .hero-desc {
    font-size: 13.5px;
    line-height: 1.5;
    margin: 0 auto 20px;
  }
  .hero-actions { 
    flex-direction: column; 
    width: 100%; 
    gap: 10px; 
  }
  .hero-actions .btn { 
    width: 100%; 
    justify-content: center; 
    padding: 12px 20px;
    font-size: 14px;
  }
  .hero-slider-nav {
    bottom: 14px;
    gap: 8px;
  }
  .slider-dot {
    width: 9px;
    height: 9px;
  }
  
  /* Features */
  .features-section {
    padding: 14px 0 32px 0;
  }
  .features-grid { 
    grid-template-columns: 1fr; 
    margin-top: -24px; 
    padding: 14px; 
    border-radius: 12px;
    gap: 10px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  }
  .feature-card {
    padding: 12px 14px;
    gap: 12px;
    border-radius: 10px;
  }
  .feature-icon {
    width: 42px;
    height: 42px;
    border-radius: 10px;
  }
  .feature-icon svg {
    width: 20px;
    height: 20px;
  }
  .feature-text h4 {
    font-size: 14px;
    margin-bottom: 2px;
  }
  .feature-text p {
    font-size: 12px;
    line-height: 1.35;
  }
  
  /* Categories */
  .categories-section {
    padding: 38px 0;
  }
  .categories-header {
    margin-bottom: 18px;
  }
  .categories-header .btn {
    width: 100%;
    justify-content: center;
    padding: 10px 18px;
    font-size: 13px;
  }
  .categories-grid { 
    grid-template-columns: repeat(2, 1fr); 
    gap: 10px;
  }
  .category-card {
    border-radius: 12px;
  }
  .card-img {
    aspect-ratio: 16 / 10;
  }
  .card-content {
    padding: 10px 8px;
  }
  .card-title-wrap {
    gap: 8px;
  }
  .card-icon {
    width: 30px;
    height: 30px;
    border-radius: 8px;
  }
  .card-icon svg {
    width: 16px;
    height: 16px;
  }
  .card-content h3 {
    font-size: 13px;
    font-weight: 700;
  }
  
  /* Products */
  .products-container { 
    padding: 0 12px; 
  }
  .showcase-full-card {
    padding: 18px 14px 20px;
  }
  .bucket-stage-link {
    height: 250px;
  }
  .hero-bucket-img {
    width: 230px;
    max-height: 235px;
  }
  
  /* About */
  .about-image { 
    height: 220px; 
  }
  .about-content { 
    padding: 26px 14px; 
  }
  .about-desc {
    font-size: 13.5px;
    line-height: 1.55;
    margin-bottom: 20px;
  }
  .stats-grid { 
    grid-template-columns: repeat(2, 1fr); 
    gap: 10px;
    padding: 16px 10px;
    background: #F8FAFC;
    border-radius: 14px;
  }
  .stat-icon svg {
    width: 22px;
    height: 22px;
  }
  .stat-number {
    font-size: 24px;
    margin-bottom: 2px;
  }
  .stat-label {
    font-size: 11.5px;
  }
  
  /* Network */
  .network-section {
    padding: 38px 0;
  }
  .network-content {
    gap: 24px;
  }
  .network-desc {
    font-size: 13.5px;
    margin-bottom: 16px;
  }
  .network-text .btn {
    width: 100%;
    max-width: 100%;
    justify-content: center;
  }
  .map-container {
    width: 240px;
    height: 330px;
    margin: 10px auto;
  }
  .map-pin {
    width: 12px;
    height: 12px;
    border-width: 1.5px;
  }
  .network-features {
    padding: 18px 16px;
    border-radius: 12px;
  }
  .network-features h4 {
    font-size: 15px;
    margin-bottom: 12px;
  }
  .check-list li {
    font-size: 13px;
    margin-bottom: 8px;
    padding-left: 24px;
  }
  
  
  /* News & Events Mobile */
  .news-section {
    padding: 44px 0;
  }
  .news-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .news-card {
    border-radius: 16px;
  }
  .news-card-content {
    padding: 18px 16px;
  }
  .news-card-title {
    font-size: 16.5px;
    height: auto;
    -webkit-line-clamp: 2;
    margin-bottom: 8px;
  }
  .news-card-excerpt {
    font-size: 13.5px;
    height: auto;
    -webkit-line-clamp: 2;
    margin-bottom: 14px;
  }
  .news-card-footer {
    padding-top: 12px;
  }
  .news-mobile-cta {
    display: block;
    margin-top: 20px;
  }
  .news-mobile-cta .btn {
    width: 100%;
    justify-content: center;
    padding: 11px 18px;
    font-size: 14px;
  }
  
  /* Why Us */
  .why-us {
    padding: 38px 0;
  }
  .reasons-grid { 
    grid-template-columns: 1fr; 
    gap: 10px;
  }
  .reason-card {
    padding: 14px 12px;
    gap: 12px;
    border-radius: 12px;
  }
  .reason-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
  }
  .reason-icon svg {
    width: 18px;
    height: 18px;
  }
  .reason-text h4 {
    font-size: 14px;
    margin-bottom: 2px;
  }
  .reason-text p {
    font-size: 12.5px;
    line-height: 1.4;
  }
}

@media (max-width: 380px) {
  .hero-title { 
    font-size: 23px; 
  }
  .categories-grid {
    grid-template-columns: 1fr;
  }
  .map-container {
    width: 210px;
    height: 290px;
  }
  .best-selling-grid {
    gap: 6px;
  }
  .best-selling-card {
    padding: 8px 6px;
  }
  .product-name {
    font-size: 11px;
  }
}
</style>
