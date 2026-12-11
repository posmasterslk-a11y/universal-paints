export type ColorFamilyId =
  | 'all'
  | 'whites'
  | 'creams'
  | 'earth'
  | 'reds'
  | 'yellows'
  | 'greens'
  | 'blues'
  | 'greys'
  | 'wood_metal'

export interface PaintColor {
  code: string
  name: string
  hex: string
  family: Exclude<ColorFamilyId, 'all'>
  recommendedProduct: string
  tags?: string[]
}

export type HouseSceneId = 'modern-villa' | 'courtyard-home' | 'living-room'

export type HouseZoneId =
  | 'mainWall'
  | 'accentWall'
  | 'trim'
  | 'boundaryWall'
  | 'woodMetal'

export interface SceneZoneDefinition {
  id: HouseZoneId
  label: string
  shortLabel: string
  hint: string
  productSuggestion: string
  defaultCode: string
}

export interface PresetCombo {
  id: string
  name: string
  subtitle: string
  scenes: HouseSceneId[]
  colors: Partial<Record<HouseZoneId, string>>
}

export const COLOR_FAMILIES: { id: ColorFamilyId; label: string; dot: string }[] = [
  { id: 'all', label: 'All Shades', dot: 'linear-gradient(135deg, #E3000F, #F59E0B, #0EA5E9)' },
  { id: 'whites', label: 'Whites', dot: '#F8FAFC' },
  { id: 'creams', label: 'Creams & Beige', dot: '#EFE5D5' },
  { id: 'earth', label: 'Terracotta & Earth', dot: '#B86B4B' },
  { id: 'reds', label: 'Reds & Coral', dot: '#D14B4B' },
  { id: 'yellows', label: 'Yellows & Ochre', dot: '#E2AC48' },
  { id: 'greens', label: 'Greens & Sage', dot: '#5B7B65' },
  { id: 'blues', label: 'Blues & Teal', dot: '#34668C' },
  { id: 'greys', label: 'Greys & Charcoal', dot: '#64748B' },
  { id: 'wood_metal', label: 'Wood & Enamel', dot: '#6E472B' }
]

