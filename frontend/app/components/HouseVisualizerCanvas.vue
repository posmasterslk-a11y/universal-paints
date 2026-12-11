<template>
  <div class="canvas-stage" :class="{ 'is-evening': lighting === 'evening' }">
    <!-- Top Floating Stage Toolbar -->
    <div class="stage-topbar">
      <!-- Scene Switcher -->
      <div class="scene-switcher" role="tablist" aria-label="House Architecture Style">
        <button
          v-for="s in scenesList"
          :key="s.id"
          type="button"
          class="scene-pill"
          :class="{ active: scene === s.id }"
          @click="$emit('change-scene', s.id)"
        >
          <span class="scene-icon">
            <svg v-if="s.id === 'modern-villa'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M4 21V9l8-4v16M12 21V11l8 2v8M8 13h1m0 4H8m8-1h1" /></svg>
            <svg v-else-if="s.id === 'courtyard-home'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" /></svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4 13V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4m-18 0a2 2 0 0 1 2-2h1a1 1 0 0 1 1 1v2h10v-2a1 1 0 0 1 1-1h1a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-4Zm3 5v2m14-2v2" /></svg>
          </span>
          <span>{{ s.label }}</span>
        </button>
      </div>

      <!-- Lighting & Compare Controls -->
      <div class="stage-controls">
        <button
          type="button"
          class="ctrl-btn"
          :class="{ active: lighting === 'evening' }"
          @click="$emit('toggle-lighting')"
          :title="lighting === 'day' ? 'Preview Evening Warm Lighting' : 'Switch to Natural Daylight'"
        >
          <span v-if="lighting === 'day'">☀️ Daylight</span>
          <span v-else>🌙 Evening</span>
        </button>
        <button
          type="button"
          class="ctrl-btn compare-btn"
          :class="{ 'is-comparing': isComparing }"
          @mousedown="$emit('compare-start')"
          @mouseup="$emit('compare-end')"
          @mouseleave="$emit('compare-end')"
          @touchstart.prevent="$emit('compare-start')"
          @touchend.prevent="$emit('compare-end')"
          title="Hold to view original unpainted white walls"
        >
          <span>👁 Compare</span>
        </button>
      </div>
    </div>

    <!-- REALISTIC PHOTOREALISTIC HOUSE STAGE -->
    <div class="photo-stage-wrap">
      <!-- Floating Interactive Zone Hover Pill -->
      <transition name="fade-pill">
        <div v-if="hoveredZoneLabel" class="hover-indicator">
          <span class="hover-dot"></span>
          Click to paint: <strong>{{ hoveredZoneLabel }}</strong>
        </div>
      </transition>

      <!-- Original View Badge While Comparing -->
      <div v-if="isComparing" class="compare-badge">
        ORIGINAL BASE PHOTO
      </div>

      <div class="photo-compositor" :class="{ 'evening-mode': lighting === 'evening' }">
        <!-- Real Base Photograph -->
        <img
          :src="`/images/visualizer/${scene}-base.webp`"
          :alt="`${currentSceneMeta.label} Architectural Visualizer`"
          class="base-photo"
          draggable="false"
        />

        <!-- Pixel-Accurate Masked Paint Layers (blended realistically via multiply) -->
        <div
          v-for="z in currentZones"
          :key="`${scene}-${z.id}`"
          class="paint-mask-layer"
          :style="{
            backgroundColor: isComparing ? '#FFFFFF' : zoneColor(z.id),
            WebkitMaskImage: `url('/images/visualizer/${scene}-${z.id}.png')`,
            maskImage: `url('/images/visualizer/${scene}-${z.id}.png')`
          }"
        ></div>

        <!-- Subtle Dusk / Architectural Warm Sconce & Window Glow Layer -->
        <div v-if="lighting === 'evening'" class="evening-atmosphere-overlay">
          <div class="dusk-sky-veil"></div>
          <!-- Scene-specific warm window/sconce illumination -->
          <template v-if="scene === 'modern-villa'">
            <div class="warm-glow" style="left: 20%; top: 34%; width: 14%; height: 17%;"></div>
            <div class="warm-glow" style="left: 37%; top: 35%; width: 9%; height: 16%;"></div>
            <div class="warm-glow" style="left: 66%; top: 34%; width: 14%; height: 17%;"></div>
            <div class="warm-glow" style="left: 20%; top: 58%; width: 14%; height: 18%;"></div>
            <div class="warm-glow warm-strong" style="left: 37%; top: 58%; width: 9%; height: 18%;"></div>
          </template>
          <template v-else-if="scene === 'courtyard-home'">
            <div class="warm-glow" style="left: 20%; top: 50%; width: 9%; height: 17%;"></div>
            <div class="warm-glow" style="left: 71%; top: 50%; width: 9%; height: 17%;"></div>
            <div class="warm-glow warm-strong" style="left: 42%; top: 51%; width: 5%; height: 12%;"></div>
            <div class="warm-glow warm-strong" style="left: 53%; top: 51%; width: 5%; height: 12%;"></div>
          </template>
          <template v-else>
            <div class="warm-glow warm-strong" style="left: 22%; top: 44%; width: 16%; height: 28%;"></div>
            <div class="warm-glow warm-strong" style="left: 62%; top: 36%; width: 8%; height: 30%;"></div>
          </template>
        </div>

        <!-- Transparent Interactive SVG Hit Regions for Direct Wall Clicking -->
        <svg
          v-if="scene === 'modern-villa'"
          viewBox="0 0 1280 720"
          class="hit-overlay-svg"
          preserveAspectRatio="none"
          aria-label="Interactive house wall selector"
        >
          <!-- Boundary Walls -->
          <g class="hit-zone" @click="select('boundaryWall')" @mouseenter="hover('boundaryWall')" @mouseleave="hover(null)">
            <rect x="0" y="513" width="317" height="143" />
            <rect x="0" y="475" width="176" height="38" />
            <rect x="1148" y="513" width="132" height="143" />
            <rect x="1120" y="474" width="160" height="39" />
          </g>
          <!-- Main Exterior Walls -->
          <g class="hit-zone" @click="select('mainWall')" @mouseenter="hover('mainWall')" @mouseleave="hover(null)">
            <rect x="218" y="224" width="364" height="144" />
            <rect x="730" y="224" width="342" height="144" />
            <rect x="196" y="398" width="242" height="115" />
            <rect x="468" y="398" width="114" height="160" />
            <rect x="730" y="398" width="364" height="170" />
          </g>
          <!-- Architectural Accent Wall -->
          <g class="hit-zone" @click="select('accentWall')" @mouseenter="hover('accentWall')" @mouseleave="hover(null)">
            <rect x="582" y="126" width="148" height="442" />
          </g>
          <!-- Fascia, Pillars & Trim -->
          <g class="hit-zone" @click="select('trim')" @mouseenter="hover('trim')" @mouseleave="hover(null)">
            <rect x="148" y="174" width="454" height="58" />
            <rect x="714" y="174" width="426" height="58" />
            <rect x="176" y="368" width="964" height="30" />
            <rect x="438" y="398" width="30" height="162" />
            <rect x="796" y="398" width="28" height="162" />
            <rect x="1094" y="398" width="26" height="170" />
          </g>
          <!-- Front Wood Door & Garage Door -->
          <g class="hit-zone" @click="select('woodMetal')" @mouseenter="hover('woodMetal')" @mouseleave="hover(null)">
            <rect x="480" y="423" width="80" height="130" />
            <rect x="833" y="443" width="241" height="125" />
          </g>
        </svg>

        <svg
          v-else-if="scene === 'courtyard-home'"
          viewBox="0 0 1280 720"
          class="hit-overlay-svg"
          preserveAspectRatio="none"
          aria-label="Interactive classic house wall selector"
        >
          <!-- Boundary / Plinth -->
          <g class="hit-zone" @click="select('boundaryWall')" @mouseenter="hover('boundaryWall')" @mouseleave="hover(null)">
            <rect x="154" y="540" width="262" height="34" />
            <rect x="862" y="540" width="260" height="34" />
            <rect x="0" y="444" width="156" height="116" />
            <rect x="1122" y="444" width="158" height="116" />
          </g>
          <!-- Main Wing Walls & Gable -->
          <g class="hit-zone" @click="select('mainWall')" @mouseenter="hover('mainWall')" @mouseleave="hover(null)">
            <rect x="156" y="298" width="260" height="242" />
            <rect x="862" y="298" width="260" height="242" />
            <polygon points="640,165 416,285 864,285" />
          </g>
          <!-- Recessed Porch Focal Wall -->
          <g class="hit-zone" @click="select('accentWall')" @mouseenter="hover('accentWall')" @mouseleave="hover(null)">
            <rect x="461" y="336" width="357" height="202" />
          </g>
          <!-- Columns, Roof Fascia & Window Sills -->
          <g class="hit-zone" @click="select('trim')" @mouseenter="hover('trim')" @mouseleave="hover(null)">
            <rect x="414" y="284" width="452" height="52" />
            <rect x="416" y="336" width="45" height="216" />
            <rect x="508" y="336" width="43" height="216" />
            <rect x="727" y="336" width="43" height="216" />
            <rect x="818" y="336" width="44" height="216" />
            <rect x="250" y="482" width="124" height="14" />
            <rect x="904" y="482" width="124" height="14" />
          </g>
          <!-- Wood Double Door & Shutters -->
          <g class="hit-zone" @click="select('woodMetal')" @mouseenter="hover('woodMetal')" @mouseleave="hover(null)">
            <rect x="595" y="369" width="90" height="167" />
            <rect x="224" y="363" width="43" height="118" />
            <rect x="355" y="363" width="39" height="118" />
            <rect x="884" y="363" width="38" height="118" />
            <rect x="1011" y="363" width="41" height="118" />
          </g>
        </svg>

        <svg
          v-else
          viewBox="0 0 1280 720"
          class="hit-overlay-svg"
          preserveAspectRatio="none"
          aria-label="Interactive living room wall selector"
        >
          <!-- Ceiling & Crown -->
          <g class="hit-zone" @click="select('trim')" @mouseenter="hover('trim')" @mouseleave="hover(null)">
            <polygon points="42,0 1238,0 996,173 294,173" />
          </g>
          <!-- Side Walls -->
          <g class="hit-zone" @click="select('mainWall')" @mouseenter="hover('mainWall')" @mouseleave="hover(null)">
            <polygon points="0,0 42,0 294,173 294,542 228,560 0,648" />
            <polygon points="996,173 1238,0 1280,0 1280,634 996,542" />
          </g>
          <!-- Back Feature Wall -->
          <g class="hit-zone" @click="select('accentWall')" @mouseenter="hover('accentWall')" @mouseleave="hover(null)">
            <rect x="294" y="173" width="506" height="275" />
          </g>
          <!-- Skirting Boards -->
          <g class="hit-zone" @click="select('boundaryWall')" @mouseenter="hover('boundaryWall')" @mouseleave="hover(null)">
            <polygon points="0,648 98,608 98,636 0,678" />
            <rect x="228" y="542" width="160" height="36" />
            <polygon points="996,542 1280,634 1280,666 996,557" />
          </g>
          <!-- Wood Slats Accent Panel -->
          <g class="hit-zone" @click="select('woodMetal')" @mouseenter="hover('woodMetal')" @mouseleave="hover(null)">
            <rect x="800" y="173" width="196" height="371" />
          </g>
        </svg>
      </div>
    </div>

    <!-- Bottom Interactive Zone Selector Strip -->
    <div class="zone-bar">
      <button
        v-for="z in currentZones"
        :key="z.id"
        type="button"
        class="zone-chip"
        :class="{ active: activeZone === z.id }"
        @click="select(z.id)"
      >
        <span
          class="zone-swatch-dot"
          :style="{ backgroundColor: isComparing ? defaultColors[z.id]?.hex : zoneColor(z.id) }"
        ></span>
        <span class="zone-chip-text">
          <span class="zone-chip-name">{{ z.shortLabel }}</span>
          <span class="zone-chip-code">{{ zoneCode(z.id) }}</span>
        </span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  SCENE_META,
  type HouseSceneId,
  type HouseZoneId,
  type PaintColor
} from '~/utils/colorPalette'

