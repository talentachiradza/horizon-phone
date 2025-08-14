export const products = [
  // Smartphones
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    category: "smartphones",
    price: 1299,
    originalPrice: 1399,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500",
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500",
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500",
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500"
    ],
    description: "The most advanced iPhone ever with titanium design, A17 Pro chip, and professional camera system.",
    features: [
      "6.7-inch Super Retina XDR display",
      "A17 Pro chip with 6-core GPU",
      "Pro camera system with 48MP main camera",
      "Up to 29 hours video playback",
      "Titanium design",
      "Action Button"
    ],
    specifications: {
      display: "6.7-inch Super Retina XDR",
      processor: "A17 Pro chip",
      storage: "256GB",
      camera: "48MP + 12MP + 12MP",
      battery: "Up to 29 hours video",
      os: "iOS 17"
    },
    inStock: true,
    rating: 4.8,
    reviews: 156,
    trending: true,
    featured: true
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    category: "smartphones",
    price: 1199,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500"
    ],
    description: "Ultimate productivity powerhouse with S Pen, AI features, and 200MP camera.",
    features: [
      "6.8-inch Dynamic AMOLED 2X display",
      "Snapdragon 8 Gen 3 processor",
      "200MP quad camera system",
      "S Pen included",
      "5000mAh battery",
      "Galaxy AI features"
    ],
    specifications: {
      display: "6.8-inch Dynamic AMOLED 2X",
      processor: "Snapdragon 8 Gen 3",
      storage: "256GB",
      camera: "200MP + 50MP + 12MP + 10MP",
      battery: "5000mAh",
      os: "Android 14"
    },
    inStock: true,
    rating: 4.7,
    reviews: 203,
    trending: true,
    featured: true
  },
  {
    id: 3,
    name: "Google Pixel 8 Pro",
    brand: "Google",
    category: "smartphones",
    price: 999,
    originalPrice: 1099,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    ],
    description: "Pure Android experience with advanced AI photography and Google's latest features.",
    features: [
      "6.7-inch LTPO OLED display",
      "Google Tensor G3 chip",
      "50MP triple camera system",
      "Magic Eraser and Best Take",
      "7 years of updates",
      "Titan M security chip"
    ],
    specifications: {
      display: "6.7-inch LTPO OLED",
      processor: "Google Tensor G3",
      storage: "128GB",
      camera: "50MP + 48MP + 48MP",
      battery: "5050mAh",
      os: "Android 14"
    },
    inStock: true,
    rating: 4.6,
    reviews: 89,
    trending: false,
    featured: false
  },
  {
    id: 4,
    name: "OnePlus 12",
    brand: "OnePlus",
    category: "smartphones",
    price: 799,
    originalPrice: 899,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
    ],
    description: "Flagship killer with premium features at an accessible price point.",
    features: [
      "6.82-inch LTPO AMOLED display",
      "Snapdragon 8 Gen 3 processor",
      "50MP Hasselblad camera system",
      "100W SuperVOOC charging",
      "5400mAh battery",
      "OxygenOS 14"
    ],
    specifications: {
      display: "6.82-inch LTPO AMOLED",
      processor: "Snapdragon 8 Gen 3",
      storage: "256GB",
      camera: "50MP + 64MP + 48MP",
      battery: "5400mAh",
      os: "OxygenOS 14"
    },
    inStock: true,
    rating: 4.5,
    reviews: 67,
    trending: true,
    featured: false
  },

  // Tablets
  {
    id: 5,
    name: "iPad Pro 12.9-inch",
    brand: "Apple",
    category: "tablets",
    price: 1099,
    originalPrice: 1199,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500"
    ],
    description: "Ultimate iPad experience with M2 chip and Liquid Retina XDR display.",
    features: [
      "12.9-inch Liquid Retina XDR display",
      "M2 chip with 8-core CPU",
      "12MP + 10MP camera system",
      "Apple Pencil (2nd gen) support",
      "Magic Keyboard compatible",
      "Thunderbolt / USB 4 support"
    ],
    specifications: {
      display: "12.9-inch Liquid Retina XDR",
      processor: "M2 chip",
      storage: "128GB",
      camera: "12MP + 10MP",
      battery: "Up to 10 hours",
      os: "iPadOS 17"
    },
    inStock: true,
    rating: 4.8,
    reviews: 124,
    trending: false,
    featured: true
  },
  {
    id: 6,
    name: "Samsung Galaxy Tab S9 Ultra",
    brand: "Samsung",
    category: "tablets",
    price: 1199,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500",
    images: [
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500",
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500",
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500"
    ],
    description: "Premium Android tablet with S Pen and desktop-class performance.",
    features: [
      "14.6-inch Dynamic AMOLED 2X display",
      "Snapdragon 8 Gen 2 processor",
      "13MP + 6MP camera system",
      "S Pen included",
      "11200mAh battery",
      "DeX mode support"
    ],
    specifications: {
      display: "14.6-inch Dynamic AMOLED 2X",
      processor: "Snapdragon 8 Gen 2",
      storage: "256GB",
      camera: "13MP + 6MP",
      battery: "11200mAh",
      os: "Android 13"
    },
    inStock: true,
    rating: 4.6,
    reviews: 78,
    trending: true,
    featured: false
  },

  // Accessories
  {
    id: 7,
    name: "AirPods Pro (2nd Gen)",
    brand: "Apple",
    category: "accessories",
    price: 249,
    originalPrice: 279,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
    images: [
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500"
    ],
    description: "Premium wireless earbuds with active noise cancellation and spatial audio.",
    features: [
      "Active Noise Cancellation",
      "Transparency mode",
      "Spatial Audio",
      "H2 chip",
      "Up to 6 hours listening time",
      "MagSafe charging case"
    ],
    specifications: {
      connectivity: "Bluetooth 5.3",
      battery: "Up to 30 hours with case",
      features: "ANC, Transparency, Spatial Audio",
      compatibility: "iPhone, iPad, Mac",
      charging: "Lightning, MagSafe, Qi",
      waterResistance: "IPX4"
    },
    inStock: true,
    rating: 4.7,
    reviews: 234,
    trending: true,
    featured: false
  },
  {
    id: 8,
    name: "Samsung Galaxy Buds2 Pro",
    brand: "Samsung",
    category: "accessories",
    price: 199,
    originalPrice: 229,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500",
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500"
    ],
    description: "Premium earbuds with intelligent ANC and 360 Audio experience.",
    features: [
      "Intelligent Active Noise Cancellation",
      "360 Audio",
      "Hi-Fi sound quality",
      "Voice Detect technology",
      "Up to 8 hours playback",
      "Wireless charging case"
    ],
    specifications: {
      connectivity: "Bluetooth 5.3",
      battery: "Up to 29 hours with case",
      features: "ANC, 360 Audio, Voice Detect",
      compatibility: "Android, iOS",
      charging: "USB-C, Wireless",
      waterResistance: "IPX7"
    },
    inStock: true,
    rating: 4.5,
    reviews: 156,
    trending: false,
    featured: false
  },
  {
    id: 9,
    name: "Anker PowerCore 10000",
    brand: "Anker",
    category: "accessories",
    price: 29,
    originalPrice: 39,
    image: "https://images.unsplash.com/photo-1609592806955-d0ae3d1e4b9e?w=500",
    images: [
      "https://images.unsplash.com/photo-1609592806955-d0ae3d1e4b9e?w=500",
      "https://images.unsplash.com/photo-1609592806955-d0ae3d1e4b9e?w=500",
      "https://images.unsplash.com/photo-1609592806955-d0ae3d1e4b9e?w=500"
    ],
    description: "Compact and powerful portable charger for all your devices.",
    features: [
      "10000mAh capacity",
      "PowerIQ technology",
      "Compact design",
      "Multi-device charging",
      "LED power indicator",
      "18-month warranty"
    ],
    specifications: {
      capacity: "10000mAh",
      input: "Micro USB",
      output: "2x USB-A",
      weight: "180g",
      dimensions: "92 x 60 x 22mm",
      charging: "PowerIQ technology"
    },
    inStock: true,
    rating: 4.4,
    reviews: 89,
    trending: false,
    featured: false
  },
  {
    id: 10,
    name: "Spigen Tough Armor Case",
    brand: "Spigen",
    category: "accessories",
    price: 19,
    originalPrice: 25,
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500",
    images: [
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500",
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500",
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500"
    ],
    description: "Military-grade protection with dual-layer design and kickstand.",
    features: [
      "Dual-layer protection",
      "Built-in kickstand",
      "Raised bezels",
      "Precise cutouts",
      "Wireless charging compatible",
      "Drop tested"
    ],
    specifications: {
      protection: "Military Grade MIL-STD 810G-516.6",
      materials: "TPU + PC",
      features: "Kickstand, Raised bezels",
      compatibility: "Wireless charging",
      colors: "Black, Navy, Gunmetal",
      warranty: "Lifetime warranty"
    },
    inStock: true,
    rating: 4.6,
    reviews: 167,
    trending: false,
    featured: false
  }
];

export const categories = [
  { id: 'smartphones', name: 'Smartphones', count: 4 },
  { id: 'tablets', name: 'Tablets', count: 2 },
  { id: 'accessories', name: 'Accessories', count: 4 }
];

export const brands = [
  { id: 'apple', name: 'Apple', count: 3 },
  { id: 'samsung', name: 'Samsung', count: 3 },
  { id: 'google', name: 'Google', count: 1 },
  { id: 'oneplus', name: 'OnePlus', count: 1 },
  { id: 'anker', name: 'Anker', count: 1 },
  { id: 'spigen', name: 'Spigen', count: 1 }
];