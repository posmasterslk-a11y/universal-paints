<template>
  <div class="colors-studio-page">
    <!-- Toast Feedback -->
    <transition name="toast-pop">
      <div v-if="toastMessage" class="studio-toast" role="status" aria-live="polite">
        <span class="toast-icon">✓</span>
        <span>{{ toastMessage }}</span>
      </div>
    </transition>

    <!-- Sleek Light Architectural Studio Header -->
    <section class="studio-hero">
      <div class="studio-hero-glow"></div>
      <div class="studio-container studio-hero-inner">
        <div class="hero-left">
          <div class="hero-top-meta">
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <NuxtLink to="/">Home</NuxtLink>
              <span class="sep">/</span>
              <span class="current">Colours Studio</span>
            </nav>
            <span class="hero-kicker">
              <span class="kicker-spectrum">
                <i></i><i></i><i></i><i></i>
              </span>
              House Colour Visualizer
            </span>
          </div>
          <h1 class="hero-title">
            Design Your Home with <span class="text-accent">Universal Colours</span>
          </h1>
          <p class="hero-desc">
            Tap any wall or surface directly on the real house preview, explore Universal Paints colour codes, and compare daylight vs. evening light.
          </p>
        </div>

        <div class="hero-right">
          <div class="steps-inline-pills">
            <div class="step-pill">
              <span class="mini-num">1</span>
              <span>Select Wall</span>
            </div>
            <span class="step-arrow">&rarr;</span>
            <div class="step-pill">
              <span class="mini-num">2</span>
              <span>Pick Paint Code</span>
            </div>
            <span class="step-arrow">&rarr;</span>
            <div class="step-pill">
              <span class="mini-num">3</span>
              <span>Save / Quote</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Interactive Studio -->
    <section class="studio-workspace">
      <div class="container studio-container">
        <!-- Studio Toolbar (History + Mobile Pin Control) -->
        <div class="workspace-toolbar">
          <div class="scene-info">
            <span class="scene-badge">{{ currentSceneMeta.label }}</span>
            <span class="scene-tagline">{{ currentSceneMeta.tagline }}</span>
          </div>

          <div class="history-actions">
            <button
              type="button"
              class="tool-btn mobile-pin-btn"
              :class="{ active: isMobilePreviewPinned }"
              @click="isMobilePreviewPinned = !isMobilePreviewPinned"
              title="Keep house preview pinned at top while browsing colours on mobile"
            >
              <i class="fa-solid fa-thumbtack"></i>
              <span>{{ isMobilePreviewPinned ? 'Pinned View' : 'Pin Preview' }}</span>
            </button>
            <button
              type="button"
              class="tool-btn"
              :disabled="historyStack.length === 0"
              @click="undoLastChange"
            >
              <i class="fa-solid fa-rotate-left"></i>
              <span>Undo</span>
            </button>
            <button
              type="button"
              class="tool-btn"
              @click="resetSceneColors"
            >
              <i class="fa-solid fa-arrows-rotate"></i>
              <span>Reset</span>
            </button>
          </div>
        </div>

        <!-- Split Studio Grid -->
        <div class="studio-grid">
          <!-- LEFT / TOP: INTERACTIVE HOUSE CANVAS -->
          <div class="canvas-column" :class="{ 'mobile-pinned': isMobilePreviewPinned }">
            <HouseVisualizerCanvas
              :scene="currentScene"
              :applied-colors="currentAppliedColors"
              :default-colors="defaultSceneColors"
              :active-zone="activeZone"
              :lighting="lightingMode"
              :is-comparing="isComparing"
              @select-zone="selectZone"
              @change-scene="switchScene"
              @toggle-lighting="toggleLighting"
              @compare-start="isComparing = true"
              @compare-end="isComparing = false"
            />
          </div>

          <!-- RIGHT / BOTTOM: COLOUR STUDIO PANEL -->
          <div class="picker-column">
            <!-- Active Zone Selected Card -->
            <div class="active-zone-card">
              <div class="az-top">
                <div class="az-swatch-preview" :style="{ backgroundColor: activeAppliedColor.hex }">
                  <span
                    class="az-swatch-code-badge"
                    :style="{ color: isLightColor(activeAppliedColor.hex) ? '#0F172A' : '#FFFFFF' }"
                  >
                    {{ activeAppliedColor.code }}
                  </span>
                </div>
                <div class="az-details">
                  <div class="az-eyebrow">
                    NOW PAINTING: <strong>{{ activeZoneMeta.label }}</strong>
                  </div>
                  <h2 class="az-color-name">{{ activeAppliedColor.name }}</h2>
                  <div class="az-meta-row">
                    <button
                      type="button"
                      class="code-copy-pill"
                      @click="copyText(activeAppliedColor.code, `${activeAppliedColor.code} copied!`)"
                      title="Copy Universal Paint code"
                    >
                      <span class="mono">{{ activeAppliedColor.code }}</span>
                      <i class="fa-regular fa-copy"></i>
                    </button>
                    <span class="lrv-pill" :title="`Light Reflectance Value: ${activeColorLRV}%`">
                      LRV {{ activeColorLRV }}% &bull; {{ lrvLabel(activeColorLRV) }}
                    </span>
                  </div>
                  <div class="az-product-tip">
                    Recommended: <strong>{{ activeAppliedColor.recommendedProduct }}</strong>
                  </div>
                </div>
              </div>
            </div>

            <!-- Studio Picker Mode Tabs -->
            <div class="picker-panel">
              <div class="panel-tabs">
                <button
                  type="button"
                  class="panel-tab"
                  :class="{ active: pickerMode === 'fan-deck' }"
                  @click="pickerMode = 'fan-deck'"
                >
                  <i class="fa-solid fa-swatchbook"></i>
                  <span>Fan Deck ({{ UNIVERSAL_PAINT_COLORS.length }})</span>
                </button>
                <button
                  type="button"
                  class="panel-tab"
                  :class="{ active: pickerMode === 'combos' }"
                  @click="pickerMode = 'combos'"
                >
                  <i class="fa-solid fa-wand-magic-sparkles"></i>
                  <span>Presets ({{ PRESET_COMBOS.length }})</span>
                </button>
                <button
                  type="button"
                  class="panel-tab"
                  :class="{ active: pickerMode === 'custom' }"
                  @click="pickerMode = 'custom'"
                >
                  <i class="fa-solid fa-eye-dropper"></i>
                  <span>Custom Hex</span>
                </button>
              </div>

              <!-- MODE 1: FAN DECK SWATCHES -->
              <div v-if="pickerMode === 'fan-deck'" class="fan-deck-body">
                <!-- Search Input -->
                <div class="swatch-search-box">
                  <i class="fa-solid fa-magnifying-glass search-ico"></i>
                  <input
                    v-model="searchQuery"
                    type="text"
                    placeholder="Search colour name or code (e.g. UP-301, Ivory, Terracotta)..."
                    class="swatch-search-input"
                  />
                  <button
                    v-if="searchQuery"
                    type="button"
                    class="search-clear-btn"
                    @click="searchQuery = ''"
                    aria-label="Clear search"
                  >
                    &times;
                  </button>
                </div>

                <!-- Color Family Filter Strip -->
                <div class="family-chips-row">
                  <button
                    v-for="fam in COLOR_FAMILIES"
                    :key="fam.id"
                    type="button"
                    class="family-chip"
                    :class="{ active: selectedFamily === fam.id }"
                    @click="selectedFamily = fam.id"
                  >
                    <span class="fam-dot" :style="{ background: fam.dot }"></span>
                    <span>{{ fam.label }}</span>
                  </button>
                </div>

                <!-- Results Count -->
                <div class="swatch-results-meta">
                  <span>Showing {{ filteredColors.length }} {{ filteredColors.length === 1 ? 'shade' : 'shades' }}</span>
                  <span v-if="selectedFamily !== 'all'" class="clear-fam-link" @click="selectedFamily = 'all'">Show all families</span>
                </div>

                <!-- Swatches Grid -->
                <div v-if="filteredColors.length > 0" class="swatches-grid">
                  <button
                    v-for="color in filteredColors"
                    :key="color.code"
                    type="button"
                    class="swatch-tile"
                    :class="{
                      selected: activeAppliedColor.code === color.code,
                      'used-elsewhere': usedElsewhereLabel(color.code)
                    }"
                    @click="applyColorToActiveZone(color)"
                  >
                    <div class="swatch-color-face" :style="{ backgroundColor: color.hex }">
                      <span
                        v-if="activeAppliedColor.code === color.code"
                        class="swatch-check"
                        :style="{ color: isLightColor(color.hex) ? '#0F172A' : '#FFFFFF' }"
                      >
                        <i class="fa-solid fa-check"></i>
                      </span>
                      <span
                        v-else-if="usedElsewhereLabel(color.code)"
                        class="used-badge"
                      >
                        Used
                      </span>
                    </div>
                    <div class="swatch-label-footer">
                      <span class="swatch-code">{{ color.code }}</span>
                      <span class="swatch-name" :title="color.name">{{ color.name }}</span>
                    </div>
                  </button>
                </div>
                <div v-else class="empty-swatches">
                  <p>No Universal Paints shade matched "{{ searchQuery }}".</p>
                  <button type="button" class="btn-outline-sm" @click="resetFilters">Reset Search</button>
                </div>
              </div>

              <!-- MODE 2: CURATED DESIGNER COMBOS -->
              <div v-else-if="pickerMode === 'combos'" class="combos-body">
                <p class="combos-intro">
                  One-click architectural colour combinations designed by Sri Lankan colour specialists to harmonize walls, accents, trims, and timber.
                </p>
                <div class="combos-list">
                  <div
                    v-for="combo in PRESET_COMBOS"
                    :key="combo.id"
                    class="combo-card"
                    @click="applyCombo(combo)"
                  >
                    <div class="combo-stripes">
                      <div
                        v-for="zId in orderedZoneIds"
                        :key="zId"
                        class="combo-stripe"
                        :style="{ backgroundColor: findColorByCode(combo.colors[zId] || 'UP-101').hex }"
                        :title="`${findColorByCode(combo.colors[zId] || 'UP-101').name} (${combo.colors[zId] || 'UP-101'})`"
                      ></div>
                    </div>
                    <div class="combo-info">
                      <div class="combo-title-row">
                        <h4>{{ combo.name }}</h4>
                        <span class="combo-apply-pill">Apply Combo &rarr;</span>
                      </div>
                      <p>{{ combo.subtitle }}</p>
                      <div class="combo-codes-mini">
                        <span v-for="zId in orderedZoneIds" :key="zId" class="mini-code-tag">
                          {{ combo.colors[zId] }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- MODE 3: CUSTOM HEX PICKER & CLOSEST MATCH -->
              <div v-else class="custom-hex-body">
                <p class="custom-intro">
                  Have a specific architect colour or inspiration HEX code? Pick or paste it below to preview it on <strong>{{ activeZoneMeta.label }}</strong> and find its closest Universal Paints shade.
                </p>

                <div class="custom-input-card">
                  <input
                    v-model="customHexInput"
                    type="color"
                    class="native-color-picker"
                    aria-label="Choose custom colour"
                  />
                  <div class="hex-field-wrap">
                    <label for="hex-text-input">HEX Colour Code</label>
                    <input
                      id="hex-text-input"
                      v-model="customHexText"
                      type="text"
                      maxlength="7"
                      placeholder="#B86B4B"
                      class="hex-text-input"
                    />
                  </div>
                  <button
                    type="button"
                    class="btn-apply-raw"
                    @click="applyCustomRawHex"
                  >
                    Preview on {{ activeZoneMeta.shortLabel }}
                  </button>
                </div>

                <!-- Closest Universal Match Card -->
                <div class="closest-match-box">
                  <div class="cm-header">CLOSEST UNIVERSAL PAINTS MATCH</div>
                  <div class="cm-content">
                    <div class="cm-swatch" :style="{ backgroundColor: closestUniversalMatch.hex }"></div>
                    <div class="cm-info">
                      <span class="cm-code">{{ closestUniversalMatch.code }}</span>
                      <strong class="cm-name">{{ closestUniversalMatch.name }}</strong>
                      <span class="cm-prod">{{ closestUniversalMatch.recommendedProduct }}</span>
                    </div>
                    <button
                      type="button"
                      class="btn-use-match"
                      @click="applyColorToActiveZone(closestUniversalMatch)"
                    >
                      Apply Match
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- SELECTED PALETTE SUMMARY & ACTIONS CARD -->
        <div class="summary-section">
          <div class="summary-header">
            <div>
              <span class="summary-eyebrow">YOUR SPECIFICATION SHEET</span>
              <h3>Selected House Paint Schedule</h3>
            </div>
            <div class="summary-cta-group">
              <button type="button" class="btn-action btn-download" @click="downloadPaletteCard">
                <i class="fa-solid fa-download"></i>
                <span>Save Colour Card (PNG)</span>
              </button>
              <button type="button" class="btn-action btn-copy-all" @click="copyFullSpecification">
                <i class="fa-regular fa-clipboard"></i>
                <span>Copy Codes</span>
              </button>
              <a :href="whatsappShareUrl" target="_blank" rel="noopener noreferrer" class="btn-action btn-whatsapp">
                <i class="fa-brands fa-whatsapp"></i>
                <span>WhatsApp</span>
              </a>
              <button type="button" class="btn-action btn-quote-colors" @click="openQuoteWithColors">
                <i class="fa-solid fa-file-invoice"></i>
                <span>Request Quote</span>
              </button>
            </div>
          </div>

          <div class="schedule-grid">
            <div
              v-for="z in currentSceneMeta.zones"
              :key="z.id"
              class="schedule-card"
              :class="{ 'is-active': activeZone === z.id }"
              @click="selectZone(z.id)"
            >
              <div class="sc-color-bar" :style="{ backgroundColor: currentAppliedColors[z.id].hex }">
                <span
                  class="sc-hex"
                  :style="{ color: isLightColor(currentAppliedColors[z.id].hex) ? '#1E293B' : '#FFFFFF' }"
                >
                  {{ currentAppliedColors[z.id].hex.toUpperCase() }}
                </span>
                <button
                  type="button"
                  class="sc-copy-btn"
                  @click.stop="copyText(currentAppliedColors[z.id].code, `${currentAppliedColors[z.id].code} copied!`)"
                  title="Copy Paint Code"
                >
                  <i class="fa-regular fa-copy"></i>
                </button>
              </div>
              <div class="sc-body">
                <div class="sc-zone">{{ z.label }}</div>
                <div class="sc-shade-name">{{ currentAppliedColors[z.id].name }}</div>
                <div class="sc-footer">
                  <span class="sc-code-pill">{{ currentAppliedColors[z.id].code }}</span>
                  <span class="sc-lrv">LRV {{ computeLRV(currentAppliedColors[z.id].hex) }}%</span>
                </div>
                <div class="sc-product">{{ currentAppliedColors[z.id].recommendedProduct }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- PRO DESIGN TIPS FOR SRI LANKAN HOMES -->
        <div class="tips-grid">
          <div class="tip-card">
            <div class="tip-icon bg-red-soft"><i class="fa-solid fa-sun"></i></div>
            <div>
              <h4>Beat Tropical Heat with High LRV</h4>
              <p>Shades above <strong>60% LRV</strong> reflect more Sri Lankan sunlight, keeping exterior walls cooler and helping air-conditioned rooms stay energy efficient.</p>
            </div>
          </div>
          <div class="tip-card">
            <div class="tip-icon bg-amber-soft"><i class="fa-solid fa-lightbulb"></i></div>
            <div>
              <h4>Test Daylight vs Evening Glow</h4>
              <p>Use the <strong>Evening toggle</strong> above to see how warm outdoor sconces and interior lighting shift warm creams and earth tones after sunset.</p>
            </div>
          </div>
          <div class="tip-card">
            <div class="tip-icon bg-blue-soft"><i class="fa-solid fa-shield-halved"></i></div>
            <div>
              <h4>Choose Exterior Weather Protection</h4>
              <p>For rain-exposed facades and boundary walls, specify <strong>Superlux Weather Proof</strong> or <strong>Appco Aqua Flex</strong> to prevent algae & moisture.</p>
            </div>
          </div>
        </div>

        <!-- Shop Redirect CTA Banner -->
        <div class="shop-cta-strip">
          <div class="shop-cta-text">
            <h3>Ready to buy your selected Universal Paints shades?</h3>
            <p>Explore exterior emulsions, waterproof coatings, wood varnishes, and metal primers across Sri Lanka.</p>
          </div>
          <div class="shop-cta-actions">
            <NuxtLink to="/shop" class="btn btn-primary">Explore Paint Products &rarr;</NuxtLink>
            <NuxtLink to="/sales-representatives" class="btn btn-outline">Find Nearest Dealer / Rep</NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import {
  COLOR_FAMILIES,
  UNIVERSAL_PAINT_COLORS,
  SCENE_META,
  PRESET_COMBOS,
  findColorByCode,
  computeLRV,
  isLightColor,
  findClosestPaintColor,
  type ColorFamilyId,
  type HouseSceneId,
  type HouseZoneId,
  type PaintColor,
  type PresetCombo
} from '~/utils/colorPalette'

const currentScene = ref<HouseSceneId>('modern-villa')
const activeZone = ref<HouseZoneId>('mainWall')
const lightingMode = ref<'day' | 'evening'>('day')
const isComparing = ref(false)
const isMobilePreviewPinned = ref(true)

const pickerMode = ref<'fan-deck' | 'combos' | 'custom'>('fan-deck')
const selectedFamily = ref<ColorFamilyId>('all')
const searchQuery = ref('')

// Build initial default palette map per scene
const buildSceneDefaults = (sceneId: HouseSceneId): Record<HouseZoneId, PaintColor> => {
  const zones = SCENE_META[sceneId].zones
  const map = {} as Record<HouseZoneId, PaintColor>
  for (const z of zones) {
    map[z.id] = findColorByCode(z.defaultCode)
  }
  return map
}

const scenePalettes = reactive<Record<HouseSceneId, Record<HouseZoneId, PaintColor>>>({
  'modern-villa': buildSceneDefaults('modern-villa'),
  'courtyard-home': buildSceneDefaults('courtyard-home'),
  'living-room': buildSceneDefaults('living-room')
})

interface HistoryEntry {
  scene: HouseSceneId
  zone: HouseZoneId
  previousColor: PaintColor
}
const historyStack = ref<HistoryEntry[]>([])

const currentSceneMeta = computed(() => SCENE_META[currentScene.value])
const defaultSceneColors = computed(() => buildSceneDefaults(currentScene.value))
const currentAppliedColors = computed(() => scenePalettes[currentScene.value])

const orderedZoneIds = computed<HouseZoneId[]>(() =>
  currentSceneMeta.value.zones.map((z) => z.id)
)

const activeZoneMeta = computed(() => {
  return (
    currentSceneMeta.value.zones.find((z) => z.id === activeZone.value) ||
    currentSceneMeta.value.zones[0]
  )
})

const activeAppliedColor = computed<PaintColor>(() => {
  return currentAppliedColors.value[activeZone.value] || UNIVERSAL_PAINT_COLORS[0]
})

const activeColorLRV = computed(() => computeLRV(activeAppliedColor.value.hex))

const lrvLabel = (lrv: number): string => {
  if (lrv >= 70) return 'High Heat Reflect'
  if (lrv >= 45) return 'Balanced Tone'
  if (lrv >= 20) return 'Rich Depth'
  return 'Deep Contrast'
}

// Toast feedback
const toastMessage = ref('')
let toastTimer: ReturnType<typeof setTimeout> | null = null
const showToast = (msg: string) => {
  toastMessage.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2600)
}

// Zone & Scene interactions
const selectZone = (zoneId: HouseZoneId) => {
  activeZone.value = zoneId
  // Auto-switch family suggestion only gently if clicking wood/metal
  if (zoneId === 'woodMetal' && selectedFamily.value === 'all' && pickerMode.value === 'fan-deck') {
    // Keep all so user still sees everything, just highlight the active zone
  }
}

const switchScene = (sceneId: HouseSceneId) => {
  currentScene.value = sceneId
  if (!SCENE_META[sceneId].zones.some((z) => z.id === activeZone.value)) {
    activeZone.value = 'mainWall'
  }
}

const toggleLighting = () => {
  lightingMode.value = lightingMode.value === 'day' ? 'evening' : 'day'
}

// Color application
const applyColorToActiveZone = (color: PaintColor) => {
  const prev = currentAppliedColors.value[activeZone.value]
  if (prev && prev.code === color.code && prev.hex === color.hex) return
  historyStack.value.push({
    scene: currentScene.value,
    zone: activeZone.value,
    previousColor: prev
  })
  scenePalettes[currentScene.value][activeZone.value] = color
}

const applyCombo = (combo: PresetCombo) => {
  const zones = currentSceneMeta.value.zones
  for (const z of zones) {
    const code = combo.colors[z.id]
    if (code) {
      historyStack.value.push({
        scene: currentScene.value,
        zone: z.id,
        previousColor: scenePalettes[currentScene.value][z.id]
      })
      scenePalettes[currentScene.value][z.id] = findColorByCode(code)
    }
  }
  showToast(`Applied "${combo.name}" palette to ${currentSceneMeta.value.label}`)
}

const undoLastChange = () => {
  const last = historyStack.value.pop()
  if (!last) return
  currentScene.value = last.scene
  activeZone.value = last.zone
  scenePalettes[last.scene][last.zone] = last.previousColor
  showToast(`Reverted ${SCENE_META[last.scene].zones.find((z) => z.id === last.zone)?.shortLabel || 'wall'}`)
}

const resetSceneColors = () => {
  scenePalettes[currentScene.value] = buildSceneDefaults(currentScene.value)
  showToast(`Reset ${currentSceneMeta.value.label} to default palette`)
}

// Filter Swatches
const filteredColors = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return UNIVERSAL_PAINT_COLORS.filter((c) => {
    const famOk = selectedFamily.value === 'all' || c.family === selectedFamily.value
    const queryOk =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.recommendedProduct.toLowerCase().includes(q)
    return famOk && queryOk
  })
})

