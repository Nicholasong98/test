import { Post, JsonUser, PostWithAuthor } from '../types';

const JSONPLACEHOLDER_API_BASE = 'https://jsonplaceholder.typicode.com';

// Helper function to handle API responses
const handleApiResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Fetch all users
export const fetchUsers = async (): Promise<JsonUser[]> => {
  try {
    const response = await fetch(`${JSONPLACEHOLDER_API_BASE}/users`);
    return await handleApiResponse<JsonUser[]>(response);
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch users');
  }
};

// Fetch posts with pagination
export const fetchPosts = async (page: number = 1, limit: number = 10): Promise<Post[]> => {
  try {
    const start = (page - 1) * limit;
    const response = await fetch(`${JSONPLACEHOLDER_API_BASE}/posts?_start=${start}&_limit=${limit}`);
    return await handleApiResponse<Post[]>(response);
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch posts');
  }
};

// Fetch posts with author information
export const fetchPostsWithAuthors = async (page: number = 1, limit: number = 10): Promise<PostWithAuthor[]> => {
  try {
    const [posts, users] = await Promise.all([
      fetchPosts(page, limit),
      fetchUsers(),
    ]);

    // Combine posts with their authors
    const postsWithAuthors: PostWithAuthor[] = posts.map(post => {
      const author = users.find(user => user.id === post.userId);
      return {
        ...post,
        author: author || {
          id: post.userId,
          name: 'Unknown Author',
          username: 'unknown',
          email: 'unknown@example.com',
        },
      };
    });

    return postsWithAuthors;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch posts with authors');
  }
};

// Fetch a single post by ID
export const fetchPostById = async (id: number): Promise<Post> => {
  try {
    const response = await fetch(`${JSONPLACEHOLDER_API_BASE}/posts/${id}`);
    return await handleApiResponse<Post>(response);
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch post');
  }
};

// Fetch posts by user ID
export const fetchPostsByUserId = async (userId: number): Promise<Post[]> => {
  try {
    const response = await fetch(`${JSONPLACEHOLDER_API_BASE}/posts?userId=${userId}`);
    return await handleApiResponse<Post[]>(response);
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch user posts');
  }
}; 