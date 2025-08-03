// Authentication Types
export interface User {
  id: string;
  username: string;
  email?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

// GitHub API Types
export interface GitHubUser {
  id: number;
  login: string;
  avatar_url: string;
  name: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  created_at: string;
}

// JSONPlaceholder API Types
export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface JsonUser {
  id: number;
  name: string;
  username: string;
  email: string;
}

export interface PostWithAuthor extends Post {
  author: JsonUser;
}

// API Response Types
export interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

// Component Props Types
export interface LoginFormProps {
  onLogin: (username: string, password: string) => void;
  loading: boolean;
  error: string | null;
}

export interface DashboardProps {
  user: User;
}

export interface UserProfileProps {
  githubUser: GitHubUser;
  repositories: GitHubRepository[];
  loading: boolean;
  error: string | null;
}

export interface PostsFeedProps {
  posts: PostWithAuthor[];
  loading: boolean;
  error: string | null;
  onLoadMore: () => void;
  hasMore: boolean;
}

export interface SearchBarProps {
  onSearch: (username: string) => void;
  loading: boolean;
  placeholder?: string;
}

// SpaceX GraphQL Types (Optional)
export interface SpaceXLaunch {
  id: string;
  mission_name: string;
  launch_date_local: string;
  launch_success: boolean;
  rocket: {
    rocket_name: string;
  };
}

// Theme Types
export interface Theme {
  mode: 'light' | 'dark';
}

// App State Types
export interface AppState {
  auth: AuthState;
  theme: Theme;
  github: {
    user: ApiResponse<GitHubUser>;
    repositories: ApiResponse<GitHubRepository[]>;
  };
  posts: {
    data: PostWithAuthor[];
    loading: boolean;
    error: string | null;
    page: number;
    hasMore: boolean;
  };
} 