import { Post, PostFormData } from '../types';

const API_URL = 'http://localhost:5000/api/posts';

// Fallback data in case the user isn't running the backend server during preview
let MOCK_POSTS: Post[] = [
  {
    id: '1',
    platform: 'Twitter',
    postUrl: 'https://twitter.com/user/status/123',
    content: 'Just launched our new feature! #tech #startup',
    likes: 120,
    comments: 45,
    shares: 12,
    views: 1200,
  },
  {
    id: '2',
    platform: 'Instagram',
    postUrl: 'https://instagram.com/p/abc',
    content: 'Office vibes today ☕️',
    likes: 340,
    comments: 20,
    shares: 5,
    views: 3500,
  },
];

export const fetchPosts = async (): Promise<Post[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch posts');
    }
    return await response.json();
  } catch (error) {
    console.warn('Backend not reachable, using mock data for demo purposes.', error);
    return Promise.resolve([...MOCK_POSTS]);
  }
};

export const createPost = async (postData: PostFormData): Promise<Post> => {
  try {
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
  } catch (error) {
    console.warn('Backend not reachable, adding to mock data for demo purposes.', error);
    const newPost: Post = {
      ...postData,
      id: Date.now().toString(),
    };
    MOCK_POSTS.push(newPost);
    return Promise.resolve(newPost);
  }
};
