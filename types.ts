
export type PosterStyle = 'banana' | 'neon' | 'minimal' | 'editorial' | 'saas' | 'glass';

export type AspectRatio = '3:4' | '4:5' | '9:16' | '1:1' | '16:9';

export interface PosterSize {
  id: AspectRatio;
  label: string;
  width: number;
  height: number;
  icon: string; // Description for UI rendering
}

export interface PosterData {
  id: string;
  image: string; // Base64
}

export interface AppState {
  productName: string;
  tagline: string;
  website: string;
  logo: string | null;
  brandColor: string;
  accentColor: string;
  selectedStyle: PosterStyle;
  selectedSize: AspectRatio; // Added size selection
  images: PosterData[];
  isGenerating: boolean;
}

export interface TemplateProps {
  data: PosterData;
  productName: string;
  tagline: string;
  website: string;
  logo: string | null;
  brandColor: string;
  accentColor: string;
  index: number; 
  total: number;
  // Size info might be useful for templates to adjust layout if needed
  width?: number;
  height?: number;
}