import { OutfitTemplate, AccessoryTemplate, BackgroundPreset } from "./types";

// 10 Elegant stylized outfit templates utilizing clean multi-part paths or layered styling
export const OUTFIT_TEMPLATES: OutfitTemplate[] = [
  {
    id: "outfit-executive-navy",
    name: "Classic Navy Executive Suit",
    category: "Business",
    color: "#1e3a8a",
    description: "Sharp navy blue premium wool business suit with a crisp white shirt and crimson tie.",
    svgPath: "M 10 150 L 50 110 L 90 120 L 110 150 L 110 300 L -10 300 Z" // Fallback path if custom render omitted
  },
  {
    id: "outfit-charcoal-double",
    name: "Charcoal Double-Breasted",
    category: "Business",
    color: "#374151",
    description: "Sartorial double-breasted charcoal blazer with dynamic peaked lapels and amber buttons.",
    svgPath: ""
  },
  {
    id: "outfit-royal-tuxedo",
    name: "Royal Midnight Tuxedo",
    category: "Business",
    color: "#111827",
    description: "Sophisticated black-tie gala velvet tuxedo with deep sateen lapels and sharp bow tie.",
    svgPath: ""
  },
  {
    id: "outfit-camel-trench",
    name: "Chic Camel Trenchcoat",
    category: "Jackets",
    color: "#d97706",
    description: "Warm camel-toned classic trench coat featuring open storm flaps and broad modern collar.",
    svgPath: ""
  },
  {
    id: "outfit-heritage-denim",
    name: "Heritage Denim Jacket",
    category: "Casual",
    color: "#2563eb",
    description: "Rugged vintage wash denim jacket with buttoned chest pockets and contrast gold thread stitching.",
    svgPath: ""
  },
  {
    id: "outfit-vintage-leather",
    name: "Downtown Leather Bomber",
    category: "Jackets",
    color: "#78350f",
    description: "Classic distressed dark mahogany leather biker jacket with asymmetric silver heavy zippers.",
    svgPath: ""
  },
  {
    id: "outfit-suede-bomber",
    name: "Emerald Suede Bomber",
    category: "Jackets",
    color: "#0f766e",
    description: "Modern minimalist suede bomber jacket in professional deep emerald green with ribbed knit trims.",
    svgPath: ""
  },
  {
    id: "outfit-knit-sweater",
    name: "Autumn Cashmere Cable Knit",
    category: "Casual",
    color: "#ec4899",
    description: "Soft pink high-density cashmere cable sweater featuring Cozy knit details around collared neck.",
    svgPath: ""
  },
  {
    id: "outfit-sunny-varsity",
    name: "Retro Varsity Athletic Jacket",
    category: "Casual",
    color: "#b45309",
    description: "Playful retro collegiate varsity jacket with amber yellow body and off-white sleeves.",
    svgPath: ""
  },
  {
    id: "outfit-terracotta-blazer",
    name: "Smart Casual Terracotta Blazer",
    category: "Premium",
    color: "#b91c1c",
    description: "Unstructured breathable linen suit blazer in warm terracotta red over a crewneck tee.",
    svgPath: ""
  }
];

// Accessories & Sunglasses Collection
export const ACCESSORY_TEMPLATES: AccessoryTemplate[] = [
  // Sunglasses
  { id: "acc-aviator", name: "Classic Aviator Gold", category: "Sunglasses", emoji: "🕶️", color: "#fbbf24" },
  { id: "acc-matrix", name: "Neo-noir Cyber Shades", category: "Sunglasses", emoji: "🕶️", color: "#10b981" },
  { id: "acc-vintage-round", name: "Retro Round Tortoise", category: "Sunglasses", emoji: "🕶️", color: "#b45309" },
  { id: "acc-wayfarer", name: "Urban Wayfarer Matte Black", category: "Sunglasses", emoji: "🕶️", color: "#1f2937" },
  { id: "acc-chic-pink", name: "Designer Cat-eye Pink", category: "Sunglasses", emoji: "🕶️", color: "#ec4899" },
  
  // Stickers/Hats & Creative elements
  { id: "acc-fedora", name: "Classic Felt Fedora", category: "Hats", emoji: "🎩", color: "#1f2937" },
  { id: "acc-party-hat", name: "Festive Sparkle Cone", category: "Hats", emoji: "🥳", color: "#ef4444" },
  { id: "acc-gold-crown", name: "Royal Sovereign Crown", category: "Creative", emoji: "👑", color: "#fbbf24" },
  { id: "acc-neon-star", name: "Glow Retro Star Badge", category: "Stickers", emoji: "⭐", color: "#38bdf8" },
  { id: "acc-speech-wow", name: "Retro Cartoon Comic WOW", category: "Stickers", emoji: "💭", color: "#f43f5e" }
];

// Beautiful presets of studio & creative backdrops
export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  { id: "bg-spotlight", name: "Minimalist Studio Spotlight", category: "Studio", gradientStart: "#374151", gradientEnd: "#111827" },
  { id: "bg-office", name: "Executive Skyline Boardroom", category: "Office", gradientStart: "#1e293b", gradientEnd: "#0f172a" },
  { id: "bg-sunset", name: "Sunset Beach Paradise", category: "Nature", gradientStart: "#f59e0b", gradientEnd: "#be185d" },
  { id: "bg-neon", name: "Cyberpunk Alleyway Glow", category: "Creative", gradientStart: "#3b82f6", gradientEnd: "#8b5cf6" },
  { id: "bg-monochrome", name: "High-Key Vogue White", category: "Studio", gradientStart: "#f9fafb", gradientEnd: "#e5e7eb" },
  { id: "bg-gold", name: "Art Deco Velvet Lounge", category: "Office", gradientStart: "#15803d", gradientEnd: "#166534" },
  { id: "bg-cherry", name: "Tokyo Spring Cherry Garden", category: "Nature", gradientStart: "#fbcfe8", gradientEnd: "#f472b6" },
  { id: "bg-cabin", name: "Rustic Cozy Fireplace Studio", category: "Nature", gradientStart: "#451a03", gradientEnd: "#1c1917" }
];

// Curated professional demo photos (so if the user doesn't upload immediately, they can play with sample faces!)
export interface DemoModel {
  id: string;
  name: string;
  url: string;
  gender: "Male" | "Female";
}

export const DEMO_MODELS: DemoModel[] = [
  {
    id: "demo-male-1",
    name: "Marcus (Formal Style)",
    gender: "Male",
    // Beautiful abstract AI generated vector representation of a professional model with standard transparent neck background.
    // We'll generate inline base64 or drawn canvas avatar as a clean placeholder so we don't rely on flaky external URLs.
    url: "avatar-male"
  },
  {
    id: "demo-female-1",
    name: "Elena (Studio Style)",
    gender: "Female",
    url: "avatar-female"
  }
];
