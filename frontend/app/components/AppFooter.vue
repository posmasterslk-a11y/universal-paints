<template>
  <footer class="footer">
    <div class="container footer-top">
      <div class="footer-brand">
        <!-- Assuming there's a white logo for dark background, otherwise using default -->
        <img src="/images/logo/logo-white.webp" alt="Universal Paints" class="footer-logo" />
        <p>Universal Paints is a leading manufacturer and distributor of premium quality paints and coatings that bring color, protection and beauty to life.</p>
        <div class="social-icons">
          <a href="https://www.facebook.com/UniversalPaintsLanka/" class="social-icon" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </a>
          <a href="https://www.instagram.com/universalpaintsindustries/" class="social-icon" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="https://www.tiktok.com/@universalpaintsindustry" class="social-icon" aria-label="TikTok" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5v3a8 8 0 0 1-5-1.5z"></path></svg>
          </a>
        </div>
      </div>
      <div class="footer-links">
        <div class="link-group">
          <h4>Quick Links</h4>
          <ul>
            <li><NuxtLink to="/">Home</NuxtLink></li>
            <li><NuxtLink to="/shop">Products</NuxtLink></li>
            <li><NuxtLink to="/colors">Colors Studio</NuxtLink></li>
            <li><NuxtLink to="/sales-representatives">Our Network</NuxtLink></li>
            <li><NuxtLink to="/about">About Us</NuxtLink></li>
            <li><NuxtLink to="/blog">Blog</NuxtLink></li>
            <li><NuxtLink to="/contact">Contact Us</NuxtLink></li>
          </ul>
        </div>
        <div class="link-group">
          <h4>Our Products</h4>
          <ul>
            <li v-for="cat in footerCategories" :key="cat.id">
              <NuxtLink :to="`/shop?category=${encodeURIComponent(cat.name)}`">{{ cat.name }}</NuxtLink>
            </li>
          </ul>
        </div>
        <div class="link-group">
          <h4>Resources</h4>
          <ul>
            <li><NuxtLink to="/resources/catalogue">Product Catalogue</NuxtLink></li>
            <li><NuxtLink to="/resources/data-sheets">Technical Data Sheets</NuxtLink></li>
            <li><NuxtLink to="/resources/safety-data">Material Safety Data</NuxtLink></li>
            <li><NuxtLink to="/resources/color-card">Colour Card</NuxtLink></li>
            <li><NuxtLink to="/support/faq">FAQs</NuxtLink></li>
          </ul>
        </div>
        <div class="link-group">
          <h4>Support</h4>
          <ul>
            <li><NuxtLink to="/support/faq">FAQs</NuxtLink></li>
            <li><NuxtLink to="/support/warranty">Warranty</NuxtLink></li>
            <li><NuxtLink to="/careers">Careers</NuxtLink></li>
            <li><NuxtLink to="/news">News & Updates</NuxtLink></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container bottom-content">
        <p>&copy; 2024 Universal Paints (Pvt) Ltd. All Rights Reserved.</p>
        <div class="bottom-links">
          <NuxtLink to="/privacy">Privacy Policy</NuxtLink>
          <span class="separator">|</span>
          <NuxtLink to="/terms">Terms & Conditions</NuxtLink>
          <span class="separator">|</span>
          <a href="https://www.facebook.com/profile.php?id=61590317867191" target="_blank" rel="noopener noreferrer" style="color: #F59E0B; font-weight: bold;">Dev By W E B R I X</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed, onMounted } from 'vue'

const config = useRuntimeConfig()
const cleanApiBase = computed(() => (config.public.apiBase || 'https://api.universalpaints.lk').replace(/\/api\/?$/, ''))

const { data: categoriesData } = await useFetch(() => `${cleanApiBase.value}/api/categories?active_only=true`, { key: 'footer-categories' })

onMounted(async () => {
  const list = Array.isArray(categoriesData.value) ? categoriesData.value : (categoriesData.value?.data || [])
  if (!list.length) {
    try {
      const res = await $fetch(`${cleanApiBase.value}/api/categories?active_only=true`)
      if (res && (Array.isArray(res) ? res.length : res.data?.length)) {
        categoriesData.value = res
      }
    } catch (e) {}
  }
})

const footerCategories = computed(() => {
  const list = Array.isArray(categoriesData.value) ? categoriesData.value : (categoriesData.value?.data || [])
  if (list && list.length > 0) {
    return list.slice(0, 6)
  }
  return []
})
</script>

<style scoped>
/* Footer Section */
.footer {
  position: relative;
  z-index: 10; /* Overlap the CTA section to create a perfect straight cut at the bottom of the image */
  background-color: #0A192F; /* Dark blue background from design */
  color: white;
  margin: 0;
  padding-top: 50px;
}
.footer-top {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 60px;
  padding-bottom: 50px;
}
.footer-brand .footer-logo {
  height: 50px;
  margin-bottom: 20px;
}
.footer-brand p {
  color: #A0AEC0; /* Light gray text */
  font-size: 14px;
  margin-bottom: 20px;
  line-height: 1.6;
}
.social-icons {
  display: flex;
  gap: 12px;
}
.social-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  transition: background-color 0.3s;
}
.social-icon:hover {
  background-color: var(--primary-red);
}
.footer-links {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
.link-group h4 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 20px;
  color: white;
}
.link-group ul {
  display: flex;
  flex-direction: column;
  gap: 12px;
  list-style: none;
  padding: 0;
  margin: 0;
}
.link-group a {
  color: #A0AEC0;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.3s;
}
.link-group a:hover {
  color: white;
}

.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  padding: 20px 0;
  font-size: 14px;
  color: #A0AEC0;
}
.bottom-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.bottom-links a {
  color: #A0AEC0;
  text-decoration: none;
  transition: color 0.3s;
}
.bottom-links a:hover {
  color: white;
}
.separator {
  margin: 0 10px;
}

@media (max-width: 992px) {
  .footer-top {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .footer-links {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }
}
@media (max-width: 576px) {
  .cta-buttons {
    flex-direction: column;
  }
  .footer-links {
    grid-template-columns: 1fr;
  }
  .bottom-content {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
  .bottom-links {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .bottom-links .separator {
    display: none;
  }
}
</style>