const resetFilters = () => {
  searchQuery.value = ''
  selectedFamily.value = 'all'
}

const usedElsewhereLabel = (code: string): boolean => {
  return currentSceneMeta.value.zones.some(
    (z) => z.id !== activeZone.value && currentAppliedColors.value[z.id]?.code === code
  )
}

// Custom Hex Matcher
const customHexInput = ref('#B86B4B')
const customHexText = ref('#B86B4B')

watch(customHexInput, (val) => {
  if (val && val.toUpperCase() !== customHexText.value.toUpperCase()) {
    customHexText.value = val.toUpperCase()
  }
})

watch(customHexText, (val) => {
  const clean = val.trim()
  if (/^#[0-9A-Fa-f]{6}$/.test(clean)) {
    customHexInput.value = clean
  }
})

const closestUniversalMatch = computed(() => findClosestPaintColor(customHexInput.value))

const applyCustomRawHex = () => {
  const hex = /^#[0-9A-Fa-f]{6}$/.test(customHexText.value.trim())
    ? customHexText.value.trim().toUpperCase()
    : customHexInput.value.toUpperCase()

  const customColor: PaintColor = {
    code: 'CUSTOM',
    name: `Custom Shade (${hex})`,
    hex,
    family: 'whites',
    recommendedProduct: activeZoneMeta.value.productSuggestion
  }
  applyColorToActiveZone(customColor)
  showToast(`Previewing custom colour ${hex} on ${activeZoneMeta.value.shortLabel}`)
}

