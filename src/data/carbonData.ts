export interface ProductForm {
  id: 'gac' | 'pac' | 'eac';
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  iodineRange: string;
  meshRange: string;
  ctcRange: string;
  hardness: string;
  keyUses: string[];
  rawMaterials: string[];
  recommendedGrades: string[];
}

export interface RawMaterialBase {
  id: 'coconut' | 'coal' | 'wood';
  name: string;
  image: string;
  poreStructure: string;
  strengths: string;
  idealFor: string;
  iodineCapability: string;
}

export interface TDSGrade {
  id: string;
  code: string;
  mesh: string;
  meshMm: string;
  iodineNumber: number;
  iodineSpec: string;
  ctcActivity: string;
  ctcMinNum: number;
  apparentDensity: string;
  moisture: string;
  totalAsh: string;
  ballPanHardness: string;
  ph: string;
  particleSizeDist: string;
  idealApplication: string;
}

export interface SeriesGradeRow {
  product: string;
  series: 'Granular (G)' | 'Acid Wash (AW)' | 'Powdered (PAC)' | 'Impregnated (IMC)';
  type: string;
  iodine: number;
  iodineLabel: string;
  apparentDensity: string;
  meshSizes: string;
  extraNote?: string;
}

export interface ApplicationVertical {
  id: string;
  name: string;
  phase: 'Liquid Phase' | 'Vapour Phase' | 'Dual Phase';
  summary: string;
  image: string;
  secondaryImage?: string;
  imageAlt: string;
  imageFit?: 'contain' | 'cover';
  highlights: string[];
  specTitle: string;
  appearance: string;
  meshRange: string;
  columns: string[];
  rows: { label: string; values: string[] }[];
  secondarySpec?: {
    title: string;
    appearance: string;
    meshRange: string;
    columns: string[];
    rows: { label: string; values: string[] }[];
  };
}

export interface SieveEntry {
  sieve: string;
  mm: string;
}

export interface QualityParameter {
  no: number;
  parameter: string;
  unit: string;
  method: string;
}

export interface MarketCountry {
  name: string;
  region: 'Europe' | 'Asia & Middle East' | 'Americas' | 'Africa & Oceania';
  focus: string;
  isKeyTarget?: boolean;
  coords: { x: number; y: number };
}

export const CLIENT_ASSETS = {
  tdsPdf: '/assets/aistudio/Technical_Data_Sheet_62bcd317.pdf',
  brochurePdf: '/assets/aistudio/Broucher_550e8355.pdf',
  profileSheet: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_3.41.56_PM_4a4a611c.jpeg',
};

export const PDF_IMAGES = {
  certificationsStrip: '/assets/pdf_images/certifications_strip.png',
  coconutCarbonEmblem: '/assets/pdf_images/coconut_carbon_emblem.png',
  handsCarbonSprout: '/assets/pdf_images/hands_carbon_sprout.png',
  coconutPalmCarbon: '/assets/pdf_images/coconut_palm_carbon.png',
  rotaryKiln: '/assets/pdf_images/rotary_kiln.png',
  coconutCharcoal: '/assets/pdf_images/coconut_charcoal.png',
  activatedCarbonPile: '/assets/pdf_images/activated_carbon_pile.png',
  jumboBags: '/assets/pdf_images/jumbo_bags.png',
  packagingBags: '/assets/pdf_images/packaging_bags.png',
  palletizationTruck: '/assets/pdf_images/palletization_truck.png',
  appWater: '/assets/pdf_images/app_water_treatment.png',
  appAirGas: '/assets/pdf_images/app_air_gas.png',
  appGoldNuggets: '/assets/pdf_images/app_gold_nuggets.png',
  appGoldBars: '/assets/pdf_images/app_gold_bars.png',
  appSuperChip: '/assets/pdf_images/app_super_carbon_chip.png',
  appSuperBatteries: '/assets/pdf_images/app_super_carbon_batteries.png',
  appCigarette: '/assets/pdf_images/app_cigarette_filter.png',
  sampleBowl1: '/assets/pdf_images/sample_bowl_1.png',
  sampleBowl2: '/assets/pdf_images/sample_bowl_2.png',
  sampleBowl3: '/assets/pdf_images/sample_bowl_3.png',
  productGac: '/assets/pdf_images/product_gac.jpg',
  productPac: '/assets/pdf_images/product_pac.jpg',
  productEac: '/assets/pdf_images/product_eac.jpg',
  rawCoconut: '/assets/pdf_images/raw_coconut.jpg',
  rawCoal: '/assets/pdf_images/raw_coal.jpg',
  rawWood: '/assets/pdf_images/raw_wood.jpg',
  heroExportVisual: '/assets/pdf_images/hero_export_visual.jpg',
};

export const HERO_METRICS = [
  {
    value: '800 – 2,000+',
    unit: 'mg/g Iodine',
    label: 'Steam-activated adsorption range up to 150% CTC Super Carbon',
  },
  {
    value: '20 ASTM / JIS',
    unit: 'Lab Parameters',
    label: 'Batch-wise quality testing with Certificate of Analysis (COA)',
  },
  {
    value: '25+ Countries',
    unit: 'Global Footprint',
    label: 'Direct FOB Indian port & CIF destination port container exports',
  },
  {
    value: 'NSF 61 · ISO',
    unit: '9001 & 14001',
    label: 'Certified Indian manufacturing network established since 2008',
  },
];

