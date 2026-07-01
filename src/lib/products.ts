export type Category =
  | "Excavators"
  | "Backhoe / Wheel Loader"
  | "Tractors | Attachments"
  | "Skid Steer"
  | "Generators / Engine"
  | "Motor Graders"
  | "Soil Compactors"
  | "Mini Excavators"
  | "Trucks";

export type SubModel = {
  name: string;
  specifications: Record<string, string | number>;
  idealFor?: string;
};

export type Product = {
  slug: string;
  name: string;
  fullTitle: string;
  model?: string;
  brand: string;
  hp?: number;
  category: Category;
  image: string;
  shortDesc: string;
  description?: string;
  idealFor?: string;
  features?: string[];
  specifications?: Record<string, string | number>;
  subModels?: SubModel[];
};

export const categories: Category[] = [
  "Tractors | Attachments",
  "Excavators",
  "Backhoe / Wheel Loader",
  "Skid Steer",
  "Soil Compactors",
  "Mini Excavators",
  "Trucks",
  "Motor Graders",
  "Generators / Engine",
];

export const products: Product[] = [
  // ─── Excavators ────────────────────────────────────────────────────────────
  {
    slug: "cat-323d3",
    name: "Caterpillar 323D3",
    fullTitle: "Brand new Caterpillar 323D3",
    model: "Caterpillar 323D3 Hydraulic Excavator",
    brand: "Caterpillar",
    category: "Excavators",
    image: "/products/cat-323d3.jpg",
    shortDesc:
      "Powerful medium excavator built for high productivity, greater efficiency, and lower operating cost.",
    description:
      "A powerful medium-excavator built for high productivity, greater efficiency, and lower operating cost.",
    features: [
      "Efficient electro-hydraulic system",
      "Fuel-saving eco mode",
      "Heavy-duty structure & comfortable cab",
    ],
    specifications: {
      Engine: "Cat C7.1 turbocharged diesel (~142 HP / 106 kW)",
      "Operating Weight": "~22,600 kg",
      "Max Digging Depth": "~6,300 mm",
      "Reach at Ground Level": "~9,470 mm",
      "Bucket Capacity": "~1.20 m³ severe-duty",
      "Hydraulic Flow": "~429 L/min",
    },
  },
  {
    slug: "cat-320gc",
    name: "Caterpillar 320GC",
    fullTitle: "Brand new Caterpillar 320GC",
    model: "Caterpillar 320GC",
    brand: "Caterpillar",
    category: "Excavators",
    image: "/products/cat-320gc.jpg",
    shortDesc:
      "Reliable medium excavator optimized for general digging, loading, and site work with excellent fuel efficiency.",
    description:
      "Reliable medium excavator optimized for general digging, loading, and site work with good fuel efficiency and lower maintenance cost.",
    features: [
      "Efficient electro-hydraulic system",
      "Fuel-saving modes",
      "Durable medium excavator design",
    ],
    specifications: {
      Engine: "Cat® C4.4 turbo diesel (~143–146 HP / ~107–109 kW)",
      "Operating Weight": "~20,400–22,000 kg",
      "Max Digging Depth": "~6.6–6.7 m",
      "Bucket Capacity": "~1.0 m³",
      "Hydraulic Flow": "~429–442 L/min",
    },
  },

  // ─── Backhoe / Wheel Loader ─────────────────────────────────────────────────
  {
    slug: "jcb-3cx-pro",
    name: "JCB 3CX Pro",
    fullTitle: "Brand New JCB 3CX PRO",
    model: "JCB 3CX Pro (Hammer & Bi-Directional Pipework Fitted)",
    brand: "JCB",
    category: "Backhoe / Wheel Loader",
    image: "/products/jcb-3cx-pro.jpg",
    shortDesc:
      "Heavy-duty backhoe for excavation, loading, and construction work — with hammer and bi-directional pipework.",
    description: "Ideal for heavy-duty excavation, loading, and construction work.",
    features: ["DualDrive", "High breakout force", "Comfortable cab"],
    specifications: {
      Engine: "JCB 4-cyl turbo diesel",
      Power: "~92 HP",
      Drive: "4WD",
      Transmission: "Powershift with TorqueLock",
      "Max Digging Depth": "~5.4 m",
      "Max Reach": "~7.1 m (with extendable dipper)",
      "Loader Bucket Capacity": "~1.0–1.3 m³",
      "Top Speed": "~40 km/h",
    },
  },
  {
    slug: "jcb-3dx-plus-super",
    name: "JCB 3DX Plus / Super",
    fullTitle: "Brand new JCB 3DX Plus / Super (2WD / 4WD)",
    brand: "JCB",
    category: "Backhoe / Wheel Loader",
    image: "/products/jcb-3dx-plus-super.jpg",
    shortDesc:
      "Versatile backhoe loader in 2WD & 4WD variants with fuel-saving eco modes and ROPS/FOPS cab.",
    features: ["ROPS/FOPS cab", "Multiple working modes", "Robust boom & dipper design"],
    subModels: [
      {
        name: "JCB 3DX PLUS",
        specifications: {
          Drive: "Available in 2WD & 4WD",
          Engine: "JCB Stage 5-430 turbo diesel (~55 kW / 74 HP)",
          Torque: "~440 Nm",
          "Max Digging Depth": "~4.77 m",
          "Loader Bucket": "~1.1 m³ GP",
          "Fuel Efficiency": "Up to ~12% improved (Auto Stop/Idle & Eco modes)",
        },
      },
      {
        name: "JCB 3DX Super",
        specifications: {
          Drive: "4WD standard",
          Engine: "JCB Stage 5-430 turbo diesel (~55 kW / 74 HP)",
          Torque: "~440 Nm",
          "Max Digging Depth": "~5.05 m",
          "Loader Bucket": "~1.0 m³ (6-in-1 multipurpose)",
          "Dump Height": "~2.93 m",
        },
      },
    ],
  },
  {
    slug: "cat-424-backhoe",
    name: "Caterpillar 424 Backhoe",
    fullTitle: "Brand new Caterpillar 424 4WD Backhoe",
    model: "Caterpillar 424 4WD Backhoe Loader",
    brand: "Caterpillar",
    category: "Backhoe / Wheel Loader",
    image: "/products/cat-424-backhoe.jpg",
    shortDesc:
      "Reliable 70 HP backhoe loader with strong digging performance, efficient hydraulics, and all-round site capability.",
    description:
      "Reliable backhoe loader with strong digging performance, efficient hydraulics, and all-round site capability.",
    specifications: {
      Engine: "Cat C3.6 diesel (BS-V)",
      Power: "~70 HP @ 2200 rpm",
      Torque: "~424 Nm",
      "Operating Weight": "~8,045 kg",
      "Loader Bucket": "~1.0 m³",
      "Max Dump Height": "~2.77 m",
      "Max Dig Depth": "~4.7 m",
      "Backhoe Reach": "~5.6 m",
      Drive: "4WD",
      "Top Speed": "~40 km/h",
    },
  },

  // ─── Tractors | Attachments ─────────────────────────────────────────────────
  {
    slug: "jd-5130m",
    name: "John Deere 5130M",
    fullTitle: "Brand new John Deere 5130M",
    brand: "John Deere",
    hp: 130,
    category: "Tractors | Attachments",
    image: "/products/jd-5130m.jpg",
    shortDesc:
      "130 HP premium 4WD tractor with AC cabin and advanced hydraulics — built for large farms and export markets.",
    idealFor: "Large farms, export markets, professional operations",
    specifications: {
      "Engine Power": "~130 HP",
      Drive: "4WD",
      Transmission: "PowerQuad / AutoQuad (options)",
      Cabin: "Premium enclosed cabin with AC",
      Hydraulics: "Advanced high-capacity system",
    },
  },
  {
    slug: "jd-5075e",
    name: "John Deere 5075E PowerTech",
    fullTitle: "Brand new John Deere 5075E PowerTech",
    brand: "John Deere",
    hp: 75,
    category: "Tractors | Attachments",
    image: "/products/jd-5075e.jpg",
    shortDesc:
      "75 HP commercial tractor with 2WD/4WD, high oil-flow hydraulics, and optional Power Reverser transmission.",
    idealFor: "Commercial farming, heavy implements",
    specifications: {
      "Engine Power": "~75 HP",
      Drive: "2WD / 4WD",
      Transmission: "9F + 3R / 12F + 12R (Power Reverser – optional)",
      Hydraulics: "Heavy-duty with high oil flow",
      PTO: "540 / 540E",
    },
  },
  {
    slug: "jd-5405",
    name: "John Deere 5405",
    fullTitle: "Brand New John Deere 5405 / 5405 AC Cabin",
    brand: "John Deere",
    hp: 63,
    category: "Tractors | Attachments",
    image: "/products/jd-5405.jpg",
    shortDesc:
      "63 HP workhorse with loader-ready hydraulics and optional factory AC cabin for all-weather comfort.",
    idealFor: "Agriculture, haulage, loader operations",
    specifications: {
      "Engine Power": "~63 HP",
      Drive: "2WD / 4WD (optional)",
      Transmission: "Collarshift / SyncShuttle",
      Hydraulics: "High-lift capacity — suitable for loaders & implements",
      PTO: "540 RPM",
    },
  },
  {
    slug: "jd-5210",
    name: "John Deere 5210",
    fullTitle: "Brand new John Deere 5210",
    brand: "John Deere",
    hp: 50,
    category: "Tractors | Attachments",
    image: "/products/jd-5210.jpg",
    shortDesc:
      "50 HP utility tractor with 2WD/4WD options — ideal for orchard work and general agriculture.",
    idealFor: "Utility farming, orchard & general agriculture",
    specifications: {
      "Engine Power": "~50 HP",
      Drive: "2WD / 4WD",
      Transmission: "8F + 4R",
      PTO: "540 RPM",
    },
  },
  {
    slug: "mf-245-di",
    name: "Massey Ferguson MF 245 DI",
    fullTitle: "Brand new Massey Ferguson MF 245 DI",
    brand: "Massey Ferguson",
    hp: 46,
    category: "Tractors | Attachments",
    image: "/products/mf-245-di.jpg",
    shortDesc:
      "46 HP 2WD tractor known for reliability and ease of maintenance — suited for general farming and transport.",
    idealFor: "General farming & transport",
    specifications: {
      "Engine Power": "~46 HP",
      Drive: "2WD",
      "Engine Details": "Reliable & easy to maintain",
    },
  },
  {
    slug: "mf-241-di",
    name: "Massey Ferguson MF 241 DI",
    fullTitle: "Brand new Massey Ferguson MF 241 DI",
    brand: "Massey Ferguson",
    hp: 42,
    category: "Tractors | Attachments",
    image: "/products/mf-241-di.jpg",
    shortDesc:
      "42 HP 2WD tractor with low operating cost — dependable daily driver for medium-farm operations.",
    idealFor: "Medium farms, daily agricultural use",
    specifications: {
      "Engine Power": "~42 HP",
      Drive: "2WD",
      "Fuel Efficiency": "Low operating cost",
    },
  },
  {
    slug: "mf-6028",
    name: "Massey Ferguson MF 6028",
    fullTitle: "Brand new Massey Ferguson MF 6028",
    brand: "Massey Ferguson",
    hp: 28,
    category: "Tractors | Attachments",
    image: "/products/mf-6028.jpg",
    shortDesc:
      "Compact 28 HP tractor with excellent manoeuvrability — perfect for small farms, orchards, and light-duty work.",
    idealFor: "Small farms, orchards, light-duty work",
    specifications: {
      "Engine Power": "28 HP",
      Drive: "2WD",
      Transmission: "Sliding mesh",
    },
  },
  {
    slug: "kubota-l4508",
    name: "Kubota-L4508",
    fullTitle: "Brand new Kubota L4508",
    brand: "Kubota",
    hp: 45,
    category: "Tractors | Attachments",
    image: "/products/kubota-l4508.jpg",
    shortDesc:
      "45–55 HP range of versatile Kubota tractors — known for low vibration, reliability, and fuel efficiency.",
    subModels: [
      {
        name: "Kubota MU4501 (~45 HP)",
        specifications: {
          "Engine Power": "~45 HP",
          Drive: "2WD / 4WD",
          Operation: "Smooth — low vibration & noise",
        },
        idealFor: "Versatile agricultural applications",
      },
      {
        name: "Kubota MU5502 (~50–55 HP)",
        specifications: {
          "Engine Power": "~50–55 HP",
          Drive: "2WD / 4WD",
          Transmission: "Synchromesh",
          "Known For": "Exceptional reliability & fuel efficiency",
        },
        idealFor: "Precision farming, long working hours",
      },
    ],
  },
  {
    slug: "nh-workmaster-105",
    name: "New Holland WORKMASTER 105",
    fullTitle: "Brand New New Holland WORKMASTER™ 105 / 105 (AC Cabin)",
    brand: "New Holland",
    hp: 105,
    category: "Tractors | Attachments",
    image: "/products/nh-workmaster-105.jpg",
    shortDesc:
      "105 HP 4WD powerhouse with optional HVAC cabin and high-capacity hydraulics for large commercial farms.",
    idealFor: "Large farms, commercial & export markets",
    specifications: {
      "Engine Power": "~105 HP",
      Drive: "4WD",
      Transmission: "Synchro / Power Shuttle (options)",
      Cabin: "Optional HVAC Air-Conditioned Cabin",
      Hydraulics: "High-capacity for heavy implements",
    },
  },

  // ─── Skid Steer ─────────────────────────────────────────────────────────────
  {
    slug: "bobcat-s450",
    name: "Bobcat S450",
    fullTitle: "Brand new Bobcat S450",
    model: "Bobcat S450 Skid Steer Loader",
    brand: "Bobcat",
    category: "Skid Steer",
    image: "/products/bobcat-s450.jpg",
    shortDesc:
      "Compact 49 HP skid steer ideal for material handling and multi-attachment work with Bob-Tach quick attach.",
    description: "Compact, powerful machine ideal for material handling and multi-attachment work.",
    features: [
      "Bob-Tach quick attach",
      "Joystick controls",
      "2-speed option",
      "BICS safety system",
    ],
    specifications: {
      Engine: "~49 HP diesel, liquid-cooled",
      "Operating Capacity": "~608 kg",
      "Tipping Load": "~1,215 kg",
      "Hydraulic Flow": "~63 L/min",
      "Travel Speed": "~12–15 km/h (2-speed optional)",
      "Operating Weight": "~2,365 kg",
    },
  },
  {
    slug: "bobcat-s130",
    name: "Bobcat S130",
    fullTitle: "Brand new Bobcat S130",
    model: "Bobcat S130 Skid Steer Loader",
    brand: "Bobcat",
    category: "Skid Steer",
    image: "/products/bobcat-s130.jpg",
    shortDesc:
      "Nimble compact skid steer loader designed for tight-space material handling and site work.",
  },

  // ─── Soil Compactors ─────────────────────────────────────────────────────
  {
    slug: "hamm-311",
    name: "Hamm 311",
    fullTitle: "Brand new Hamm 311",
    model: "Hamm 311 Soil Compactor",
    brand: "Hamm",
    category: "Soil Compactors",
    image: "/products/hamm-311.jpg",
    shortDesc: "Heavy single-drum vibratory soil compactor for road and earthwork compaction.",
  },
  {
    slug: "hamm-hd99",
    name: "Hamm HD99",
    fullTitle: "Brand new Hamm HD99",
    model: "Hamm HD99 Soil Compactor",
    brand: "Hamm",
    category: "Soil Compactors",
    image: "/products/hamm-hd99.jpg",
    shortDesc: "Double-drum tandem roller built for precision asphalt compaction on road projects.",
  },
  {
    slug: "hamm-311d",
    name: "Hamm 311D",
    fullTitle: "Brand new Hamm 311D",
    model: "Hamm 311D Soil Compactor",
    brand: "Hamm",
    category: "Soil Compactors",
    image: "/products/hamm-311d.jpg",
    shortDesc: "High-performance single-drum compactor with oscillation technology for deep soil compaction.",
  },

  // ─── Mini Excavators ─────────────────────────────────────────────────────
  {
    slug: "hyundai-hx35-az",
    name: "Hyundai HX35-AZ",
    fullTitle: "Brand new Hyundai HX35-AZ",
    model: "Hyundai HX35-AZ Mini Excavator",
    brand: "Hyundai",
    category: "Mini Excavators",
    image: "/products/hyundai-hx35-az.jpg",
    shortDesc: "Compact zero-tail swing mini excavator ideal for tight urban jobsites and restricted access areas.",
  },
  {
    slug: "hitachi-zx-70",
    name: "Hitachi ZX-70",
    fullTitle: "Brand new Hitachi ZX-70",
    model: "Hitachi ZX-70 Mini Excavator",
    brand: "Hitachi",
    category: "Mini Excavators",
    image: "/products/hitachi-zx-70.jpg",
    shortDesc: "7-tonne class mini excavator with strong digging force and superior fuel efficiency for compact jobsites.",
  },
  {
    slug: "komatsu-pc-71",
    name: "Komatsu PC-71",
    fullTitle: "Brand new Komatsu PC-71",
    model: "Komatsu PC-71 Mini Excavator",
    brand: "Komatsu",
    category: "Mini Excavators",
    image: "/products/komatsu-pc71.jpg",
    shortDesc: "Versatile 7-tonne mini excavator combining Komatsu reliability with excellent reach and digging performance.",
  },

  // ─── Trucks ─────────────────────────────────────────────────────────
  {
    slug: "cat-777",
    name: "Caterpillar 777",
    fullTitle: "Brand new Caterpillar 777",
    model: "Caterpillar 777 Truck",
    brand: "Caterpillar",
    category: "Trucks",
    image: "/products/cat-777.jpg",
    shortDesc: "100-tonne class off-highway mining truck engineered for maximum payload and low cost-per-tonne hauling.",
  },
  {
    slug: "komatsu-785",
    name: "Komatsu 785",
    fullTitle: "Brand new Komatsu 785",
    model: "Komatsu 785 Truck",
    brand: "Komatsu",
    category: "Trucks",
    image: "/products/komatsu-pc785.jpg",
    shortDesc: "Large off-highway mining dump truck with advanced cab comfort and superior payload capacity.",
  },
  {
    slug: "komatsu-hd465-7r",
    name: "Komatsu HD465-7R",
    fullTitle: "Brand new Komatsu HD465-7R",
    model: "Komatsu HD465-7R Truck",
    brand: "Komatsu",
    category: "Trucks",
    image: "/products/komatsu-hd465-7r.jpg",
    shortDesc: "Proven articulated dump truck designed for high-volume quarry and mining hauling applications.",
  },

  // ─── Motor Graders ─────────────────────────────────────────────────────
  {
    slug: "cat-120k",
    name: "Caterpillar 120K",
    fullTitle: "Brand new Caterpillar 120K",
    model: "Caterpillar 120K Motor Grader",
    brand: "Caterpillar",
    category: "Motor Graders",
    image: "/products/cat-120k.jpg",
    shortDesc: "Mid-size motor grader with Cat C7 engine delivering precise grading for roads, airstrips, and large sites.",
  },

  // ─── Generators / Engine ────────────────────────────────────────────────────
  {
    slug: "cat-3512b-generator",
    name: "Caterpillar 3512B Generator",
    fullTitle: "Caterpillar 3512B engine coupled with LS CAT alternator",
    model: "Caterpillar 3512B 1500 kVA Containerised DG Set",
    brand: "Caterpillar",
    category: "Generators / Engine",
    image: "/products/cat-3512b-generator.jpg",
    shortDesc:
      "1500 kVA containerised diesel generator set with STD panel and fuel tank — brand new with 1.5 years warranty.",
    specifications: {
      Rating: "1500 kVA",
      "Engine Serial Number": "K7E00361",
      Condition: "Brand new with 1.5 years warranty",
      Hours: "28",
      Delivery: "Immediate",
      Configuration: "Containerised DG set with inbuilt STD panel and fuel tank",
    },
  },
];

// Tractors first, then declaration order within groups
export const sortedProducts = [...products].sort((a, b) => {
  const order: Category[] = [
    "Tractors | Attachments",
    "Excavators",
    "Backhoe / Wheel Loader",
    "Skid Steer",
    "Generators / Engine",
    "Trucks",
    "Motor Graders",
    "Soil Compactors",
    "Mini Excavators",
  ];
  return order.indexOf(a.category) - order.indexOf(b.category);
});

export const productBrands: string[] = [
  ...new Set(sortedProducts.map((p) => p.brand)),
].sort();

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