const props = defineProps<{
  scene: HouseSceneId
  appliedColors: Record<HouseZoneId, PaintColor>
  activeZone: HouseZoneId
  lighting: 'day' | 'evening'
  isComparing: boolean
  defaultColors: Record<HouseZoneId, PaintColor>
}>()

const emit = defineEmits<{
  (e: 'select-zone', zoneId: HouseZoneId): void
  (e: 'change-scene', sceneId: HouseSceneId): void
  (e: 'toggle-lighting'): void
  (e: 'compare-start'): void
  (e: 'compare-end'): void
}>()

const scenesList = computed(() => Object.values(SCENE_META))
const currentSceneMeta = computed(() => SCENE_META[props.scene])
const currentZones = computed(() => currentSceneMeta.value.zones)

const hoveredZone = ref<HouseZoneId | null>(null)

const hoveredZoneLabel = computed(() => {
  if (!hoveredZone.value) return ''
  return currentZones.value.find((z) => z.id === hoveredZone.value)?.label || ''
})

const select = (zoneId: HouseZoneId) => {
  emit('select-zone', zoneId)
}

const hover = (zoneId: HouseZoneId | null) => {
  hoveredZone.value = zoneId
}

const zoneColor = (zoneId: HouseZoneId): string => {
  if (props.isComparing) {
    return '#FFFFFF'
  }
  return props.appliedColors[zoneId]?.hex || '#FFFFFF'
}

