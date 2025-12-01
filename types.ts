export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export enum ImageSize {
  OneK = '1K',
  TwoK = '2K',
  FourK = '4K'
}

export interface GeneratedImage {
  url: string; // Base64 data URL
  prompt: string;
  timestamp: number;
}

export interface AuthState {
  isLoggedIn: boolean;
  freeGenerationsUsed: number;
}
