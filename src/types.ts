export interface SlotConfig {
  fontId: string;
  offsetX: number;
  offsetY: number;
  scale: number;
  nameWidthScale?: number;
  initialScale?: number;
  initialOffsetX?: number;
  initialOffsetY?: number;
  initialRotation?: number;
}

export interface MonogramProjectState {
  bigLetter: string;
  fullName: string;
  bigLetterFontId: string;
  slots: SlotConfig[];
  
  // Big Letter Styling
  letterColor: string;
  letterDepth: number;
  letterDepthColor: string;
  letterShadowIntensity: number;
  letterWeight?: number; // 300, 400 (regular), 500, 600, 700, 900
  letterWidthScale?: number; // 0.7 - 1.3 (condensed/slender to expanded)
  
  // Foreground Name Styling
  nameColor: string;
  nameDepth: number;
  nameDepthColor: string;
  nameShadowIntensity: number;
  nameWeight?: number;
  nameWidthScale?: number; // 0.6 - 1.5 (horizontal scale X of foreground name)
  nameInitialScale?: number; // 0.4 - 2.5 (scale of the first letter of the name)
  nameInitialOffsetX?: number; // horizontal offset in px of the first letter
  nameInitialOffsetY?: number; // vertical offset in px of the first letter
  
  // Board & Spacing Layout
  backgroundColor: string;
  gridGapX: number;
  gridGapY: number;
  padding: number;
  letterSize: number;
  letterSpacing: number;
  nameBaseSize: number;
  gridLayout: '4x2' | '2x4' | '8x1' | '1x8';
  showFontLabels: boolean;
  selectedSlotIndex: number;
}

export interface SavedProject {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  data: MonogramProjectState;
}

export interface CustomFont {
  id: string;
  name: string;
  family: string;
  target: 'letter' | 'name' | 'both';
  sourceType: 'file' | 'google';
  dataUrl?: string;
  googleFontName?: string;
  fileName?: string;
  createdAt: string;
}
