export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  avatar?: string;
  bio?: string;
  isAdmin: boolean;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  title: string;
  content: string;
  category: Category;
  platform: Platform;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  likes: string[];
  comments: Comment[];
  shares: number;
  createdAt: string;
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  createdAt: string;
}

export type Category = 
  | 'estudios' 
  | 'deporte' 
  | 'tutoriales' 
  | 'trucos-mujeres' 
  | 'lecciones-vida';

export type Platform = 
  | 'tiktok' 
  | 'instagram' 
  | 'whatsapp' 
  | 'twitter' 
  | 'youtube';

export const CATEGORIES: { value: Category; label: string; icon: string; color: string }[] = [
  { value: 'estudios', label: 'Estudios', icon: 'BookOpen', color: 'bg-blue-500' },
  { value: 'deporte', label: 'Deporte', icon: 'Dumbbell', color: 'bg-green-500' },
  { value: 'tutoriales', label: 'Tutoriales', icon: 'PlayCircle', color: 'bg-orange-500' },
  { value: 'trucos-mujeres', label: 'Trucos de Mujeres', icon: 'Sparkles', color: 'bg-pink-500' },
  { value: 'lecciones-vida', label: 'Lecciones de Vida', icon: 'Heart', color: 'bg-red-500' },
];

export const PLATFORMS: { value: Platform; label: string; icon: string; color: string }[] = [
  { value: 'tiktok', label: 'TikTok', icon: 'Music', color: 'bg-black text-white' },
  { value: 'instagram', label: 'Instagram', icon: 'Instagram', color: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' },
  { value: 'whatsapp', label: 'WhatsApp', icon: 'MessageCircle', color: 'bg-green-500 text-white' },
  { value: 'twitter', label: 'Twitter', icon: 'Twitter', color: 'bg-sky-500 text-white' },
  { value: 'youtube', label: 'YouTube', icon: 'Youtube', color: 'bg-red-600 text-white' },
];
