export type Availability = "in-stock" | "low-stock" | "out-of-stock";

export type Product = {
  slug: string;
  title: string;
  brand: string;
  category: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  availability: Availability;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  image: string;
  gallery: string[];
  description: string;
  specs: { label: string; value: string }[];
};

export type Category = {
  slug: string;
  title: string;
  description: string;
  image: string;
};

export const categories: Category[] = [
  {
    slug: "processors",
    title: "Processors",
    description:
      "High-performance CPUs for gaming, streaming, and intensive workloads.",
    image:
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "graphics-cards",
    title: "Graphics Cards",
    description:
      "Next-gen GPUs delivering incredible visual fidelity and frame rates.",
    image:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "memory",
    title: "Memory (RAM)",
    description:
      "High-speed DDR5 and DDR4 kits for seamless multitasking and performance.",
    image:
      "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "storage",
    title: "Storage (SSD)",
    description:
      "Ultra-fast NVMe and SATA drives for rapid boot times and data access.",
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "motherboards",
    title: "Motherboards",
    description:
      "Foundational boards with advanced features for stable and scalable builds.",
    image:
      "https://images.unsplash.com/photo-1555617766-c94804975da3?auto=format&fit=crop&w=1200&q=80",
  },
];

export const products: Product[] = [
  {
    slug: "ryzen-9-7950x",
    title: "AMD Ryzen 9 7950X",
    brand: "AMD",
    category: "Processors",
    categorySlug: "processors",
    price: 599,
    compareAtPrice: 699,
    rating: 4.9,
    reviewCount: 456,
    availability: "in-stock",
    isNewArrival: true,
    isBestSeller: true,
    image:
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "The ultimate processor for creators and gamers. With 16 cores and 32 threads, it dominates every workload.",
    specs: [
      { label: "Cores/Threads", value: "16 / 32" },
      { label: "Boost Clock", value: "Up to 5.7 GHz" },
      { label: "Socket", value: "AM5" },
      { label: "TDP", value: "170W" },
    ],
  },
  {
    slug: "rtx-4090-founders",
    title: "NVIDIA GeForce RTX 4090 Founders Edition",
    brand: "NVIDIA",
    category: "Graphics Cards",
    categorySlug: "graphics-cards",
    price: 1599,
    rating: 5.0,
    reviewCount: 892,
    availability: "low-stock",
    isBestSeller: true,
    image:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Beyond fast. The RTX 4090 is the ultimate GeForce GPU, bringing an enormous leap in performance and AI-powered graphics.",
    specs: [
      { label: "VRAM", value: "24GB GDDR6X" },
      { label: "Architecture", value: "Ada Lovelace" },
      { label: "DLSS Support", value: "DLSS 3.5" },
      { label: "Memory Bus", value: "384-bit" },
    ],
  },
  {
    slug: "i9-14900k",
    title: "Intel Core i9-14900K Processor",
    brand: "Intel",
    category: "Processors",
    categorySlug: "processors",
    price: 589,
    rating: 4.8,
    reviewCount: 312,
    availability: "in-stock",
    image:
      "https://images.unsplash.com/photo-1555617766-c94804975da3?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555617766-c94804975da3?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Desktop processor with 24 cores (8 P-cores and 16 E-cores). Built for gaming, content creation, and productivity.",
    specs: [
      { label: "Cores/Threads", value: "24 / 32" },
      { label: "Boost Clock", value: "Up to 6.0 GHz" },
      { label: "Socket", value: "LGA 1700" },
      { label: "L3 Cache", value: "36 MB" },
    ],
  },
  {
    slug: "rtx-4080-super",
    title: "ASUS ROG Strix RTX 4080 Super",
    brand: "ASUS",
    category: "Graphics Cards",
    categorySlug: "graphics-cards",
    price: 1199,
    rating: 4.9,
    reviewCount: 245,
    availability: "in-stock",
    isNewArrival: true,
    image:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "The ROG Strix GeForce RTX 4080 SUPER brings a whole new meaning to going with the flow.",
    specs: [
      { label: "VRAM", value: "16GB GDDR6X" },
      { label: "Clock Speed", value: "2670 MHz" },
      { label: "Fans", value: "Triple Axial-tech" },
      { label: "Length", value: "357.6 mm" },
    ],
  },
  {
    slug: "dominator-platinum-rgb-32gb",
    title: "Corsair Dominator Platinum RGB 32GB DDR5",
    brand: "Corsair",
    category: "Memory",
    categorySlug: "memory",
    price: 189,
    rating: 4.8,
    reviewCount: 234,
    availability: "in-stock",
    isNewArrival: true,
    image:
      "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Premium DDR5 memory with superior craftsmanship and iconic RGB lighting for the ultimate PC build.",
    specs: [
      { label: "Capacity", value: "32GB (2x16GB)" },
      { label: "Speed", value: "6200MHz" },
      { label: "Type", value: "DDR5" },
      { label: "Latency", value: "CL36" },
    ],
  },
  {
    slug: "990-pro-2tb",
    title: "Samsung 990 PRO NVMe M.2 SSD 2TB",
    brand: "Samsung",
    category: "Storage",
    categorySlug: "storage",
    price: 169,
    compareAtPrice: 199,
    rating: 4.9,
    reviewCount: 678,
    availability: "in-stock",
    isBestSeller: true,
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Our ultimate SSD. Reach near-maximum performance with PCIe 4.0. The smart heat controller delivers top power efficiency.",
    specs: [
      { label: "Interface", value: "PCIe Gen 4.0 x4" },
      { label: "Read Speed", value: "Up to 7,450 MB/s" },
      { label: "Write Speed", value: "Up to 6,900 MB/s" },
      { label: "Form Factor", value: "M.2 (2280)" },
    ],
  },
  {
    slug: "rog-maximus-z790-hero",
    title: "ASUS ROG Maximus Z790 Hero Motherboard",
    brand: "ASUS",
    category: "Motherboards",
    categorySlug: "motherboards",
    price: 629,
    rating: 4.7,
    reviewCount: 156,
    availability: "in-stock",
    image:
      "https://images.unsplash.com/photo-1555617766-c94804975da3?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555617766-c94804975da3?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "An enthusiast-grade motherboard with robust power delivery, heavy-duty heatsinks, and Next-gen connectivity.",
    specs: [
      { label: "Chipset", value: "Intel Z790" },
      { label: "Socket", value: "LGA 1700" },
      { label: "Memory", value: "4x DDR5, Max 192GB" },
      { label: "PCIe", value: "2x PCIe 5.0 x16" },
    ],
  },
  {
    slug: "vengeance-rgb-64gb",
    title: "Corsair Vengeance RGB 64GB DDR5 Kit",
    brand: "Corsair",
    category: "Memory",
    categorySlug: "memory",
    price: 245,
    rating: 4.7,
    reviewCount: 182,
    availability: "in-stock",
    image:
      "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "High-performance DDR5 memory that delivers the highest frequencies and greatest capacities.",
    specs: [
      { label: "Capacity", value: "64GB (2x32GB)" },
      { label: "Speed", value: "6000MHz" },
      { label: "Type", value: "DDR5" },
      { label: "Latency", value: "CL30" },
    ],
  },
  {
    slug: "wd-black-sn850x",
    title: "WD_BLACK SN850X NVMe SSD 4TB",
    brand: "Western Digital",
    category: "Storage",
    categorySlug: "storage",
    price: 349,
    rating: 4.8,
    reviewCount: 423,
    availability: "in-stock",
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Crush loading times and slash throttling, lagging, and model pop-ins with the WD_BLACK SN850X.",
    specs: [
      { label: "Capacity", value: "4TB" },
      { label: "Read Speed", value: "7,300 MB/s" },
      { label: "Write Speed", value: "6,600 MB/s" },
      { label: "Interface", value: "PCIe Gen 4.0 x4" },
    ],
  },
  {
    slug: "rog-crosshair-x670e",
    title: "ASUS ROG Crosshair X670E Hero",
    brand: "ASUS",
    category: "Motherboards",
    categorySlug: "motherboards",
    price: 649,
    rating: 4.8,
    reviewCount: 112,
    availability: "low-stock",
    image:
      "https://images.unsplash.com/photo-1555617766-c94804975da3?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555617766-c94804975da3?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Unrivaled power delivery and enthusiast-grade cooling for AMD Ryzen 7000 Series processors.",
    specs: [
      { label: "Chipset", value: "AMD X670E" },
      { label: "Socket", value: "AM5" },
      { label: "WiFi", value: "WiFi 6E" },
      { label: "USB", value: "USB4 Support" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((product) => product.categorySlug === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (item) =>
        item.categorySlug === product.categorySlug &&
        item.slug !== product.slug,
    )
    .slice(0, limit);
}

export function getNewArrivals(limit = 4): Product[] {
  return products.filter((product) => product.isNewArrival).slice(0, limit);
}

export function getBestSellers(limit = 4): Product[] {
  return products.filter((product) => product.isBestSeller).slice(0, limit);
}

export function getAllBrandsFrom(list: Product[]): string[] {
  return Array.from(new Set(list.map((product) => product.brand))).sort();
}

export function getPriceBoundsFrom(list: Product[]): {
  min: number;
  max: number;
} {
  const prices = list.map((product) => product.price);
  if (prices.length === 0) return { min: 0, max: 0 };
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