const zoneCode = (zoneId: HouseZoneId): string => {
  if (props.isComparing) {
    return 'ORIGINAL'
  }
  return props.appliedColors[zoneId]?.code || ''
}
</script>

<style scoped>
.canvas-stage {
  background: #ffffff;
  border-radius: 22px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 20px 50px -15px rgba(15, 23, 42, 0.14);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.stage-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 16px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  flex-wrap: wrap;
}

.scene-switcher {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #e2e8f0;
  padding: 4px;
  border-radius: 12px;
  overflow-x: auto;
  max-width: 100%;
}

.scene-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 9px;
  border: none;
  background: transparent;
  color: #475569;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.scene-pill:hover {
  color: #0f172a;
}

.scene-pill.active {
  background: #ffffff;
  color: #e3000f;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
}

.scene-icon svg {
  width: 16px;
  height: 16px;
  display: block;
}

.stage-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ctrl-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 12px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
}

.ctrl-btn:hover {
  border-color: #94a3b8;
  background: #f1f5f9;
}

.ctrl-btn.active {
  background: #0f172a;
  color: #fef08a;
  border-color: #0f172a;
}

.ctrl-btn.compare-btn.is-comparing {
  background: #e3000f;
  color: #ffffff;
  border-color: #e3000f;
}

/* Photorealistic Compositor Stage */
.photo-stage-wrap {
  position: relative;
  width: 100%;
  background: #0f172a;
  overflow: hidden;
}