export const PRODUCT_FORMS: ProductForm[] = [
  {
    id: 'gac',
    code: 'GAC',
    name: 'Granular Activated Carbon',
    shortName: 'Granular (GAC)',
    tagline: 'High-hardness microporous granules for continuous liquid and gas beds',
    description:
      'Irregularly shaped granules manufactured via rotary-kiln steam activation from selected coconut shell charcoal, bituminous coal, or hardwood. Engineered for minimal pressure drop, superior ball pan hardness (up to 99%), and reliable thermal reactivation.',
    image: PDF_IMAGES.productGac,
    imageAlt: 'Granular Activated Carbon (GAC) black angular granules',
    iodineRange: '800 – 2,000 mg/g',
    meshRange: '4×8 to 40×80 US Mesh',
    ctcRange: '40% – 150% Min',
    hardness: '96% – 99% Min',
    keyUses: [
      'Municipal potable water & industrial effluent purification',
      'Carbon-in-Leach (CIL) & Carbon-in-Pulp (CIP) gold recovery',
      'Point-of-use cartridge filters, dechlorination & THM removal',
      'Vapour-phase VOC capture, solvent recovery & odour control',
    ],
    rawMaterials: ['Coconut Shell', 'Coal-Based', 'Wood-Based'],
    recommendedGrades: ['EFC 8×30 1100 IV', 'EFC 8×30 1200 IV', 'AW 1000 Acid Wash', 'Gold Carb 6×12'],
  },
  {
    id: 'pac',
    code: 'PAC',
    name: 'Powdered Activated Carbon',
    shortName: 'Powdered (PAC)',
    tagline: 'Fine-milled carbon with rapid adsorption kinetics for batch dosing',
    description:
      'Precision-ground activated carbon passing 100 to 325 US Mesh (including -200 Mesh acid-washed grades). Offers high external surface area and rapid contact equilibrium for chemical decolourization, seasonal taste/odour dosing, and flue gas dioxin abatement.',
    image: PDF_IMAGES.productPac,
    imageAlt: 'Powdered Activated Carbon (PAC) fine milled carbon mound',
    iodineRange: '900 – 1,500 mg/g',
    meshRange: '30×100 to -325 US Mesh',
    ctcRange: '50% – 85% Min',
    hardness: 'Methylene Blue ≥ 220 mg/g',
    keyUses: [
      'Food, beverage, sugar & pharmaceutical liquid decolourization',
      'Municipal wastewater & seasonal algal toxin/odour treatment',
      'Incineration flue gas mercury and dioxin removal',
      'Composite filter media and specialty industrial purification',
    ],
    rawMaterials: ['Coconut Shell', 'Wood-Based', 'Coal-Based'],
    recommendedGrades: ['ECO FRESH PAC 1000', 'ECO FRESH PAC 1100', 'AW Acid-Washed Powder'],
  },
  {
    id: 'eac',
    code: 'EAC',
    name: 'Extruded & Pelletized Carbon',
    shortName: 'Extruded (EAC)',
    tagline: 'Uniform cylindrical pellets for low-pressure-drop air and gas streams',
    description:
      'Cylindrical extruded pellets (typically 1.5 mm to 4.0 mm diameter) engineered for high-velocity air, biogas, and industrial gas streams. Available un-impregnated or chemically impregnated (KI, KOH, NaOH, Phosphoric Acid) for selective H₂S, ammonia, and acid-gas scrubbing.',
    image: PDF_IMAGES.productEac,
    imageAlt: 'Extruded and Pelletized Activated Carbon (EAC) uniform cylindrical pellets',
    iodineRange: '900 – 1,350 mg/g',
    meshRange: '1.5 mm – 4.0 mm Pellets',
    ctcRange: '60% – 110% Min',
    hardness: '≥ 97% Crush Strength',
    keyUses: [
      'Petrochemical VOC abatement & industrial vapour recovery',
      'Biogas desulphurization (H₂S) & landfill gas polishing',
      'HVAC air handling, cabin filters & fume cupboard filtration',
      'Personal respirators (EN 14387 Type A) & acid-gas scrubbing',
    ],
    rawMaterials: ['Coconut Shell', 'Coal-Based'],
    recommendedGrades: ['ECO FRESH IMC 1000', 'CTC 70–100 Vapour Series', 'KI/KOH Impregnated'],
  },
];

export const RAW_MATERIAL_BASES: RawMaterialBase[] = [
  {
    id: 'coconut',
    name: 'Coconut Shell-Based',
    image: PDF_IMAGES.rawCoconut,
    poreStructure: 'Predominantly microporous (< 2 nm)',
    strengths: 'Highest mechanical hardness (98–99%), very low ash (1–3%), renewable feedstock',
    idealFor: 'Potable water, VOC gas adsorption, gold recovery (CIL/CIP), supercapacitors',
    iodineCapability: '800 – 2,000+ mg/g',
  },
  {
    id: 'coal',
    name: 'Coal-Based (Bituminous)',
    image: PDF_IMAGES.rawCoal,
    poreStructure: 'Balanced micro- and mesoporous distribution',
    strengths: 'Broad molecular weight capture, rugged backwash durability, cost-effective bulk supply',
    idealFor: 'Municipal wastewater, industrial effluent, large-scale colour & organics removal',
    iodineCapability: '800 – 1,100 mg/g',
  },
  {
    id: 'wood',
    name: 'Wood-Based',
    image: PDF_IMAGES.rawWood,
    poreStructure: 'Meso- and macroporous network (2 – 50+ nm)',
    strengths: 'High methylene blue capacity for large organic colour bodies and viscous liquids',
    idealFor: 'Liquid decolourization, food & beverage refining, chemical intermediates',
    iodineCapability: '800 – 1,200 mg/g',
  },
];

export const TDS_GRADES: TDSGrade[] = [
  {
    id: 'efc-900',
    code: 'EFC - 8 × 30 - 900 Iodine',
    mesh: '8 × 30 US Mesh',
    meshMm: '2.360 mm × 0.600 mm',
    iodineNumber: 900,
    iodineSpec: '900 mg/g',
    ctcActivity: '> 40% Min',
    ctcMinNum: 40,
    apparentDensity: '> 540 g/L',
    moisture: '3 – 5%',
    totalAsh: '5% Max',
    ballPanHardness: '98% Min',
    ph: '9 – 11',
    particleSizeDist: '+8: 5% Max | -30: 5% Max',
    idealApplication: 'General municipal filtration, dechlorination & effluent polishing',
  },
  {
    id: 'efc-1000',
    code: 'EFC - 8 × 30 - 1000 Iodine',
    mesh: '8 × 30 US Mesh',
    meshMm: '2.360 mm × 0.600 mm',
    iodineNumber: 1000,
    iodineSpec: '1000 mg/g',
    ctcActivity: '> 50% Min',
    ctcMinNum: 50,
    apparentDensity: '> 530 g/L',
    moisture: '3 – 5%',
    totalAsh: '5% Max',
    ballPanHardness: '98% Min',
    ph: '9 – 11',
    particleSizeDist: '+8: 5% Max | -30: 5% Max',
    idealApplication: 'Potable water treatment, soft drinks & brewery feed water',
  },
  {
    id: 'efc-1050',
    code: 'EFC - 8 × 30 - 1050 Iodine',
    mesh: '8 × 30 US Mesh',
    meshMm: '2.360 mm × 0.600 mm',
    iodineNumber: 1050,
    iodineSpec: '1050 mg/g',
    ctcActivity: '> 55% Min',
    ctcMinNum: 55,
    apparentDensity: '> 520 g/L',
    moisture: '3 – 5%',
    totalAsh: '5% Max',
    ballPanHardness: '98% Min',
    ph: '9 – 11',
    particleSizeDist: '+8: 5% Max | -30: 5% Max',
    idealApplication: 'High-throughput commercial water filters & trace organic removal',
  },
  {
    id: 'efc-1100',
    code: 'EFC - 8 × 30 - 1100 Iodine',
    mesh: '8 × 30 US Mesh',
    meshMm: '2.360 mm × 0.600 mm',
    iodineNumber: 1100,
    iodineSpec: '1100 mg/g',
    ctcActivity: '60% Min',
    ctcMinNum: 60,
    apparentDensity: '> 495 g/L',
    moisture: '3 – 5% Max',
    totalAsh: '2 – 3% Max',
    ballPanHardness: '98% Min',
    ph: '9 – 11',
    particleSizeDist: '+8: 5% Max | -30: 5% Max',
    idealApplication: 'NSF-61 drinking water systems, process water & low-ash filtration',
  },
  {
    id: 'efc-1200',
    code: 'EFC - 8 × 30 - 1200 Iodine',
    mesh: '8 × 30 US Mesh',
    meshMm: '2.360 mm × 0.600 mm',
    iodineNumber: 1200,
    iodineSpec: '1200 mg/g',
    ctcActivity: '70% Min',
    ctcMinNum: 70,
    apparentDensity: '> 490 g/L',
    moisture: '3 – 5% Max',
    totalAsh: '2 – 3% Max',
    ballPanHardness: '98% Min',
    ph: '9 – 11',
    particleSizeDist: '+8: 5% Max | -30: 5% Max',
    idealApplication: 'High-activity VOC removal, industrial gas purification & ultrapure water',
  },
  {
    id: 'efc-1250',
    code: 'EFC - 8 × 30 - 1250 Iodine',
    mesh: '8 × 30 US Mesh',
    meshMm: '2.360 mm × 0.600 mm',
    iodineNumber: 1250,
    iodineSpec: '1250 mg/g',
    ctcActivity: '75% Min',
    ctcMinNum: 75,
    apparentDensity: '> 480 g/L',
    moisture: '3 – 5% Max',
    totalAsh: '2 – 3% Max',
    ballPanHardness: '96 – 97% Min',
    ph: '9 – 11',
    particleSizeDist: '+8: 5% Max | -30: 4% Max',
    idealApplication: 'Tight-spec petrochemical solvent recovery & odour control systems',
  },
  {
    id: 'efc-1600',
    code: 'EFC - 8 × 30 - 1600 Iodine',
    mesh: '8 × 30 US Mesh',
    meshMm: '2.360 mm × 0.600 mm',
    iodineNumber: 1600,
    iodineSpec: '1600 mg/g',
    ctcActivity: '100% Min',
    ctcMinNum: 100,
    apparentDensity: '> 400 g/L',
    moisture: '3 – 5%',
    totalAsh: '2 – 3%',
    ballPanHardness: '96 – 97% Min',
    ph: '9 – 11',
    particleSizeDist: '+8: 5% Max | -30: 4% Max',
    idealApplication: 'Super activated carbon for high-capacity vapour phase & specialty capture',
  },
];

