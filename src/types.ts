export interface OutfitTemplate {
  id: string;
  name: string;
  category: "Business" | "Casual" | "Jackets" | "Premium";
  svgPath: string; // We'll draw beautifully stylized outfits using SVG overlay paths / shapes
  color: string;
  description: string;
}

export interface AccessoryTemplate {
  id: string;
  name: string;
  category: "Sunglasses" | "Hats" | "Stickers" | "Creative";
  emoji?: string;
  svgPath?: string;
  color?: string;
}

export interface BackgroundPreset {
  id: string;
  name: string;
  category: "Studio" | "Office" | "Nature" | "Creative" | "Custom";
  gradientStart?: string;
  gradientEnd?: string;
  imageUrl?: string; // If using realistic mock wallpapers
}

export interface CanvasLayer {
  id: string;
  type: "portrait" | "outfit" | "accessory" | "text" | "sticker";
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotate: number; // in degrees
  opacity: number; // 0 to 1
  brightness: number; // -100 to 100
  contrast: number; // -100 to 100
  horizontalFlip?: boolean;
  
  // Custom properties
  content?: string; // used for Text (the string) or Sticker
  color?: string; // text color or element tint
  fontFamily?: string;
  fontSize?: number;
  bold?: boolean;
  italic?: boolean;
  
  // Outfit specific
  svgPath?: string;
  baseColor?: string;
}

export interface AIAnalysisResult {
  success: boolean;
  rating: number;
  alignmentGuide: string;
  tips: string[];
  suggestedFilters: string;
}

export interface CustomBackgroundInfo {
  title: string;
  gradientStart: string;
  gradientEnd: string;
  styleTip: string;
  overlayMime: string;
}
