import { Post, PostFormData } from '../types';

const API_URL = 'http://localhost:8000/api/posts';

export const fetchPosts = async (): Promise<Post[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch posts');
  }
  return await response.json();
};

export const createPost = async (postData: PostFormData): Promise<Post> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(postData),
  });

  if (!response.ok) {
    throw new Error('Failed to create post');
  }
  return await response.json();
};