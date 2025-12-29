export type Platform = 'Instagram' | 'Twitter' | 'LinkedIn' | 'YouTube';

export interface Post {
  id: string;
  platform: Platform;
  postUrl: string;
  content: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
}

export interface PostFormData {
  platform: Platform;
  postUrl: string;
  content: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
}