// Utilities: Copy, Share, Quote, PNG Export
const copyText = async (text: string, msg: string) => {
  try {
    await navigator.clipboard.writeText(text)
    showToast(msg)
  } catch {
    showToast(msg)
  }
}

const buildSpecificationSummary = () => {
  const lines = [
    `Universal Paints - House Colour Selection (${currentSceneMeta.value.label}):`,
    ...currentSceneMeta.value.zones.map((z) => {
      const col = currentAppliedColors.value[z.id]
      return `• ${z.label}: ${col.name} (${col.code} / ${col.hex.toUpperCase()}) — ${col.recommendedProduct}`
    })
  ]
  return lines.join('\n')
}

const copyFullSpecification = () => {
  copyText(buildSpecificationSummary(), 'Full house colour specification copied!')
}

const whatsappShareUrl = computed(() => {
  const text = encodeURIComponent(
    `Hello Universal Paints! I designed a house colour scheme using the Colour Visualizer and would like product recommendations & pricing:\n\n${buildSpecificationSummary()}`
  )
  return `https://wa.me/94112099055?text=${text}`
})

const quotePopupOpen = useState('quotePopup', () => false)
const quotePrefill = useState('quotePrefill', () => '')

const openQuoteWithColors = () => {
  quotePrefill.value = buildSpecificationSummary()
  quotePopupOpen.value = true
}

