export interface Wish {
  id: string;
  content: string;
  author: string; // Display name (e.g. "Mr. Zhang")
  // Private info
  realName?: string;
  phone?: string;
  company?: string;
  timestamp: number;
}

export interface Prize {
  id: string;
  name: string;
  icon: string;
  type: 'money' | 'gift' | 'coupon';
}

export enum AppState {
  LANDING = 'LANDING',     // Lantern Wall
  WRITING = 'WRITING',     // Form Input
  RELEASING = 'RELEASING', // Animation
  POST_WISH = 'POST_WISH', // Show Wish & Draw Button
  LOTTERY = 'LOTTERY',     // Drawing Animation
  RESULT = 'RESULT'        // Prize Result
}