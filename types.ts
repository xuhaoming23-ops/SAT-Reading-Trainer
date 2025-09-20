export enum MessageSender {
  USER = 'user',
  AI = 'ai',
}

export interface Message {
  id: string;
  sender: MessageSender;
  text: string;
  imageUrl?: string;
}

// FIX: Add Subject enum to resolve import error in components/WelcomeScreen.tsx
export enum Subject {
  MATH = 'Math',
  READING_WRITING = 'Reading & Writing',
}