const downloadPaletteCard = () => {
  if (typeof document === 'undefined') return
  const canvas = document.createElement('canvas')
  const width = 1200
  const height = 680
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Clean Background
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, width, height)

  // Header Banner
  ctx.fillStyle = '#0A192F'
  ctx.fillRect(0, 0, width, 125)
  ctx.fillStyle = '#E3000F'
  ctx.fillRect(0, 120, width, 5)

  ctx.fillStyle = '#FFFFFF'
  ctx.font = 'bold 34px Inter, sans-serif'
  ctx.fillText('UNIVERSAL PAINTS SRI LANKA', 50, 58)
  ctx.fillStyle = '#CBD5E1'
  ctx.font = '20px Inter, sans-serif'
  ctx.fillText(`House Colour Specification Card  •  ${currentSceneMeta.value.label}`, 50, 94)

  // 5 Swatch Columns
  const zones = currentSceneMeta.value.zones
  const colW = (width - 100 - (zones.length - 1) * 20) / zones.length
  const startY = 165

  zones.forEach((z, i) => {
    const x = 50 + i * (colW + 20)
    const color = currentAppliedColors.value[z.id]
    const lrv = computeLRV(color.hex)

    // Swatch Card Frame
    ctx.fillStyle = '#F8FAFC'
    ctx.strokeStyle = '#E2E8F0'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(x, startY, colW, 415, 16)
    ctx.fill()
    ctx.stroke()

    // Color Block
    ctx.fillStyle = color.hex
    ctx.beginPath()
    ctx.roundRect(x + 12, startY + 12, colW - 24, 210, 10)
    ctx.fill()
    ctx.strokeStyle = 'rgba(15,23,42,0.12)'
    ctx.stroke()

    // Zone Title
    ctx.fillStyle = '#64748B'
    ctx.font = 'bold 13px Inter, sans-serif'
    ctx.fillText(z.shortLabel.toUpperCase(), x + 16, startY + 252)

    // Shade Name
    ctx.fillStyle = '#0F172A'
    ctx.font = 'bold 18px Inter, sans-serif'
    const words = color.name.split(' ')
    let line1 = ''
    let line2 = ''
    for (const w of words) {
      if ((line1 + w).length < 16) line1 += (line1 ? ' ' : '') + w
      else line2 += (line2 ? ' ' : '') + w
    }
    ctx.fillText(line1, x + 16, startY + 282)
    if (line2) ctx.fillText(line2, x + 16, startY + 306)

    // Code Pill
    ctx.fillStyle = '#E3000F'
    ctx.font = 'bold 20px monospace'
    ctx.fillText(color.code, x + 16, startY + 344)

    // Hex + LRV
    ctx.fillStyle = '#475569'
    ctx.font = '13px Inter, sans-serif'
    ctx.fillText(`${color.hex.toUpperCase()}  •  LRV ${lrv}%`, x + 16, startY + 372)
    ctx.fillStyle = '#64748B'
    ctx.font = '12px Inter, sans-serif'
    ctx.fillText(color.recommendedProduct.slice(0, 26), x + 16, startY + 396)
  })

  // Footer
  ctx.fillStyle = '#475569'
  ctx.font = '15px Inter, sans-serif'
  ctx.fillText('www.universalpaints.lk  |  Tel: 038 229 9866  |  No. 129/1, Old Galle Rd, Pallimulla, Panadura', 50, 636)

  const link = document.createElement('a')
  link.download = `universal-paints-${currentScene.value}-palette.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
  showToast('Downloaded your Universal Paints Colour Card (PNG)!')
}

useSeoMeta({
  title: 'House Colour Visualizer Studio | Choose Paint Shades & Codes',
  description:
    'Interactive house paint colour visualizer by Universal Paints Sri Lanka. Preview exterior walls, accent walls, trims, gates, and living room shades with real paint codes.',
  ogTitle: 'Universal Paints House Colour Visualizer Studio',
  ogDescription:
    'Design your dream home palette with interactive exterior and interior house models and authentic Universal Paints colour codes.'
})
</script>

<style scoped>
.colors-studio-page {
  background-color: #f8fafc;
  min-height: 100vh;
  overflow-x: clip;
  font-family: 'Inter', sans-serif;
}

/* Toast Notification */
.studio-toast {
  position: fixed;
  bottom: 84px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 11px 20px;
  background: #0f172a;
  color: #ffffff;
  font-size: 13.5px;
  font-weight: 600;
  border-radius: 999px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.35);
}

.toast-icon {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #10b981;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
}

.toast-pop-enter-active,
.toast-pop-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.toast-pop-enter-from,
.toast-pop-leave-to {
  opacity: 0;
  transform: translate(-50%, 14px);
}

/* Sleek Light Studio Header */
.studio-hero {
  position: relative;
  padding-top: 100px;
  padding-bottom: 20px;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  border-bottom: 1px solid #e2e8f0;
  color: #0f172a;
  overflow: hidden;
}

.studio-hero-glow {
  position: absolute;
  top: -80px;
  right: -40px;
  width: 480px;
  height: 280px;
  background: radial-gradient(circle, rgba(227, 0, 15, 0.06) 0%, rgba(245, 158, 11, 0.05) 45%, transparent 72%);
  pointer-events: none;
}

.studio-hero-inner {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.hero-left {
  max-width: 720px;
}

.hero-top-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.breadcrumb {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 500;
  color: #64748b;
}

.breadcrumb a:hover {
  color: #e3000f;
}

.breadcrumb .current {
  color: #0f172a;
  font-weight: 600;
}

.hero-kicker {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 11px;
  border-radius: 999px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: #c4000d;
  text-transform: uppercase;
}

.kicker-spectrum {
  display: inline-flex;
  align-items: center;
  gap: 2.5px;
}

.kicker-spectrum i {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
}
.kicker-spectrum i:nth-child(1) { background: #e3000f; }
.kicker-spectrum i:nth-child(2) { background: #f59e0b; }
.kicker-spectrum i:nth-child(3) { background: #10b981; }
.kicker-spectrum i:nth-child(4) { background: #2563eb; }

.hero-title {
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: #0f172a;
  margin-bottom: 6px;
}

.text-accent {
  background: linear-gradient(90deg, #e3000f 0%, #ea580c 60%, #d97706 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-desc {
  font-size: 14.5px;
  color: #475569;
  line-height: 1.5;
  max-width: 650px;
}

.steps-inline-pills {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  padding: 8px 14px;
  border-radius: 14px;
  box-shadow: 0 6px 18px -8px rgba(15, 23, 42, 0.08);
}

.step-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 700;
  color: #1e293b;
  white-space: nowrap;
}

.step-arrow {
  color: #94a3b8;
  font-size: 13px;
  font-weight: 600;
}

.mini-num {
  width: 21px;
  height: 21px;
  border-radius: 50%;
  background: #e3000f;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
  flex-shrink: 0;
}

/* Main Workspace */
.studio-workspace {
  padding: 24px 0 70px 0;
}

.studio-container {
  max-width: 1380px;
  margin: 0 auto;
  padding: 0 20px;
}

.workspace-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.scene-info {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.scene-badge {
  background: #0f172a;
  color: #ffffff;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.scene-tagline {
  font-size: 13.5px;
  color: #475569;
  font-weight: 500;
}

.history-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tool-btn:hover:not(:disabled) {
  border-color: #94a3b8;
  background: #f1f5f9;
}

.tool-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.mobile-pin-btn {
  display: none;
}

.mobile-pin-btn.active {
  background: #e3000f;
  color: #ffffff;
  border-color: #e3000f;
}

/* Split Studio Layout */
.studio-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.42fr) minmax(355px, 1fr);
  gap: 24px;
  align-items: start;
}

.canvas-column {
  position: sticky;
  top: 94px;
  z-index: 25;
}

/* Right Picker Panel */
.picker-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.active-zone-card {
  background: #ffffff;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  padding: 16px;
  box-shadow: 0 10px 25px -10px rgba(15, 23, 42, 0.08);
}

.az-top {
  display: flex;
  align-items: center;
  gap: 16px;
}

.az-swatch-preview {
  width: 82px;
  height: 82px;
  border-radius: 16px;
  border: 2px solid #ffffff;
  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.14), 0 8px 18px -6px rgba(15, 23, 42, 0.2);
  flex-shrink: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 6px;
  transition: background-color 0.3s ease;
}

.az-swatch-code-badge {
  font-size: 11px;
  font-weight: 800;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  letter-spacing: 0.3px;
}

.az-details {
  min-width: 0;
  flex: 1;
}

.az-eyebrow {
  font-size: 11px;
  letter-spacing: 0.8px;
  color: #64748b;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 3px;
}

.az-eyebrow strong {
  color: #e3000f;
}

.az-color-name {
  font-size: 20px;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.2;
  margin-bottom: 6px;
}

.az-meta-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.code-copy-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 7px;
  background: #0f172a;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
}

.code-copy-pill:hover {
  background: #e3000f;
}

.code-copy-pill .mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.lrv-pill {
  font-size: 11.5px;
  font-weight: 600;
  color: #475569;
  background: #f1f5f9;
  padding: 3px 9px;
  border-radius: 7px;
}

.az-product-tip {
  font-size: 12px;
  color: #64748b;
}

.az-product-tip strong {
  color: #1e293b;
}

/* Main Picker Box */
.picker-panel {
  background: #ffffff;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 12px 30px -12px rgba(15, 23, 42, 0.08);
  overflow: hidden;
}

.panel-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  padding: 6px;
  gap: 6px;
}

.panel-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 8px;
  border-radius: 12px;
  border: none;
  background: transparent;
  font-size: 12.5px;
  font-weight: 700;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s ease;
}

.panel-tab.active {
  background: #ffffff;
  color: #e3000f;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
}

.fan-deck-body,
.combos-body,
.custom-hex-body {
  padding: 16px;
}

/* Search Bar */
.swatch-search-box {
  position: relative;
  margin-bottom: 12px;
}

.search-ico {
  position: absolute;
  left: 13px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  font-size: 14px;
}

.swatch-search-input {
  width: 100%;
  padding: 10px 36px 10px 38px;
  border-radius: 12px;
  border: 1.5px solid #e2e8f0;
  background: #f8fafc;
  font-size: 13.5px;
  color: #0f172a;
  transition: all 0.2s;
}

.swatch-search-input:focus {
  outline: none;
  border-color: #e3000f;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(227, 0, 15, 0.1);
}

.search-clear-btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: #e2e8f0;
  color: #475569;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Family Filter Chips */
.family-chips-row {
  display: flex;
  align-items: center;
  gap: 7px;
  overflow-x: auto;
  padding-bottom: 8px;
  margin-bottom: 8px;
  scrollbar-width: thin;
}

.family-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border-radius: 999px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #475569;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s;
}

.family-chip:hover {
  border-color: #cbd5e1;
  background: #f8fafc;
}

.family-chip.active {
  background: #0f172a;
  color: #ffffff;
  border-color: #0f172a;
}

.fam-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(15, 23, 42, 0.2);
  flex-shrink: 0;
}

.swatch-results-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #64748b;
  margin-bottom: 10px;
}

.clear-fam-link {
  color: #e3000f;
  font-weight: 600;
  cursor: pointer;
}

/* Swatches Grid */
.swatches-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  gap: 10px;
  max-height: 410px;
  overflow-y: auto;
  padding: 2px;
  scrollbar-width: thin;
}

.swatch-tile {
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  border: 1.5px solid #e2e8f0;
  background: #ffffff;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
  text-align: left;
  padding: 0;
}

.swatch-tile:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px -6px rgba(15, 23, 42, 0.18);
  border-color: #94a3b8;
}

.swatch-tile.selected {
  border: 2px solid #e3000f;
  box-shadow: 0 0 0 3px rgba(227, 0, 15, 0.18);
  transform: translateY(-2px);
}

.swatch-color-face {
  height: 62px;
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
}

.swatch-check {
  font-size: 16px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.used-badge {
  position: absolute;
  top: 5px;
  right: 5px;
  font-size: 9px;
  font-weight: 800;
  text-transform: uppercase;
  padding: 2px 5px;
  border-radius: 4px;
  background: rgba(15, 23, 42, 0.72);
  color: #ffffff;
}

.swatch-label-footer {
  padding: 6px 7px;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.swatch-code {
  font-size: 10.5px;
  font-weight: 800;
  color: #0f172a;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.swatch-name {
  font-size: 11px;
  color: #475569;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.empty-swatches {
  text-align: center;
  padding: 36px 16px;
  color: #64748b;
  font-size: 13.5px;
}

.btn-outline-sm {
  margin-top: 10px;
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid #e3000f;
  background: #ffffff;
  color: #e3000f;
  font-weight: 600;
  font-size: 12.5px;
  cursor: pointer;
}

/* Designer Combos */
.combos-intro,
.custom-intro {
  font-size: 13px;
  color: #475569;
  margin-bottom: 14px;
  line-height: 1.5;
}

.combos-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 460px;
  overflow-y: auto;
  padding-right: 2px;
}

.combo-card {
  border: 1.5px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  background: #ffffff;
  transition: all 0.2s ease;
}

.combo-card:hover {
  border-color: #e3000f;
  transform: translateY(-2px);
  box-shadow: 0 10px 22px -10px rgba(227, 0, 15, 0.2);
}

.combo-stripes {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  height: 44px;
}

.combo-stripe {
  border-right: 1px solid rgba(255, 255, 255, 0.3);
}

.combo-info {
  padding: 12px 14px;
}

.combo-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.combo-title-row h4 {
  font-size: 14.5px;
  font-weight: 800;
  color: #0f172a;
}

.combo-apply-pill {
  font-size: 11.5px;
  font-weight: 700;
  color: #e3000f;
}

.combo-info p {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 8px;
}

.combo-codes-mini {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}

.mini-code-tag {
  font-size: 10.5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 700;
  background: #f1f5f9;
  color: #334155;
  padding: 2px 7px;
  border-radius: 5px;
}

/* Custom HEX Matcher */
.custom-input-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: #f8fafc;
  border: 1.5px solid #e2e8f0;
  border-radius: 14px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.native-color-picker {
  width: 52px;
  height: 52px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  background: transparent;
  padding: 0;
}

.hex-field-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 120px;
}

.hex-field-wrap label {
  font-size: 11px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
}

.hex-text-input {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
}

.btn-apply-raw {
  padding: 10px 14px;
  border-radius: 10px;
  border: none;
  background: #0f172a;
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
}

.closest-match-box {
  border: 1.5px solid #e2e8f0;
  border-radius: 14px;
  padding: 14px;
  background: #ffffff;
}

.cm-header {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #e3000f;
  margin-bottom: 10px;
}

.cm-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cm-swatch {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  border: 1px solid rgba(15, 23, 42, 0.12);
  flex-shrink: 0;
}

.cm-info {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.cm-code {
  font-size: 11.5px;
  font-weight: 800;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #64748b;
}

.cm-name {
  font-size: 15px;
  color: #0f172a;
}

.cm-prod {
  font-size: 11.5px;
  color: #64748b;
}

.btn-use-match {
  padding: 8px 14px;
  border-radius: 10px;
  border: none;
  background: #e3000f;
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
}

/* Summary Specification Schedule */
.summary-section {
  margin-top: 32px;
  background: #ffffff;
  border-radius: 22px;
  border: 1px solid #e2e8f0;
  padding: 24px;
  box-shadow: 0 14px 36px -14px rgba(15, 23, 42, 0.08);
}

.summary-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.summary-eyebrow {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: #e3000f;
}

.summary-header h3 {
  font-size: 22px;
  font-weight: 800;
  color: #0f172a;
}

.summary-cta-group {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-action {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 16px;
  border-radius: 12px;
  font-size: 13.5px;
  font-weight: 700;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
}

.btn-download {
  background: #0f172a;
  color: #ffffff;
}
.btn-download:hover {
  background: #1e293b;
}

.btn-copy-all {
  background: #f1f5f9;
  color: #334155;
  border-color: #cbd5e1;
}
.btn-copy-all:hover {
  background: #e2e8f0;
}

.btn-whatsapp {
  background: #16a34a;
  color: #ffffff;
}
.btn-whatsapp:hover {
  background: #15803d;
}

.btn-quote-colors {
  background: #e3000f;
  color: #ffffff;
}
.btn-quote-colors:hover {
  background: #c4000d;
}

.schedule-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 14px;
}

.schedule-card {
  border-radius: 16px;
  border: 1.5px solid #e2e8f0;
  overflow: hidden;
  background: #ffffff;
  cursor: pointer;
  transition: all 0.2s ease;
}

.schedule-card:hover {
  transform: translateY(-2px);
  border-color: #94a3b8;
}

.schedule-card.is-active {
  border-color: #e3000f;
  box-shadow: 0 8px 20px -8px rgba(227, 0, 15, 0.25);
}

.sc-color-bar {
  height: 82px;
  padding: 10px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-bottom: 1px solid rgba(15, 23, 42, 0.08);
  transition: background-color 0.3s ease;
}

.sc-hex {
  font-size: 11px;
  font-weight: 700;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.sc-copy-btn {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: none;
  background: rgba(255, 255, 255, 0.78);
  color: #0f172a;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  transition: background-color 0.2s;
}

.sc-copy-btn:hover {
  background: #ffffff;
}

.sc-body {
  padding: 12px;
}

.sc-zone {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  color: #64748b;
  letter-spacing: 0.4px;
  margin-bottom: 3px;
}

.sc-shade-name {
  font-size: 14.5px;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 6px;
  line-height: 1.25;
}

.sc-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.sc-code-pill {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  font-weight: 800;
  color: #e3000f;
}

.sc-lrv {
  font-size: 11px;
  font-weight: 600;
  color: #64748b;
}

.sc-product {
  font-size: 11.5px;
  color: #475569;
  line-height: 1.35;
}

/* Tips Grid */
.tips-grid {
  margin-top: 26px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.tip-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  padding: 18px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.tip-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.bg-red-soft {
  background: #fef2f2;
  color: #e3000f;
}
.bg-amber-soft {
  background: #fffbeb;
  color: #d97706;
}
.bg-blue-soft {
  background: #eff6ff;
  color: #2563eb;
}

.tip-card h4 {
  font-size: 15px;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 4px;
}

.tip-card p {
  font-size: 13px;
  color: #64748b;
  line-height: 1.5;
}

/* Shop Redirect CTA Strip */
.shop-cta-strip {
  margin-top: 26px;
  background: linear-gradient(135deg, #0a192f 0%, #1e293b 100%);
  color: #ffffff;
  border-radius: 22px;
  padding: 28px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.shop-cta-text h3 {
  font-size: 22px;
  font-weight: 800;
  margin-bottom: 6px;
}

.shop-cta-text p {
  font-size: 14.5px;
  color: #cbd5e1;
}

.shop-cta-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.shop-cta-actions .btn-outline {
  border-color: rgba(255, 255, 255, 0.45);
  background: transparent;
  color: #ffffff;
}

.shop-cta-actions .btn-outline:hover {
  background: rgba(255, 255, 255, 0.12);
}

/* =================================================
   RESPONSIVE BREAKPOINTS (TABLET & MOBILE)
================================================== */
@media (max-width: 1120px) {
  .schedule-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 1024px) {
  .studio-hero {
    padding-top: 94px;
    padding-bottom: 18px;
  }

  .hero-right {
    display: none;
  }

  .studio-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .mobile-pin-btn {
    display: inline-flex;
  }

  .canvas-column {
    position: relative;
    top: 0;
  }

  .canvas-column.mobile-pinned {
    position: sticky;
    top: 82px;
    z-index: 35;
  }

  .tips-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .studio-hero {
    padding-top: 90px;
    padding-bottom: 16px;
  }

  .studio-workspace {
    padding: 16px 0 36px 0;
  }

  .studio-container {
    padding: 0 12px;
  }

  .canvas-column.mobile-pinned {
    top: 82px;
  }

  .az-top {
    gap: 12px;
  }

  .az-swatch-preview {
    width: 68px;
    height: 68px;
  }

  .az-color-name {
    font-size: 17px;
  }

  .swatches-grid {
    grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
    gap: 8px;
    max-height: 350px;
  }

  .swatch-color-face {
    height: 52px;
  }

  .schedule-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .summary-section {
    padding: 16px;
  }

  .summary-cta-group {
    width: 100%;
  }

  .btn-action {
    flex: 1 1 calc(50% - 6px);
    justify-content: center;
    padding: 10px 10px;
    font-size: 12.5px;
  }

  .shop-cta-strip {
    padding: 22px 18px;
  }

  .shop-cta-actions {
    width: 100%;
  }

  .shop-cta-actions .btn {
    width: 100%;
    text-align: center;
  }
}

@media (max-width: 576px) {
  .studio-hero {
    padding-top: 76px;
  }
  .canvas-column.mobile-pinned {
    top: 62px;
  }
}

@media (max-width: 480px) {
  .schedule-grid {
    grid-template-columns: 1fr;
  }
  .panel-tab {
    font-size: 11.5px;
    padding: 8px 4px;
  }
}
</style>