.photo-compositor {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  isolation: isolate;
  transition: filter 0.4s ease;
}

.photo-compositor.evening-mode {
  filter: brightness(0.74) contrast(1.06) saturate(1.05);
}

.base-photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
  pointer-events: none;
}

.paint-mask-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  mix-blend-mode: multiply;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  pointer-events: none;
  transition: background-color 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Evening Atmosphere & Warm Lights */
.evening-atmosphere-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 4;
}

.dusk-sky-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(15, 23, 55, 0.42) 0%, rgba(124, 45, 18, 0.14) 55%, rgba(15, 23, 42, 0.28) 100%);
  mix-blend-mode: multiply;
}

.warm-glow {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(253, 224, 71, 0.58) 0%, rgba(245, 158, 11, 0.25) 45%, rgba(245, 158, 11, 0) 75%);
  mix-blend-mode: screen;
  filter: blur(8px);
}

.warm-glow.warm-strong {
  background: radial-gradient(circle, rgba(254, 240, 138, 0.85) 0%, rgba(245, 158, 11, 0.38) 50%, rgba(245, 158, 11, 0) 80%);
}

/* Interactive Hit Overlay */
.hit-overlay-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 8;
}

.hit-zone {
  fill: transparent;
  cursor: pointer;
  transition: fill 0.18s ease, stroke 0.18s ease;
}

