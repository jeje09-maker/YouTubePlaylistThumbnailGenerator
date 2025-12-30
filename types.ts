
export interface GeneratedImage {
  id: string;
  url: string;
  timestamp: number;
}

export interface GenerationState {
  isGenerating: boolean;
  images: GeneratedImage[];
  error: string | null;
}

export interface ReferenceImage {
  data: string; // base64
  mimeType: string;
}

export interface GeneratorInputs {
  lyrics: string;
  prompt: string;
  backgroundText: string;
  aspectRatio: "1:1" | "4:3" | "16:9" | "9:16";
  referenceImages: ReferenceImage[];
}
