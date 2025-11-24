export enum AppState {
  LANDING,
  INPUT,
  SCANNING,
  RESULTS,
  CHAT
}

export interface UserProfile {
  id: string;
  name: string; // Anonymous names like "Quiet Observer", "Blue Sky"
  moodText: string;
  distance: number; // in km
  timestamp: string; // e.g., "5 mins ago"
  avatarColor: string; // Tailwind class
  compatibility: number; // 0-100
  type: '1v1' | 'CIRCLE';
}

export interface Message {
  id: string;
  senderId: string; // 'me' or 'them'
  text: string;
  timestamp: Date;
}

export interface ChatSession {
  partner: UserProfile;
  messages: Message[];
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}