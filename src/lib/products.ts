// Centralized product catalog (mock data)
export type Category =
  | "Tractors"
  | "Rotavators"
  | "Ploughs"
  | "Trailers"
  | "Implements"
  | "Harvesters";

export const categories: Category[] = [
  "Tractors",
  "Rotavators",
  "Ploughs",
  "Trailers",
  "Implements",
  "Harvesters",
];

export interface Product {
  slug: string;
  name: string;
  category: Category;
  brand: string;
  shortDesc: string;
  description: string;
  // TODO: Replace with actual tractor/product image
  image: string;
  gallery: string[];
  specs: { label: string; value: string }[];
  features: string[];
}

export const products: Product[] = [
  {
    slug: "mahindra-novo-655-di",
    name: "Mahindra Novo 655 DI",
    category: "Tractors",
    brand: "Mahindra",
    shortDesc: "65 HP heavy-duty 4WD tractor built for demanding field operations.",
    description:
      "The Mahindra Novo 655 DI is a powerful 65 HP tractor engineered for heavy-duty agricultural and commercial applications. With its advanced transmission and superior fuel efficiency, it delivers exceptional performance across all terrains.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1000&q=80",
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1000&q=80",
      "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1000&q=80",
    ],
    specs: [
      { label: "Engine Power", value: "65 HP" },
      { label: "Cylinders", value: "4" },
      { label: "Transmission", value: "Synchromesh" },
      { label: "Drive", value: "4WD" },
      { label: "Lifting Capacity", value: "2200 kg" },
      { label: "Fuel Tank", value: "70 L" },
    ],
    features: [
      "4WD power steering",
      "ISO certified cabin",
      "Heavy-duty hydraulics",
      "Export ready packing",
    ],
  },
  {
    slug: "john-deere-5050d",
    name: "John Deere 5050D",
    category: "Tractors",
    brand: "John Deere",
    shortDesc: "50 HP versatile tractor with proven reliability and global support.",
    description:
      "John Deere 5050D combines smart design with rugged performance. Ideal for medium to large farms, it offers superior pulling power and excellent fuel economy for daily field work.",
    image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=1000&q=80",
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1000&q=80",
    ],
    specs: [
      { label: "Engine Power", value: "50 HP" },
      { label: "Cylinders", value: "3" },
      { label: "Transmission", value: "Collarshift" },
      { label: "Drive", value: "2WD / 4WD" },
      { label: "Lifting Capacity", value: "1800 kg" },
    ],
    features: [
      "Reliable 3-cylinder engine",
      "Wide variety of implements",
      "Easy maintenance",
      "Global service network",
    ],
  },
  {
    slug: "sonalika-di-745-iii",
    name: "Sonalika DI 745 III",
    category: "Tractors",
    brand: "Sonalika",
    shortDesc: "47 HP economical workhorse for smallholder farms.",
    description:
      "The Sonalika DI 745 III delivers powerful performance at a competitive price, making it a top choice for export markets that demand reliability without compromise.",
    image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1000&q=80"],
    specs: [
      { label: "Engine Power", value: "47 HP" },
      { label: "Cylinders", value: "3" },
      { label: "Drive", value: "2WD" },
      { label: "Lifting Capacity", value: "1800 kg" },
    ],
    features: [
      "Fuel efficient",
      "Low operating cost",
      "Sturdy build",
      "Wide implement compatibility",
    ],
  },
  {
    slug: "kubota-mu-4501",
    name: "Kubota MU 4501",
    category: "Tractors",
    brand: "Kubota",
    shortDesc: "45 HP compact tractor with Japanese precision engineering.",
    description:
      "Kubota MU 4501 brings Japanese build quality to global farms. Compact, agile, and incredibly fuel-efficient, perfect for orchards and row-crop operations.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1000&q=80"],
    specs: [
      { label: "Engine Power", value: "45 HP" },
      { label: "Cylinders", value: "4" },
      { label: "Drive", value: "2WD / 4WD" },
      { label: "Lifting Capacity", value: "1640 kg" },
    ],
    features: [
      "Compact design",
      "Japanese reliability",
      "Smooth hydraulics",
      "Low noise operation",
    ],
  },
  {
    slug: "maschio-gaspardo-rotavator",
    name: "Maschio Gaspardo Rotavator",
    category: "Rotavators",
    brand: "Maschio Gaspardo",
    shortDesc: "Heavy-duty Italian rotavator for fast and uniform seed bed preparation.",
    description:
      "Maschio Gaspardo rotavators are engineered in Italy for professional farmers. They deliver superior soil pulverization, durability, and a perfect seed bed in a single pass.",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1000&q=80"],
    specs: [
      { label: "Working Width", value: "1.8 – 3.0 m" },
      { label: "Power Required", value: "45 – 90 HP" },
      { label: "Blades", value: "C-type, hardened steel" },
      { label: "Gearbox", value: "Heavy-duty cast iron" },
    ],
    features: ["Italian build quality", "Long blade life", "Multiple working widths", "PTO driven"],
  },
  {
    slug: "maschio-gaspardo-power-harrow",
    name: "Maschio Gaspardo Power Harrow",
    category: "Rotavators",
    brand: "Maschio Gaspardo",
    shortDesc: "Precision power harrow for perfect seed bed in one pass.",
    description:
      "The Maschio Gaspardo Power Harrow delivers uniform soil preparation across all conditions, with a robust gearbox and replaceable tines for long service life.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000&q=80"],
    specs: [
      { label: "Working Width", value: "2.5 – 4.0 m" },
      { label: "Power Required", value: "60 – 120 HP" },
      { label: "Tines", value: "Quick-change system" },
    ],
    features: ["Even soil mixing", "Reduced fuel consumption", "Quick-change tines"],
  },
  {
    slug: "heavy-disc-plough",
    name: "Heavy Disc Plough",
    category: "Ploughs",
    brand: "AgroTech",
    shortDesc: "Mounted disc plough for tough, dry and root-infested soils.",
    description:
      "Built for heavy-duty primary tillage. Concave hardened steel discs cut through residue and turn the soil cleanly for the next crop cycle.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1000&q=80"],
    specs: [
      { label: "Discs", value: "3 / 4 disc options" },
      { label: "Disc Diameter", value: "660 mm" },
      { label: "Power Required", value: "50 – 75 HP" },
    ],
    features: ["Hardened steel discs", "Adjustable disc angle", "Mounted 3-point linkage"],
  },
  {
    slug: "reversible-mb-plough",
    name: "Reversible MB Plough",
    category: "Ploughs",
    brand: "AgroTech",
    shortDesc: "Hydraulic reversible mouldboard plough for clean inversion.",
    description:
      "The reversible mouldboard plough offers fast headland turning and uniform field finish, ideal for export markets where soil quality is paramount.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1000&q=80"],
    specs: [
      { label: "Furrows", value: "2 / 3" },
      { label: "Power Required", value: "55 – 90 HP" },
      { label: "Reversing", value: "Hydraulic" },
    ],
    features: ["Hydraulic turnover", "Adjustable furrow width", "Heat-treated shares"],
  },
  {
    slug: "tractor-trailer-6-ton",
    name: "Tractor Trailer 6 Ton",
    category: "Trailers",
    brand: "AgroTech",
    shortDesc: "Heavy-duty 6-ton hydraulic tipping trailer.",
    description:
      "Tandem-axle hydraulic tipping trailer with reinforced steel body and high ground clearance, built for heavy farm and construction haulage.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1000&q=80"],
    specs: [
      { label: "Capacity", value: "6 Ton" },
      { label: "Axle", value: "Tandem" },
      { label: "Tipping", value: "Hydraulic 3-way" },
    ],
    features: ["Reinforced body", "Hydraulic tipping", "Heavy-duty leaf spring suspension"],
  },
  {
    slug: "round-baler",
    name: "Round Baler",
    category: "Harvesters",
    brand: "Maschio Gaspardo",
    shortDesc: "Compact round baler for hay, straw and silage.",
    description:
      "High-throughput round baler with reliable pickup and consistent bale density. Ideal for medium-sized livestock and forage operations.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1000&q=80"],
    specs: [
      { label: "Bale Diameter", value: "1.2 m" },
      { label: "Power Required", value: "50+ HP" },
    ],
    features: ["Wide pickup", "Consistent bale density", "Low maintenance"],
  },
  {
    slug: "cultivator-9-tyne",
    name: "Cultivator 9-Tyne",
    category: "Implements",
    brand: "AgroTech",
    shortDesc: "Rigid 9-tyne cultivator for secondary tillage.",
    description:
      "Strong rigid cultivator with 9 spring-loaded tynes for fast secondary tillage and weed control across all field conditions.",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1000&q=80"],
    specs: [
      { label: "Tynes", value: "9" },
      { label: "Working Width", value: "2.0 m" },
      { label: "Power Required", value: "35 – 55 HP" },
    ],
    features: ["Spring-loaded tynes", "Strong frame", "Reversible shovels"],
  },
  {
    slug: "seed-drill-11-row",
    name: "Seed Drill 11-Row",
    category: "Implements",
    brand: "AgroTech",
    shortDesc: "11-row seed-cum-fertilizer drill for precise sowing.",
    description:
      "Precision seed drill with adjustable row spacing and fluted feed rollers — perfect for wheat, barley, soybean and other cereal crops.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1000&q=80"],
    specs: [
      { label: "Rows", value: "11" },
      { label: "Row Spacing", value: "Adjustable" },
      { label: "Power Required", value: "35 – 50 HP" },
    ],
    features: ["Fluted feed rollers", "Adjustable depth", "Seed + fertilizer placement"],
  },
];

// Sort with Tractors first, then keep declaration order within group
export const sortedProducts = [...products].sort((a, b) => {
  if (a.category === "Tractors" && b.category !== "Tractors") return -1;
  if (a.category !== "Tractors" && b.category === "Tractors") return 1;
  return 0;
});

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