export const UNIVERSAL_PAINT_COLORS: PaintColor[] = [
  // Whites
  { code: 'UP-101', name: 'Sudo Sudu Brilliant', hex: '#FFFFFF', family: 'whites', recommendedProduct: 'Sudo Sudu Premium Emulsion' },
  { code: 'UP-102', name: 'Ceylon Cotton', hex: '#FAF9F6', family: 'whites', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-103', name: 'Alabaster Breeze', hex: '#F3F1EC', family: 'whites', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-104', name: 'Cloud Whisper', hex: '#F1F4F8', family: 'whites', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-105', name: 'Jasmine Frost', hex: '#F6F4EA', family: 'whites', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-106', name: 'Cool Chalk', hex: '#EDF1F3', family: 'whites', recommendedProduct: 'Appco Aqua Flex' },
  { code: 'UP-107', name: 'Warm Chalk', hex: '#EFECE6', family: 'whites', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-108', name: 'Silk Ivory', hex: '#F5EFE2', family: 'whites', recommendedProduct: 'Superlux Interior Emulsion' },

  // Creams & Beige
  { code: 'UP-201', name: 'Vanilla Sand', hex: '#EFE2C8', family: 'creams', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-202', name: 'Galle Limestone', hex: '#E6D9C3', family: 'creams', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-203', name: 'Coconut Milk', hex: '#F2E7D5', family: 'creams', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-204', name: 'Morning Latte', hex: '#DFCBB2', family: 'creams', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-205', name: 'Biscuit Cream', hex: '#E8D1B5', family: 'creams', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-206', name: 'Desert Dune', hex: '#D3BD9E', family: 'creams', recommendedProduct: 'Appco Aqua Flex' },
  { code: 'UP-207', name: 'Soft Magnolia', hex: '#F7E7CF', family: 'creams', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-208', name: 'Cashmere Taupe', hex: '#C7B8A5', family: 'creams', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-209', name: 'Bentota Shell', hex: '#EDE0D4', family: 'creams', recommendedProduct: 'Superlux Interior Emulsion' },

  // Terracotta & Earth
  { code: 'UP-301', name: 'Cinnamon Crust', hex: '#B86B4B', family: 'earth', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-302', name: 'Kandyan Clay', hex: '#C25D44', family: 'earth', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-303', name: 'Sunbaked Sienna', hex: '#A0523D', family: 'earth', recommendedProduct: 'Appco Aqua Flex' },
  { code: 'UP-304', name: 'Toasted Almond', hex: '#B08968', family: 'earth', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-305', name: 'Polonnaruwa Brick', hex: '#9E4735', family: 'earth', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-306', name: 'Warm Mocca', hex: '#7F5A46', family: 'earth', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-307', name: 'Peach Sandstone', hex: '#D89B7C', family: 'earth', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-308', name: 'Rustic Umber', hex: '#634334', family: 'earth', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-309', name: 'Caramel Ridge', hex: '#BC845B', family: 'earth', recommendedProduct: 'Superlux Weather Proof' },

  // Reds & Coral
  { code: 'UP-401', name: 'Universal Heritage Red', hex: '#C81E2B', family: 'reds', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-402', name: 'Temple Vermilion', hex: '#B53737', family: 'reds', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-403', name: 'Coral Sunset', hex: '#DF6D5B', family: 'reds', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-404', name: 'Dusty Flamingo', hex: '#DE8F87', family: 'reds', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-405', name: 'Flamingo Blush', hex: '#EBB6B0', family: 'reds', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-406', name: 'Burgundy Wine', hex: '#722833', family: 'reds', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-407', name: 'Hibiscus Rose', hex: '#C74957', family: 'reds', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-408', name: 'Soft Blush Clay', hex: '#D49E94', family: 'reds', recommendedProduct: 'Superlux Interior Emulsion' },

  // Yellows & Ochre
  { code: 'UP-501', name: 'Sigiriya Gold', hex: '#DFAC4C', family: 'yellows', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-502', name: 'Tropical Mango', hex: '#EAB756', family: 'yellows', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-503', name: 'Soft Daffodil', hex: '#F3DB99', family: 'yellows', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-504', name: 'Mustard Ochre', hex: '#C9933B', family: 'yellows', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-505', name: 'Buttercup Light', hex: '#F6E7BD', family: 'yellows', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-506', name: 'Spiced Apricot', hex: '#E59656', family: 'yellows', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-507', name: 'Honeycomb Glow', hex: '#F1CA78', family: 'yellows', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-508', name: 'Warm Marigold', hex: '#D97B38', family: 'yellows', recommendedProduct: 'Superlux Weather Proof' },

  // Greens & Sage
  { code: 'UP-601', name: 'Highland Tea Sage', hex: '#7D9B83', family: 'greens', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-602', name: 'Rainforest Moss', hex: '#4D6B53', family: 'greens', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-603', name: 'Eucalyptus Mist', hex: '#A6BCA9', family: 'greens', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-604', name: 'Tropical Olive', hex: '#6F7A54', family: 'greens', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-605', name: 'Mint Lagoon', hex: '#9ECBC1', family: 'greens', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-606', name: 'Deep Emerald Leaf', hex: '#295747', family: 'greens', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-607', name: 'Pistachio Silk', hex: '#C5D5BF', family: 'greens', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-608', name: 'Lotus Pond Teal', hex: '#3D7872', family: 'greens', recommendedProduct: 'Appco Aqua Flex' },
  { code: 'UP-609', name: 'Pine Needles', hex: '#3B5443', family: 'greens', recommendedProduct: 'Superlux Weather Proof' },

  // Blues & Coastal
  { code: 'UP-701', name: 'Mirissa Coastline', hex: '#639BB5', family: 'blues', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-702', name: 'Ceylon Sapphire', hex: '#284B70', family: 'blues', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-703', name: 'Morning Sky', hex: '#B9D3E3', family: 'blues', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-704', name: 'Indian Ocean Deep', hex: '#1F3A56', family: 'blues', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-705', name: 'Trinco Aqua', hex: '#4B8E9C', family: 'blues', recommendedProduct: 'Appco Aqua Flex' },
  { code: 'UP-706', name: 'Powder Denim', hex: '#88A6BF', family: 'blues', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-707', name: 'Midnight Harbour', hex: '#1E2D40', family: 'blues', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-708', name: 'Mist Horizon', hex: '#D3E1EA', family: 'blues', recommendedProduct: 'Superlux Interior Emulsion' },

  // Greys & Charcoal
  { code: 'UP-801', name: 'Silver Dove', hex: '#D8DDE3', family: 'greys', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-802', name: 'Pearl Ash', hex: '#C1C8D0', family: 'greys', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-803', name: 'Colombo Concrete', hex: '#949CA6', family: 'greys', recommendedProduct: 'Appco Aqua Flex' },
  { code: 'UP-804', name: 'Monsoon Storm', hex: '#68737E', family: 'greys', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-805', name: 'Graphite Slate', hex: '#454E58', family: 'greys', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-806', name: 'Anthracite Night', hex: '#2B3139', family: 'greys', recommendedProduct: 'Appco Aqua Flex' },
  { code: 'UP-807', name: 'Warm Pebble', hex: '#B3ACA4', family: 'greys', recommendedProduct: 'Superlux Weather Proof' },
  { code: 'UP-808', name: 'Greige Minimal', hex: '#9E968D', family: 'greys', recommendedProduct: 'Superlux Interior Emulsion' },
  { code: 'UP-809', name: 'Basalt Stone', hex: '#373C42', family: 'greys', recommendedProduct: 'Superlux Weather Proof' },

  // Wood & Metal Enamels
  { code: 'UP-901', name: 'Burma Teak', hex: '#8C542B', family: 'wood_metal', recommendedProduct: 'Paint Master Polyurethane Varnish' },
  { code: 'UP-902', name: 'Deep Mahogany', hex: '#592B1C', family: 'wood_metal', recommendedProduct: 'Paint Master Wood Care' },
  { code: 'UP-903', name: 'Golden Oak', hex: '#B37A44', family: 'wood_metal', recommendedProduct: 'Paint Master Polyurethane Varnish' },
  { code: 'UP-904', name: 'Dark Walnut', hex: '#3D271C', family: 'wood_metal', recommendedProduct: 'Paint Master Wood Care' },
  { code: 'UP-905', name: 'Matte Black Gate', hex: '#1E2126', family: 'wood_metal', recommendedProduct: 'Microglaze Anti Corrosive' },
  { code: 'UP-906', name: 'Brushed Steel Silver', hex: '#7D8791', family: 'wood_metal', recommendedProduct: 'Microglaze Anti Corrosive' },
  { code: 'UP-907', name: 'Antique Bronze', hex: '#614F3D', family: 'wood_metal', recommendedProduct: 'Microglaze Anti Corrosive' },
  { code: 'UP-908', name: 'Pure Enamel White', hex: '#F7F8FA', family: 'wood_metal', recommendedProduct: 'UPI Gloss Enamel' }
]

export const SCENE_META: Record<HouseSceneId, {
  id: HouseSceneId
  label: string
  tagline: string
  zones: SceneZoneDefinition[]
}> = {
  'modern-villa': {
    id: 'modern-villa',
    label: 'Modern Villa',
    tagline: '2-Story Contemporary Architectural Facade',
    zones: [
      {
        id: 'mainWall',
        label: 'Main Exterior Walls',
        shortLabel: 'Main Walls',
        hint: 'Primary upper & lower masonry facade',
        productSuggestion: 'Superlux Weather Proof Paint',
        defaultCode: 'UP-102'
      },
      {
        id: 'accentWall',
        label: 'Architectural Accent Wall',
        shortLabel: 'Accent Wall',
        hint: 'Center double-height feature spine',
        productSuggestion: 'Appco Aqua Flex Exterior',
        defaultCode: 'UP-805'
      },
      {
        id: 'trim',
        label: 'Fascia, Pillars & Window Trim',
        shortLabel: 'Trims & Pillars',
        hint: 'Roof fascia bands, balcony edge & frames',
        productSuggestion: 'Superlux Weather Proof Paint',
        defaultCode: 'UP-101'
      },
      {
        id: 'boundaryWall',
        label: 'Boundary & Plinth Wall',
        shortLabel: 'Boundary Wall',
        hint: 'Compound wall & lower garden plinth',
        productSuggestion: 'Appco Aqua Flex Waterproofing',
        defaultCode: 'UP-802'
      },
      {
        id: 'woodMetal',
        label: 'Doors, Gates & Railings',
        shortLabel: 'Wood & Gate',
        hint: 'Main teak door, gate louvers & pergola',
        productSuggestion: 'Paint Master / Microglaze',
        defaultCode: 'UP-901'
      }
    ]
  },
  'courtyard-home': {
    id: 'courtyard-home',
    label: 'Classic Home',
    tagline: 'Sri Lankan Tropical Pitched-Roof Residence',
    zones: [
      {
        id: 'mainWall',
        label: 'Main Verandah & Gable Walls',
        shortLabel: 'Main Walls',
        hint: 'Primary exterior walls & gable triangle',
        productSuggestion: 'Superlux Weather Proof Paint',
        defaultCode: 'UP-201'
      },
      {
        id: 'accentWall',
        label: 'Porch Projection Wall',
        shortLabel: 'Porch Accent',
        hint: 'Focal bay wall & verandah recess',
        productSuggestion: 'Superlux Weather Proof Paint',
        defaultCode: 'UP-301'
      },
      {
        id: 'trim',
        label: 'Columns, Cornices & Window Frames',
        shortLabel: 'Columns & Trim',
        hint: 'Porch pillars, roof eaves & window bands',
        productSuggestion: 'Sudo Sudu Premium Emulsion',
        defaultCode: 'UP-101'
      },
      {
        id: 'boundaryWall',
        label: 'Garden Wall & Base Plinth',
        shortLabel: 'Garden Wall',
        hint: 'Front dwarf wall & lower foundation skirt',
        productSuggestion: 'Appco Aqua Flex Waterproofing',
        defaultCode: 'UP-807'
      },
      {
        id: 'woodMetal',
        label: 'Main Door, Windows & Gate',
        shortLabel: 'Doors & Wood',
        hint: 'Hardwood double doors & wrought iron gate',
        productSuggestion: 'Paint Master Polyurethane',
        defaultCode: 'UP-902'
      }
    ]
  },
  'living-room': {
    id: 'living-room',
    label: 'Living Room',
    tagline: 'Open-Plan Interior Emulsion Studio',
    zones: [
      {
        id: 'mainWall',
        label: 'Main Side Walls',
        shortLabel: 'Side Walls',
        hint: 'Ambient left & right living room walls',
        productSuggestion: 'Superlux Interior Emulsion',
        defaultCode: 'UP-103'
      },
      {
        id: 'accentWall',
        label: 'Hero TV / Sofa Feature Wall',
        shortLabel: 'Feature Wall',
        hint: 'Central focal backdrop behind sofa & art',
        productSuggestion: 'Superlux Interior Emulsion',
        defaultCode: 'UP-601'
      },
      {
        id: 'trim',
        label: 'Ceiling & Crown Molding',
        shortLabel: 'Ceiling & Trim',
        hint: 'Tray ceiling & recessed cornice border',
        productSuggestion: 'Sudo Sudu Brilliant White',
        defaultCode: 'UP-101'
      },
      {
        id: 'boundaryWall',
        label: 'Skirting & Lower Console Panel',
        shortLabel: 'Skirting & Base',
        hint: 'Wall skirting board & lower architectural trim',
        productSuggestion: 'Superlux Interior Emulsion',
        defaultCode: 'UP-801'
      },
      {
        id: 'woodMetal',
        label: 'Door, Fluted Slats & Window Trim',
        shortLabel: 'Timber & Door',
        hint: 'Vertical wooden slats & interior joinery',
        productSuggestion: 'Paint Master Wood Care',
        defaultCode: 'UP-903'
      }
    ]
  }
}

export const PRESET_COMBOS: PresetCombo[] = [
  {
    id: 'tropical-minimal',
    name: 'Tropical Minimalist',
    subtitle: 'Crisp cotton white paired with slate charcoal & warm teak',
    scenes: ['modern-villa', 'courtyard-home'],
    colors: {
      mainWall: 'UP-102',
      accentWall: 'UP-805',
      trim: 'UP-101',
      boundaryWall: 'UP-802',
      woodMetal: 'UP-901'
    }
  },
  {
    id: 'kandyan-terracotta',
    name: 'Kandyan Warmth',
    subtitle: 'Sunlit limestone paired with spiced cinnamon terracotta',
    scenes: ['courtyard-home', 'modern-villa'],
    colors: {
      mainWall: 'UP-202',
      accentWall: 'UP-301',
      trim: 'UP-101',
      boundaryWall: 'UP-807',
      woodMetal: 'UP-902'
    }
  },
  {
    id: 'coastal-sapphire',
    name: 'Coastal Breeze',
    subtitle: 'Chalky whites elevated by deep Ceylon sapphire & silver ash',
    scenes: ['modern-villa', 'living-room'],
    colors: {
      mainWall: 'UP-104',
      accentWall: 'UP-702',
      trim: 'UP-101',
      boundaryWall: 'UP-801',
      woodMetal: 'UP-905'
    }
  },
  {
    id: 'highland-sage',
    name: 'Highland Botanical',
    subtitle: 'Airy coconut milk walls anchored by misty hill-country sage',
    scenes: ['living-room', 'courtyard-home', 'modern-villa'],
    colors: {
      mainWall: 'UP-203',
      accentWall: 'UP-601',
      trim: 'UP-101',
      boundaryWall: 'UP-208',
      woodMetal: 'UP-903'
    }
  },
  {
    id: 'urban-obsidian',
    name: 'Urban Monochrome',
    subtitle: 'Architectural greyscale with dramatic anthracite contrast',
    scenes: ['modern-villa', 'living-room'],
    colors: {
      mainWall: 'UP-801',
      accentWall: 'UP-806',
      trim: 'UP-101',
      boundaryWall: 'UP-804',
      woodMetal: 'UP-905'
    }
  },
  {
    id: 'golden-heritage',
    name: 'Sigiriya Sandstone',
    subtitle: 'Warm vanilla sand harmonized with earthy sienna & walnut',
    scenes: ['courtyard-home', 'modern-villa'],
    colors: {
      mainWall: 'UP-205',
      accentWall: 'UP-303',
      trim: 'UP-105',
      boundaryWall: 'UP-206',
      woodMetal: 'UP-904'
    }
  },
  {
    id: 'crimson-statement',
    name: 'Modern Crimson Feature',
    subtitle: 'Soft pebble neutral contrasted with bold Universal heritage red',
    scenes: ['living-room', 'modern-villa'],
    colors: {
      mainWall: 'UP-107',
      accentWall: 'UP-401',
      trim: 'UP-101',
      boundaryWall: 'UP-803',
      woodMetal: 'UP-904'
    }
  }
]

export const findColorByCode = (code: string): PaintColor => {
  return UNIVERSAL_PAINT_COLORS.find((c) => c.code === code) || UNIVERSAL_PAINT_COLORS[0]
}

export const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
  const clean = hex.replace('#', '').trim()
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean
  const num = parseInt(full, 16)
  if (Number.isNaN(num)) return { r: 255, g: 255, b: 255 }
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  }
}

/**
 * Computes Light Reflectance Value (LRV) on a 0–100 scale using sRGB relative luminance.
 */
export const computeLRV = (hex: string): number => {
  const { r, g, b } = hexToRgb(hex)
  const channel = (v: number) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  const L = 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
  return Math.round(L * 100)
}

export const isLightColor = (hex: string): boolean => {
  return computeLRV(hex) > 52
}

/**
 * Finds the closest Universal Paints color to any custom HEX string (Euclidean RGB distance).
 */
export const findClosestPaintColor = (targetHex: string): PaintColor => {
  const target = hexToRgb(targetHex)
  let best = UNIVERSAL_PAINT_COLORS[0]
  let bestDist = Infinity

  for (const color of UNIVERSAL_PAINT_COLORS) {
    const c = hexToRgb(color.hex)
    const dist =
      Math.pow(target.r - c.r, 2) * 0.299 +
      Math.pow(target.g - c.g, 2) * 0.587 +
      Math.pow(target.b - c.b, 2) * 0.114
    if (dist < bestDist) {
      bestDist = dist
      best = color
    }
  }
  return best
}