export const SERIES_MATRIX: SeriesGradeRow[] = [
  { product: 'ECO FRESH G800', series: 'Granular (G)', type: 'Coconut Base', iodine: 800, iodineLabel: '800 mg/g', apparentDensity: '> 0.500 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40 & 20×60 US Mesh' },
  { product: 'ECO FRESH G900', series: 'Granular (G)', type: 'Coconut Base', iodine: 900, iodineLabel: '900 mg/g', apparentDensity: '> 0.500 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40 & 20×60 US Mesh' },
  { product: 'ECO FRESH G1000', series: 'Granular (G)', type: 'Coconut Base', iodine: 1000, iodineLabel: '1000 mg/g', apparentDensity: '> 0.500 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40 & 20×60 US Mesh' },
  { product: 'ECO FRESH G1100', series: 'Granular (G)', type: 'Coconut Base', iodine: 1100, iodineLabel: '1100 mg/g', apparentDensity: '> 0.490 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40 & 20×60 US Mesh' },
  { product: 'ECO FRESH G1200', series: 'Granular (G)', type: 'Coconut Base', iodine: 1200, iodineLabel: '1200 mg/g', apparentDensity: '> 0.480 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40, 20×60, 30×60, 40×140, 50×100, 40×80, 80×200 & 80×325 US Mesh' },
  { product: 'ECO FRESH G1300', series: 'Granular (G)', type: 'Coconut Base', iodine: 1300, iodineLabel: '1300 mg/g', apparentDensity: '> 0.470 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40, 20×60, 30×60, 40×140, 50×100, 40×80, 80×200 & 80×325 US Mesh' },
  { product: 'ECO FRESH G1400', series: 'Granular (G)', type: 'Coconut Base', iodine: 1400, iodineLabel: '1400 mg/g', apparentDensity: '> 0.460 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40, 20×60, 30×60, 40×140, 50×100, 40×80, 80×200 & 80×325 US Mesh' },
  { product: 'ECO FRESH G1500', series: 'Granular (G)', type: 'Coconut Base', iodine: 1500, iodineLabel: '1500 mg/g', apparentDensity: '> 0.440 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40, 20×60, 30×60, 40×140, 50×100, 40×80, 80×200 & 80×325 US Mesh' },
  { product: 'ECO FRESH G1600', series: 'Granular (G)', type: 'Coconut Base', iodine: 1600, iodineLabel: '1600 mg/g', apparentDensity: '> 0.400 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40, 20×60, 30×60, 40×140, 50×100, 40×80, 80×200 & 80×325 US Mesh' },
  { product: 'ECO FRESH G1700', series: 'Granular (G)', type: 'Coconut Base', iodine: 1700, iodineLabel: '1700 mg/g', apparentDensity: '> 0.400 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40, 20×60, 30×60, 40×140, 50×100, 40×80, 80×200 & 80×325 US Mesh' },
  { product: 'ECO FRESH G1800', series: 'Granular (G)', type: 'Coconut Base', iodine: 1800, iodineLabel: '1800 mg/g', apparentDensity: '> 0.400 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40, 20×60, 30×60, 40×140, 50×100, 40×80, 80×200 & 80×325 US Mesh' },
  { product: 'ECO FRESH G1900', series: 'Granular (G)', type: 'Coconut Base (Super)', iodine: 1900, iodineLabel: '1900 mg/g', apparentDensity: '> 0.390 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40, 20×60, 30×60, 40×140, 50×100, 40×80, 80×200 & 80×325 US Mesh' },
  { product: 'ECO FRESH G2000', series: 'Granular (G)', type: 'Coconut Base (Super)', iodine: 2000, iodineLabel: '2000 mg/g', apparentDensity: '> 0.380 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40, 20×60, 30×60, 40×140, 50×100, 40×80, 80×200 & 80×325 US Mesh' },
  { product: 'ECO FRESH AW800', series: 'Acid Wash (AW)', type: 'Coconut Base / Acid Wash', iodine: 800, iodineLabel: '800 mg/g (pH 5–7)', apparentDensity: '> 0.500 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40 & 20×60 US Mesh', extraNote: 'Ash ≤ 1% Max' },
  { product: 'ECO FRESH AW900', series: 'Acid Wash (AW)', type: 'Coconut Base / Acid Wash', iodine: 900, iodineLabel: '900 mg/g (pH 5–7)', apparentDensity: '> 0.500 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40 & 20×60 US Mesh', extraNote: 'Ash ≤ 1% Max' },
  { product: 'ECO FRESH AW1000', series: 'Acid Wash (AW)', type: 'Coconut Base / Acid Wash', iodine: 1000, iodineLabel: '1000 mg/g (pH 5–7)', apparentDensity: '> 0.500 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40 & 20×60 US Mesh', extraNote: 'Ash ≤ 1% Max' },
  { product: 'ECO FRESH AW1100', series: 'Acid Wash (AW)', type: 'Coconut Base / Acid Wash', iodine: 1100, iodineLabel: '1100 mg/g (pH 5–7)', apparentDensity: '> 0.490 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40 & 20×60 US Mesh', extraNote: 'Ash ≤ 1% Max' },
  { product: 'ECO FRESH AW1200', series: 'Acid Wash (AW)', type: 'Coconut Base / Acid Wash', iodine: 1200, iodineLabel: '1200 mg/g (pH 4–7)', apparentDensity: '> 0.480 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30 & 12×40 US Mesh', extraNote: 'Ash ≤ 1% Max' },
  { product: 'ECO FRESH AW1300', series: 'Acid Wash (AW)', type: 'Coconut Base / Acid Wash', iodine: 1300, iodineLabel: '1300 mg/g (pH 4–7)', apparentDensity: '> 0.470 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30 & 12×40 US Mesh', extraNote: 'Ash ≤ 1% Max' },
  { product: 'ECO FRESH AW1400', series: 'Acid Wash (AW)', type: 'Coconut Base / Acid Wash', iodine: 1400, iodineLabel: '1400 mg/g (pH 4–7)', apparentDensity: '> 0.460 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30 & 12×40 US Mesh', extraNote: 'Ash ≤ 1% Max' },
  { product: 'ECO FRESH AW1500', series: 'Acid Wash (AW)', type: 'Coconut Base / Acid Wash', iodine: 1500, iodineLabel: '1500 mg/g (pH 4–7)', apparentDensity: '> 0.440 g/mL', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30 & 12×40 US Mesh', extraNote: 'Ash ≤ 1% Max' },
  { product: 'ECO FRESH PAC 1000', series: 'Powdered (PAC)', type: 'Coconut Base / Acid Wash', iodine: 1000, iodineLabel: '1000 IV / MBV 220', apparentDensity: '400 – 550 g/L', meshSizes: '30×100, 40×140, 50×200, 60×200, 60×325, 80×325, 60×400 & -200 US Mesh' },
  { product: 'ECO FRESH PAC 1100', series: 'Powdered (PAC)', type: 'Coconut Base / Acid Wash', iodine: 1100, iodineLabel: '1100 IV / MBV 220', apparentDensity: '450 – 550 g/L', meshSizes: '30×100, 40×140, 50×200, 60×200, 60×325, 80×325, 60×400 & -200 US Mesh' },
  { product: 'ECO FRESH IMC 1000', series: 'Impregnated (IMC)', type: 'Coconut Base / Acid Wash', iodine: 1000, iodineLabel: '900 – 1100 IV', apparentDensity: 'Custom by load', meshSizes: '4×8, 6×12, 6×16, 8×16, 8×30, 12×40 & 20×60 US Mesh', extraNote: 'Loading Chemical: KI + KOH, Phosphoric Acid, or NaOH' },
];

export const SIEVE_CONVERSIONS: SieveEntry[] = [
  { sieve: '1/4"', mm: '6.30' },
  { sieve: '4', mm: '4.75' },
  { sieve: '6', mm: '3.35' },
  { sieve: '7', mm: '2.80' },
  { sieve: '8', mm: '2.36' },
  { sieve: '10', mm: '2.00' },
  { sieve: '12', mm: '1.70' },
  { sieve: '14', mm: '1.40' },
  { sieve: '16', mm: '1.18' },
  { sieve: '18', mm: '1.00' },
  { sieve: '20', mm: '0.85' },
  { sieve: '25', mm: '0.71' },
  { sieve: '30', mm: '0.60' },
  { sieve: '35', mm: '0.50' },
  { sieve: '40', mm: '0.425' },
  { sieve: '50', mm: '0.30' },
  { sieve: '60', mm: '0.25' },
  { sieve: '70', mm: '0.212' },
  { sieve: '80', mm: '0.180' },
  { sieve: '100', mm: '0.150' },
  { sieve: '200', mm: '0.075' },
  { sieve: '325', mm: '0.045' },
];

export const QUALITY_PARAMETERS: QualityParameter[] = [
  { no: 1, parameter: 'Particle Size Distribution', unit: '%', method: 'ASTM D 2862' },
  { no: 2, parameter: 'Apparent Density', unit: 'g/L', method: 'ASTM D 2854' },
  { no: 3, parameter: 'Moisture Content', unit: '%', method: 'ASTM D 2867' },
  { no: 4, parameter: 'CTC Adsorption Activity', unit: '%', method: 'ASTM D 3467' },
  { no: 5, parameter: 'Total Ash Content', unit: '%', method: 'ASTM D 2866' },
  { no: 6, parameter: 'Ball Pan Hardness Number', unit: '%', method: 'ASTM D 3802' },
  { no: 7, parameter: 'Iodine Number', unit: 'mg/g', method: 'ASTM D 4607' },
  { no: 8, parameter: 'pH Value', unit: 'pH', method: 'ASTM D 3838' },
  { no: 9, parameter: 'Attrition Loss', unit: '%', method: 'ASTM D 4058' },
  { no: 10, parameter: 'Benzene Adsorption', unit: '%', method: 'JIS K 1474-1991' },
  { no: 11, parameter: 'Butane Activity', unit: '%', method: 'ASTM D 2742' },
  { no: 12, parameter: 'Dust Content', unit: 'Number', method: 'Speakman Method' },
  { no: 13, parameter: 'Chlorides', unit: 'PPM', method: 'JIS Method' },
  { no: 14, parameter: 'Iron Content', unit: 'PPM', method: 'JIS K 1474-1991' },
  { no: 15, parameter: 'Mean Particle Diameter', unit: 'mm', method: 'ASTM D 2862' },
  { no: 16, parameter: 'Platelets Content', unit: '%', method: 'JIS Method' },
  { no: 17, parameter: 'Methylene Blue Value', unit: 'mg/g', method: 'IS 180:77' },
  { no: 18, parameter: 'Volatile Matter', unit: '%', method: 'ASTM D 5832' },
  { no: 19, parameter: 'Water Soluble Matter', unit: '%', method: 'ASTM D 5029' },
  { no: 20, parameter: 'Abrasion Loss Test', unit: '%', method: 'JIS Method' },
];

export const APPLICATION_VERTICALS: ApplicationVertical[] = [
  {
    id: 'water',
    name: 'Water Treatment',
    phase: 'Liquid Phase',
    summary:
      'Engineered for municipal drinking water, industrial effluent, sewage treatment, desalination pre-treatment, breweries, and swimming pools. Removes dissolved organic contaminants, chlorine, chloramines, THMs, and taste/odour compounds. Available in standard and ultra-low-ash Acid-Washed (≤1% Ash, pH 6–8) grades.',
    image: PDF_IMAGES.appWater,
    imageAlt: 'Industrial water filtration plant, carbon cartridges, and purified water from brochure',
    imageFit: 'contain',
    highlights: [
      'NSF/ANSI/CAN 61 certified potable water compliance',
      'Standard (pH 9–11, 3–5% Ash) & Acid-Washed (pH 6–8, 1% Max Ash)',
      'High 98% Ball Pan Hardness for extended backwash cycles',
    ],
    specTitle: 'Specification Details of Coconut Shell Activated Carbon for Water Treatment',
    appearance: 'Black Granules',
    meshRange: '6×16 | 8×12 | 8×16 | 8×20 | 8×30 | 12×30 | 12×40 | 16×32 | 16×40 | 18×40 | 35×70 | 80×325',
    columns: ['800 IV', '900 IV', '1000 IV', '1100 IV', '1200 IV', '1300 IV'],
    rows: [
      { label: 'pH', values: ['9 to 11', '9 to 11', '9 to 11', '9 to 11', '9 to 11', '9 to 11'] },
      { label: 'Moisture', values: ['5%', '5%', '5%', '5%', '5%', '5%'] },
      { label: 'Apparent Density (g/mL)', values: ['> 0.520', '> 0.510', '> 0.500', '> 0.490', '> 0.480', '> 0.470'] },
      { label: 'Ball Pan Hardness', values: ['98', '98', '98', '98', '98', '98'] },
      { label: 'Ash Content', values: ['3–5% Max', '3–5% Max', '3–5% Max', '3–5% Max', '3–5% Max', '3–5% Max'] },
    ],
    secondarySpec: {
      title: 'Specification Details of Coconut Shell Activated Carbon for Acid Wash',
      appearance: 'Black Granules Acid Wash',
      meshRange: '8×16 | 8×30 | 12×30 | 12×40 / AW',
      columns: ['800 IV', '900 IV', '1000 IV', '1100 IV', '1200 IV', '1300 IV'],
      rows: [
        { label: 'pH', values: ['6 to 8', '6 to 8', '6 to 8', '6 to 8', '6 to 8', '6 to 8'] },
        { label: 'Moisture', values: ['5%', '5%', '5%', '5%', '5%', '5%'] },
        { label: 'Apparent Density (g/mL)', values: ['> 0.520', '> 0.510', '> 0.500', '> 0.490', '> 0.480', '> 0.470'] },
        { label: 'Ball Pan Hardness', values: ['98', '98', '98', '98', '98', '98'] },
        { label: 'Ash Content', values: ['1% Max', '1% Max', '1% Max', '1% Max', '1% Max', '1% Max'] },
      ],
    },
  },
  {
    id: 'air-gas',
    name: 'Air & Gas Treatment',
    phase: 'Vapour Phase',
    summary:
      'Captures volatile organic compounds (VOCs), industrial solvents, mercaptans, and toxic exhaust pollutants across petrochemical plants, landfill gas, HVAC systems, and EN 14387 respirators. Selective chemical impregnation (KI, KOH, NaOH, Phosphoric Acid) targets H₂S, ammonia, and acid gases.',
    image: PDF_IMAGES.appAirGas,
    imageAlt: 'Industrial respirator mask, honeycomb carbon filter panels, and vapour treatment systems from brochure',
    imageFit: 'contain',
    highlights: [
      'High CTC adsorption activity from 70% to 110% Min',
      'Coarse low-pressure-drop granular & extruded meshes (3×6 to 12×20)',
      'Custom chemical impregnation for selective acid/alkaline gas scrubbing',
    ],
    specTitle: 'Coconut Shell Activated Carbon — Odour Control & Vapour Phase',
    appearance: 'Black Granules / Extruded Pellets',
    meshRange: '3×6 · 4×8 · 8×14 · 8×16 · 10×20 · 12×20 US Mesh',
    columns: ['CTC 70', 'CTC 80', 'CTC 90', 'CTC 100', 'CTC 110'],
    rows: [
      { label: 'Iodine Adsorption', values: ['1200 IV', '1300 IV', '1450 IV', '1600 IV', '1700 IV'] },
      { label: 'pH Value', values: ['9 – 11', '9 – 11', '9 – 11', '9 – 11', '9 – 11'] },
      { label: 'Moisture', values: ['5% Max', '5% Max', '5% Max', '5% Max', '5% Max'] },
      { label: 'Apparent Density (g/mL)', values: ['> 0.460', '> 0.450', '> 0.440', '> 0.400', '> 0.390'] },
      { label: 'Ball Pan Hardness', values: ['98% Min', '97% Min', '97% Min', '95% Min', '94% Min'] },
      { label: 'Ash Content', values: ['5% Max', '5% Max', '5% Max', '5% Max', '5% Max'] },
    ],
  },
  {
    id: 'gold',
    name: 'Gold Recovery (CIL / CIP)',
    phase: 'Liquid Phase',
    summary:
      'Purpose-built metallurgical carbon for Carbon-in-Leach (CIL) and Carbon-in-Pulp (CIP) gold recovery circuits. Combines rapid gold-cyanide complex adsorption kinetics with extreme attrition resistance (≤2% loss) and ultra-low platelet content (≤5%) to prevent gold loss in fine carbon.',
    image: PDF_IMAGES.appGoldNuggets,
    secondaryImage: PDF_IMAGES.appGoldBars,
    imageAlt: 'Gold nuggets on black granular activated carbon and recovered gold bullion bars from brochure',
    imageFit: 'cover',
    highlights: [
      '99% Ball Pan Hardness — minimizes gold-bearing fines in agitated slurry',
      'Strict Platelets Content ≤ 5% Max & Attrition Loss ≤ 2% Max',
      'Narrow 6×12 & 8×16 Gold Carbon screening for clean elution recovery',
    ],
    specTitle: 'Coconut Shell Activated Carbon — Gold Purification',
    appearance: 'Black Granules Gold Carbon',
    meshRange: '6×12 · 8×16 Gold Carbon US Mesh',
    columns: ['CTC 50', 'CTC 55', 'CTC 60'],
    rows: [
      { label: 'Iodine Adsorption', values: ['1000 IV', '1050 IV', '1100 IV'] },
      { label: 'Apparent Density (g/mL)', values: ['> 0.510', '> 0.500', '> 0.490'] },
      { label: 'Ball Pan Hardness', values: ['99%', '99%', '99%'] },
      { label: 'Platelets Content', values: ['5% Max', '5% Max', '5% Max'] },
      { label: 'Attrition Loss', values: ['2% Max', '2% Max', '2% Max'] },
      { label: 'Ash Content', values: ['3% Max', '3% Max', '3% Max'] },
    ],
  },
  {
    id: 'super',
    name: 'Super Activated Carbon',
    phase: 'Dual Phase',
    summary:
      'Produced from selected high-temperature coconut shell charcoal via specialized carbonization, extended activation, precision grinding, and classification. Achieves up to 150 CTC and >2,000 mg/g Iodine with >1,000 m²/g specific surface area for energy storage, supercapacitors, battery electrodes, and ultra-high-spec industrial capture.',
    image: PDF_IMAGES.appSuperChip,
    secondaryImage: PDF_IMAGES.appSuperBatteries,
    imageAlt: 'High-specification electronics, battery modules, and supercapacitor packs from brochure',
    imageFit: 'cover',
    highlights: [
      'Powerful specific surface area (SSA > 1,000 m²/gm)',
      'Electrical conductivity (0.4 Ω·cm), high activation',
      'Easy to disperse',
      'Powerful iodine adsorption (adsorption capability > 1,000 mgm/gm)',
      'Methylene blue number > 240 mgm/gm',
      'Negative-ions concentration 7,150 / cm³',
      'Far infrared emission rate 91%',
      'Iodine Number 1,600 – 1,800 mgm/gm (up to 150 CTC / > 2,000 Iodine available)',
    ],
    specTitle: 'Specification Details of Coconut Shell Activated Carbon for Super Activated Carbon',
    appearance: 'Black Granules',
    meshRange: '4×8 | 8×16 | 10×20 | 20×40 | 30×60 | 80×200',
    columns: ['CTC 80', 'CTC 85', 'CTC 90', 'CTC 95', 'CTC 100', 'CTC 105', 'CTC 110'],
    rows: [
      { label: 'Iodine Adsorption', values: ['1300 IV', '1350 IV', '1400 IV', '1450 IV', '1600 IV', '1650 IV', '1700 IV'] },
      { label: 'pH', values: ['9 to 11', '9 to 11', '9 to 11', '9 to 11', '9 to 11', '9 to 11', '9 to 11'] },
      { label: 'Moisture', values: ['5%', '5%', '5%', '5%', '5%', '5%', '5%'] },
      { label: 'Apparent Density (g/mL)', values: ['> 0.460', '> 0.450', '> 0.440', '> 0.430', '> 0.410', '> 0.400', '> 0.380'] },
      { label: 'Ball Pan Hardness', values: ['98', '97', '97', '96', '95', '95', '95'] },
      { label: 'Ash Content', values: ['5% Max', '5% Max', '5% Max', '5% Max', '5% Max', '5% Max', '5% Max'] },
    ],
  },
  {
    id: 'cigarette',
    name: 'Cigarette Filter Media',
    phase: 'Vapour Phase',
    summary:
      'Precision-sieved fine coconut shell granules formulated for dual and cavity cigarette filters. Selectively adsorbs vapour-phase organic compounds from smoke aerosol while maintaining consistent draw resistance, low dust content, and controlled flavour profile.',
    image: PDF_IMAGES.appCigarette,
    imageAlt: 'Cutaway activated carbon cigarette filter diagram from brochure',
    imageFit: 'contain',
    highlights: [
      'Precision fine mesh sizing: 20×40, 20×70, 30×60, 30×70, 35×70',
      'High hardness (97–98%) prevents dusting during high-speed filter tipping',
      'Strict ≤ 3% Max Ash & consistent apparent density for metered dosing',
    ],
    specTitle: 'Coconut Shell Activated Carbon — Cigarette Filter Grades',
    appearance: 'Black Granules Cigarette Filter',
    meshRange: '20×40 · 20×70 · 30×60 · 30×70 · 35×70 US Mesh',
    columns: ['CTC 50', 'CTC 55', 'CTC 60', 'CTC 80'],
    rows: [
      { label: 'Iodine Adsorption', values: ['> 1000 IV', '> 1050 IV', '> 1100 IV', '> 1350 IV'] },
      { label: 'pH Value', values: ['9 – 11', '9 – 11', '9 – 11', '9 – 11'] },
      { label: 'Apparent Density (g/mL)', values: ['> 0.500', '> 0.495', '> 0.490', '> 0.470'] },
      { label: 'Ball Pan Hardness', values: ['98%', '98%', '98%', '97%'] },
      { label: 'Ash Content', values: ['3% Max', '3% Max', '3% Max', '3% Max'] },
    ],
  },
];

export const EXPORT_SERVICES = [
  {
    num: '01',
    title: 'Raw Material Sourcing',
    detail: 'Direct coordination with established raw material suppliers across India for coconut shell, coal, and wood carbon bases.',
  },
  {
    num: '02',
    title: 'Customized Contract Manufacturing',
    detail: 'Order-based production as per buyer-approved specifications, mesh sizes, grades, and performance parameters.',
  },
  {
    num: '03',
    title: 'Manufacturing Supervision',
    detail: 'Production monitoring and verification of compliance with agreed technical and commercial requirements.',
  },
  {
    num: '04',
    title: 'Quality Assurance & Laboratory Testing',
    detail: 'Pre-production samples, batch-wise testing, and Certificate of Analysis (COA). Third-party inspection on request.',
  },
  {
    num: '05',
    title: 'Customized Packaging & Private Labelling',
    detail: 'Packaging in bags, bulk bags, or jumbo bags with buyer branding and export-compliant marking.',
  },
  {
    num: '06',
    title: 'Inland Transportation & Port Logistics',
    detail: 'Transportation to Indian port, container booking, and export cargo handling.',
  },
  {
    num: '07',
    title: 'Export Documentation & Customs Clearance',
    detail: 'Commercial invoice, packing list, Certificate of Origin, COA, SDS, and customs clearance through authorized brokers.',
  },
  {
    num: '08',
    title: 'International Freight & Shipping',
    detail: 'Coordination of ocean freight, FOB and CIF supply, marine cargo insurance (under CIF), and shipment tracking.',
  },
  {
    num: '09',
    title: 'Dedicated Buyer Support',
    detail: 'Single point of contact in India, transparent communication, regular order updates, and post-shipment support.',
  },
];

export const ABOUT_DATA = {
  headline: 'Your trusted Indian partner for activated carbon manufacturing, sourcing & global supply.',
  motto: 'Right Quality at the Right Time',
  paragraphs: [
    'Square Route Activated Carbon provides comprehensive activated carbon sourcing, contract manufacturing, quality assurance, and international export solutions to buyers across the globe.',
    'Through our close association with raw material suppliers and manufacturing facilities in India (established since 2008 with extensive activated carbon R&D), we coordinate high-porosity, high-activity steam-activated carbon production tailored to your exact technical, industrial, and commercial requirements—reaching up to 150 CTC (above 2,000 Iodine) Super Carbon.',
    'From raw material selection and strict ASTM in-house QC testing to shipment at the agreed destination port, we manage the entire supply chain and provide a reliable single point of contact in India.',
  ],
};

export const VALUE_PROPOSITIONS = [
  'Sourcing & contract manufacturing from trusted Indian partners',
  'Strict quality assurance & batch-wise ASTM laboratory testing',
  'Customized packaging & private labelling',
  'Complete export documentation & logistics management',
  'Flexible FOB and CIF international supply',
  'Single point of contact in India',
];

export const WHY_CHOOSE_US = [
  {
    num: '01',
    title: 'Direct Manufacturing Network',
    detail: 'Close association with raw material suppliers and manufacturing facilities for efficient and competitive supply.',
  },
  {
    num: '02',
    title: 'Manufactured to Your Requirements',
    detail: 'Order-based production strictly matched to your technical specifications, mesh sizes, and grades.',
  },
  {
    num: '03',
    title: 'Your Local Representative in India',
    detail: 'No need to travel to India — we manage manufacturers, packaging, customs, and logistics on your behalf.',
  },
  {
    num: '04',
    title: 'Quality-Focused Procurement',
    detail: 'Manufacturing supervision, batch-wise ASTM testing, COA verification, and pre-shipment inspection.',
  },
  {
    num: '05',
    title: 'Competitive & Transparent Pricing',
    detail: 'Access to multiple vetted manufacturing units across India for optimal pricing and consistent quality.',
  },
  {
    num: '06',
    title: 'International Business Communication',
    detail: 'We bridge commercial, technical, and operational gaps between Indian manufacturers and global buyers.',
  },
  {
    num: '07',
    title: 'End-to-End Export Management',
    detail: 'Complete coordination from sourcing and manufacturing to packaging, customs clearance, and ocean freight.',
  },
  {
    num: '08',
    title: 'Long-Term Business Partnerships',
    detail: 'Building sustainable, transparent, and mutually beneficial global supply relationships.',
  },
];

export const GAC_DEFINITION =
  'Granular Activated Carbon (GAC) is carbon in granular form produced from carbonaceous materials such as coconut shells or coal. During steam activation, controlled heat burns off selected coconut shell charcoal to create an extensive network of microscopic pores capable of trapping contaminant molecules in water or air. While most organic and inorganic contaminants are adsorbed effectively by GAC, excessively small organic molecules such as Vinyl Chloride, Chloromethane, and Chloroethane can pass through carbon micropores and require specialized treatment considerations.';

export const TYPICAL_SPECS_OVERVIEW = [
  { parameter: 'Iodine Number', spec: 'mg/g (800 – 2,000+ mg/g by grade)' },
  { parameter: 'BET Surface Area', spec: 'm²/g (> 1,000 m²/g for Super Carbon)' },
  { parameter: 'Particle Size', spec: 'Mesh / mm (4×8 to 325 US Mesh; 1.5–4.0 mm pellets)' },
  { parameter: 'Moisture Content', spec: '% (3 – 5% Max)' },
  { parameter: 'Ash Content', spec: '% (≤ 1% Max Acid Wash · 2–5% Max Standard)' },
  { parameter: 'Hardness (Ball Pan)', spec: '% (94% – 99% Min)' },
  { parameter: 'Apparent Density', spec: 'g/cm³ (0.380 – 0.540+ g/cm³)' },
  { parameter: 'pH Value', spec: 'pH (9 – 11 Standard · 4 – 8 Acid Wash)' },
  { parameter: 'CTC Activity', spec: '% (40% – 150% Min)' },
  { parameter: 'Methylene Blue Adsorption', spec: 'mg/g (> 220 – 240+ mg/g)' },
  { parameter: 'Water-Soluble Ash', spec: '% (Tested per ASTM D 5029)' },
  { parameter: 'Raw Material', spec: 'Coconut Shell / Coal / Wood' },
  { parameter: 'Packaging', spec: 'Customized (e.g., 25 kg bags, 500 kg / 1,000 kg jumbo bags)' },
  { parameter: 'Minimum Order Quantity (MOQ)', spec: 'As agreed' },
  { parameter: 'Delivery Terms', spec: 'FOB / CIF' },
];

export const VAPOUR_PHASE_MATRIX = [
  {
    product: 'ECO FRESH G900–1000',
    industry: 'Solvent Recovery',
    description: 'Recovery of solvents to optimize economic processes and control vapour emissions',
    typicalUse: 'Acetate fibre, pharma (Methylene chloride), film coating, magnetic tape, etc.',
  },
  {
    product: 'ECO FRESH G900–1000',
    industry: 'Carbon Dioxide (CO₂)',
    description: 'Purification of CO₂ from fermentation processes',
    typicalUse: 'Absorption of alcohols, amines, and mercaptans',
  },
  {
    product: 'ECO FRESH – IMC',
    industry: 'Industrial Respirators',
    description: 'Absorption of organic vapours',
    typicalUse: 'To meet EN 14387 standards — Type A respirators',
  },
  {
    product: 'ECO FRESH – IMC',
    industry: 'Waste Disposal',
    description: 'Disposal of domestic, chemical, and clinical wastes by high-temperature incineration',
    typicalUse: 'Removal of heavy metals and dioxins from flue gases',
  },
  {
    product: 'ECO FRESH – PAC',
    industry: 'Cigarettes',
    description: 'Incorporation as powder or fine granules in filter tips',
    typicalUse: 'Extraction of harmful elements of cigarette smoke and taste/flavour control',
  },
  {
    product: 'ECO FRESH – IMC',
    industry: 'Air Conditioning & Refrigerating',
    description: 'Heating, ventilation, and air conditioning (HVAC)',
    typicalUse: 'Airports, motor vehicle cabins, offices, and laboratory fume cupboards',
  },
  {
    product: 'ECO FRESH – AW',
    industry: 'Composite Fibres',
    description: 'Impregnation of powdered carbon into foam/fibre substance',
    typicalUse: 'Air treatment panels, protective face masks, and respirators',
  },
];

export const LIQUID_PHASE_MATRIX = [
  {
    product: 'ECO FRESH G900–1000',
    industry: 'Potable Water',
    description: 'GAC & PAC – Acid Washed (AW)',
    typicalUse: 'Removal of dissolved organic contaminants, control of taste and odour problems',
  },
  {
    product: 'ECO FRESH G900–1000',
    industry: 'Soft Drinks & Breweries',
    description: 'Potable water treatment and chlorine sterilization',
    typicalUse: 'Chlorine removal, THM removal, and adsorption of organic contaminants',
  },
  {
    product: 'ECO FRESH GOLD CARB',
    industry: 'Gold Recovery',
    description: 'Operation of Carbon-in-Leach (CIL) and Carbon-in-Pulp (CIP)',
    typicalUse: 'Recovery of gold from tailings and when dissolved in sodium cyanide',
  },
  {
    product: 'ECO FRESH – AW',
    industry: 'Petrochemical',
    description: 'Recycling of steam condensate for boiler feed water',
    typicalUse: 'Removal of oil, hydrocarbons, and heavy metals from mother liquid',
  },
  {
    product: 'ECO FRESH G800',
    industry: 'Ground Water & Effluent Treatment',
    description: 'Industrial contamination of ground water reserves and wastewater treatment',
    typicalUse: 'Reduction of TOX, TOC, BOD, COD, and absorbable organic halogens',
  },
  {
    product: 'ECO FRESH – AW',
    industry: 'Swimming Pools',
    description: 'Ozone injections to remove organic pollutants',
    typicalUse: 'Removal of residual ozone and control of chloramines',
  },
];

export const PACKAGING_BULLETS = [
  '25 kg — HDPE Bags with moisture-barrier inner liner',
  '500 kg & 1,000 kg — HDPE Jumbo Bags (FIBC) with Safety Factor 5:1',
  'Wooden Pallet with heat treatment / ISPM 15 Method',
  'Full export-grade palletisation for container stability',
  'Jumbo Bags — Two bags fastened to a single pallet with four straps',
  '25 kg / 50 kg Bags — 500 kgs per pallet with protective shrink wrapping',
  'Labeling & private branding — customized as per customer requirements',
];

export const PROCESS_CHAIN_LABELS = [
  'Coconut Tree',
  'Tender Coconut',
  'Mature Coconut',
  'Coconut Shell',
  'Shell Charcoal',
  'Rotary Kiln Steam Activation',
  'Coconut Shell Activated Carbon',
  'Water · Cartridges · Gold · Gas Masks · Cabin Air Filters · Food & Beverage',
];

export const STEAM_PROCESS_STEPS = [
  { step: '01', name: 'Selected Coconut Shells', detail: 'Mature, dense tropical coconut shells sourced directly from South Indian growing belts.' },
  { step: '02', name: 'Controlled Carbonization', detail: 'Thermal conversion into low-volatile, high-fixed-carbon coconut shell charcoal.' },
  { step: '03', name: 'Rotary Kiln Steam Activation', detail: 'High-temperature steam reacts with charcoal to open a vast microporous network (800–2,000+ IV).' },
  { step: '04', name: 'Crushing, Screening & Treatment', detail: 'Precision US-mesh sizing, optional acid washing (≤1% ash), or chemical impregnation.' },
  { step: '05', name: 'ASTM QC Verification', detail: 'Every lot verified across 20 ASTM/JIS lab parameters before batch COA issuance.' },
  { step: '06', name: 'Export Palletisation & Dispatch', detail: 'Packed in HDPE bags or FIBC jumbo bags on ISPM 15 pallets for FOB/CIF container loading.' },
];

export const EXPORT_SUPPLY_STEPS = [
  { step: '01', name: 'Technical Spec & Quote', detail: 'Buyer shares target Iodine/CTC, mesh, quantity, and destination port; Square Route issues transparent FOB/CIF quote.' },
  { step: '02', name: 'Pre-Production Sample & Approval', detail: 'Laboratory sample dispatched for buyer evaluation alongside preliminary ASTM test report.' },
  { step: '03', name: 'Supervised Contract Production', detail: 'Raw material allocation and supervised manufacturing across vetted Indian partner kilns.' },
  { step: '04', name: 'Batch QC & Private Labelling', detail: 'Batch-wise COA & SDS issued; custom-printed 25 kg or 500/1000 kg jumbo bags palletized to ISPM 15.' },
  { step: '05', name: 'Indian Port & Customs Clearance', detail: 'Inland container transport, Certificate of Origin, export documentation, and customs brokerage.' },
  { step: '06', name: 'FOB / CIF Global Delivery', detail: 'Ocean freight execution with marine insurance (CIF) and live shipment updates through arrival.' },
];

export const PACKAGING_SPECS = [
  {
    format: '25 kg HDPE Laminated Bags',
    image: PDF_IMAGES.packagingBags,
    imageAlt: '25 kg coconut shell based activated carbon HDPE bags from brochure',
    details: 'Moisture-barrier inner liner, 20 bags (500 kg) per ISPM 15 heat-treated wooden pallet with full stretch/shrink wrapping.',
    useCase: 'Water treatment plants, distributor warehousing & cartridge OEMs',
  },
  {
    format: '500 kg & 1,000 kg Jumbo Bags (FIBC)',
    image: PDF_IMAGES.jumboBags,
    imageAlt: '500 kg and 1000 kg white HDPE FIBC jumbo bags from brochure',
    details: 'Heavy-duty HDPE bulk bags engineered to 5:1 Safety Factor; two 500 kg bags secured per pallet with four heavy-duty tension straps.',
    useCase: 'Gold mines (CIL/CIP), municipal filter change-outs & bulk industrial processors',
  },
  {
    format: 'ISPM 15 Wooden Pallets & Export Loading',
    image: PDF_IMAGES.palletizationTruck,
    imageAlt: 'Forklift loading shrink-wrapped palletized activated carbon into export container truck from brochure',
    details: 'Export-certified heat-treated wooden pallets with custom buyer branding, batch traceability codes, GHS/UN markings, and shrink wrapping.',
    useCase: 'Private-label distributors across Europe, North America, Japan & Australia',
  },
];

export const GLOBAL_MARKETS: MarketCountry[] = [
  { name: 'Germany', region: 'Europe', focus: 'Industrial filtration & chemical industries', isKeyTarget: true, coords: { x: 512, y: 158 } },
  { name: 'United Kingdom', region: 'Europe', focus: 'Filtration & municipal water treatment', isKeyTarget: true, coords: { x: 478, y: 152 } },
  { name: 'Netherlands', region: 'Europe', focus: 'European importers & bulk distributors', isKeyTarget: true, coords: { x: 496, y: 154 } },
  { name: 'France', region: 'Europe', focus: 'Potable water & vapour adsorption', coords: { x: 488, y: 175 } },
  { name: 'Italy', region: 'Europe', focus: 'Food, beverage & water purification', coords: { x: 520, y: 192 } },
  { name: 'Belgium', region: 'Europe', focus: 'Chemical processing & port distribution', coords: { x: 494, y: 162 } },
  { name: 'Finland', region: 'Europe', focus: 'Industrial water & air scrubbing', coords: { x: 545, y: 120 } },
  { name: 'Czech Republic', region: 'Europe', focus: 'Industrial filtration & manufacturing', coords: { x: 526, y: 165 } },

  { name: 'USA', region: 'Americas', focus: 'Water & air purification, industrial distributors', isKeyTarget: true, coords: { x: 205, y: 202 } },
  { name: 'Canada', region: 'Americas', focus: 'Water treatment, mining & environmental services', isKeyTarget: true, coords: { x: 215, y: 145 } },
  { name: 'Peru', region: 'Americas', focus: 'Gold mining (CIL / CIP recovery)', coords: { x: 274, y: 345 } },

  { name: 'UAE (Dubai)', region: 'Asia & Middle East', focus: 'Desalination & water treatment', isKeyTarget: true, coords: { x: 618, y: 248 } },
  { name: 'Saudi Arabia', region: 'Asia & Middle East', focus: 'Petrochemical industries & water treatment', isKeyTarget: true, coords: { x: 592, y: 252 } },
  { name: 'Japan', region: 'Asia & Middle East', focus: 'High-specification industrial & super carbon applications', isKeyTarget: true, coords: { x: 848, y: 208 } },
  { name: 'South Korea', region: 'Asia & Middle East', focus: 'High-purity electronics & water filtration', coords: { x: 816, y: 205 } },
  { name: 'Singapore', region: 'Asia & Middle East', focus: 'Regional chemical & water trading hub', coords: { x: 760, y: 318 } },
  { name: 'Qatar', region: 'Asia & Middle East', focus: 'Gas processing & desalination', coords: { x: 608, y: 246 } },
  { name: 'Israel', region: 'Asia & Middle East', focus: 'Desalination & agricultural water reuse', coords: { x: 566, y: 228 } },
  { name: 'Turkey', region: 'Asia & Middle East', focus: 'Industrial effluent & gold recovery', coords: { x: 562, y: 196 } },
  { name: 'Thailand', region: 'Asia & Middle East', focus: 'Beverage refining & water systems', coords: { x: 752, y: 280 } },
  { name: 'Malaysia', region: 'Asia & Middle East', focus: 'Oleochemical & water purification', coords: { x: 758, y: 308 } },
  { name: 'Taiwan', region: 'Asia & Middle East', focus: 'Ultrapure process water & VOC control', coords: { x: 805, y: 248 } },
  { name: 'Philippines', region: 'Asia & Middle East', focus: 'Municipal water & mining', coords: { x: 812, y: 286 } },
  { name: 'China', region: 'Asia & Middle East', focus: 'Super carbon & specialty industrial grades', coords: { x: 768, y: 215 } },
  { name: 'Russia', region: 'Asia & Middle East', focus: 'Industrial filtration, mining & chemical processing', coords: { x: 690, y: 128 } },
  { name: 'Kazakhstan', region: 'Asia & Middle East', focus: 'Metallurgical & gold recovery circuits', coords: { x: 642, y: 162 } },
  { name: 'Sri Lanka', region: 'Asia & Middle East', focus: 'Regional coconut carbon trade', coords: { x: 694, y: 300 } },

  { name: 'Australia', region: 'Africa & Oceania', focus: 'Gold mining & municipal water purification', isKeyTarget: true, coords: { x: 836, y: 392 } },
  { name: 'South Africa', region: 'Africa & Oceania', focus: 'Gold recovery (CIL/CIP) & mine water treatment', coords: { x: 545, y: 398 } },
  { name: 'Tanzania', region: 'Africa & Oceania', focus: 'Gold mining recovery operations', coords: { x: 572, y: 344 } },
];