.hit-zone:hover {
  fill: rgba(255, 255, 255, 0.08);
  stroke: rgba(227, 0, 15, 0.48);
  stroke-width: 2;
}

.hover-indicator {
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 15;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.86);
  backdrop-filter: blur(8px);
  color: #ffffff;
  font-size: 12.5px;
  pointer-events: none;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  white-space: nowrap;
}

.hover-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #e3000f;
  box-shadow: 0 0 8px #e3000f;
}

.compare-badge {
  position: absolute;
  bottom: 14px;
  left: 14px;
  z-index: 15;
  padding: 5px 12px;
  border-radius: 8px;
  background: rgba(227, 0, 15, 0.92);
  color: #ffffff;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.8px;
  pointer-events: none;
}

.fade-pill-enter-active,
.fade-pill-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.fade-pill-enter-from,
.fade-pill-leave-to {
  opacity: 0;
  transform: translate(-50%, -4px);
}

/* Zone Pills Bar */
.zone-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #ffffff;
  border-top: 1px solid #e2e8f0;
  overflow-x: auto;
  scrollbar-width: thin;
}

.zone-chip {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 8px 12px;
  border-radius: 12px;
  border: 1.5px solid #e2e8f0;
  background: #f8fafc;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
  text-align: left;
}

.zone-chip:hover {
  border-color: #cbd5e1;
  background: #f1f5f9;
}

.zone-chip.active {
  border-color: #e3000f;
  background: #fff5f5;
  box-shadow: 0 3px 10px rgba(227, 0, 15, 0.12);
}

.zone-swatch-dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid #ffffff;
  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.2);
  flex-shrink: 0;
  transition: background-color 0.3s ease;
}

.zone-chip-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.zone-chip-name {
  font-size: 12.5px;
  font-weight: 700;
  color: #1e293b;
}

.zone-chip.active .zone-chip-name {
  color: #c4000d;
}

.zone-chip-code {
  font-size: 11px;
  font-weight: 600;
  color: #64748b;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

@media (max-width: 768px) {
  .stage-topbar {
    padding: 8px 10px;
    gap: 8px;
  }
  .scene-pill {
    padding: 5px 9px;
    font-size: 11.5px;
  }
  .ctrl-btn {
    padding: 5px 9px;
    font-size: 11.5px;
  }
  .zone-bar {
    padding: 8px 10px;
    gap: 6px;
  }
  .zone-chip {
    padding: 6px 10px;
    gap: 7px;
  }
  .zone-swatch-dot {
    width: 20px;
    height: 20px;
  }
  .zone-chip-name {
    font-size: 11.5px;
  }
  .zone-chip-code {
    font-size: 10px;
  }
}
</style>
