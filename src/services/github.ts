import { GitHubUser, GitHubRepository } from '../types';

const GITHUB_API_BASE = 'https://api.github.com';

interface GitHubApiResponse<T> {
  data: T | null;
  error: string | null;
}

// Mock data for demonstration
const MOCK_USERS: Record<string, GitHubUser> = {
  'octocat': {
    id: 583231,
    login: 'octocat',
    name: 'The Octocat',
    avatar_url: 'https://avatars.githubusercontent.com/u/583231?v=4',
    bio: 'GitHub\'s mascot',
    public_repos: 8,
    followers: 1000,
    following: 9,
    created_at: '2011-01-25T18:44:36Z',
    updated_at: '2023-01-28T19:08:29Z'
  },
  'facebook': {
    id: 69631,
    login: 'facebook',
    name: 'Facebook',
    avatar_url: 'https://avatars.githubusercontent.com/u/69631?v=4',
    bio: 'We are working to build community through open source technology.',
    public_repos: 400,
    followers: 15000,
    following: 0,
    created_at: '2009-04-13T15:13:35Z',
    updated_at: '2023-01-28T20:30:15Z'
  },
  'google': {
    id: 1342004,
    login: 'google',
    name: 'Google',
    avatar_url: 'https://avatars.githubusercontent.com/u/1342004?v=4',
    bio: 'Google ❤️ Open Source',
    public_repos: 2000,
    followers: 50000,
    following: 0,
    created_at: '2012-01-18T01:30:33Z',
    updated_at: '2023-01-28T18:20:45Z'
  },
  'microsoft': {
    id: 6154722,
    login: 'microsoft',
    name: 'Microsoft',
    avatar_url: 'https://avatars.githubusercontent.com/u/6154722?v=4',
    bio: 'Open source, from Microsoft with love ❤️',
    public_repos: 3000,
    followers: 80000,
    following: 0,
    created_at: '2013-12-09T17:15:43Z',
    updated_at: '2023-01-28T19:10:20Z'
  }
};

const MOCK_REPOS: Record<string, GitHubRepository[]> = {
  'octocat': [
    {
      id: 132935648,
      name: 'boysenberry-repo-1',
      full_name: 'octocat/boysenberry-repo-1',
      description: 'Testing',
      html_url: 'https://github.com/octocat/boysenberry-repo-1',
      language: 'HTML',
      stargazers_count: 80,
      forks_count: 9,
      updated_at: '2023-01-28T19:08:29Z',
      created_at: '2023-01-15T10:30:00Z'
    },
    {
      id: 132935649,
      name: 'git-consortium',
      full_name: 'octocat/git-consortium',
      description: 'This repo is for demonstration purposes.',
      html_url: 'https://github.com/octocat/git-consortium',
      language: 'JavaScript',
      stargazers_count: 45,
      forks_count: 12,
      updated_at: '2023-01-15T14:20:33Z',
      created_at: '2023-01-10T09:15:00Z'
    },
    {
      id: 132935650,
      name: 'hello-worId',
      full_name: 'octocat/hello-worId',
      description: 'My first repository on GitHub!',
      html_url: 'https://github.com/octocat/hello-worId',
      language: 'Python',
      stargazers_count: 120,
      forks_count: 25,
      updated_at: '2023-01-10T09:15:22Z',
      created_at: '2023-01-05T08:00:00Z'
    }
  ],
  'facebook': [
    {
      id: 23083156,
      name: 'react',
      full_name: 'facebook/react',
      description: 'The library for web and native user interfaces',
      html_url: 'https://github.com/facebook/react',
      language: 'JavaScript',
      stargazers_count: 200000,
      forks_count: 42000,
      updated_at: '2023-01-28T20:30:15Z',
      created_at: '2013-05-24T16:15:30Z'
    },
    {
      id: 23083157,
      name: 'react-native',
      full_name: 'facebook/react-native',
      description: 'A framework for building native applications using React',
      html_url: 'https://github.com/facebook/react-native',
      language: 'JavaScript',
      stargazers_count: 105000,
      forks_count: 22000,
      updated_at: '2023-01-25T16:45:30Z',
      created_at: '2015-01-09T14:30:00Z'
    }
  ],
  'google': [
    {
      id: 23083158,
      name: 'material-design-icons',
      full_name: 'google/material-design-icons',
      description: 'Material Design icons by Google',
      html_url: 'https://github.com/google/material-design-icons',
      language: 'TypeScript',
      stargazers_count: 45000,
      forks_count: 9500,
      updated_at: '2023-01-28T18:20:45Z',
      created_at: '2014-04-10T12:00:00Z'
    }
  ],
  'microsoft': [
    {
      id: 23083159,
      name: 'vscode',
      full_name: 'microsoft/vscode',
      description: 'Visual Studio Code',
      html_url: 'https://github.com/microsoft/vscode',
      language: 'TypeScript',
      stargazers_count: 140000,
      forks_count: 24000,
      updated_at: '2023-01-28T19:10:20Z',
      created_at: '2015-11-18T16:00:00Z'
    }
  ]
};

// Simple cache for API responses
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

// Helper function to get cached data
const getCachedData = <T>(key: string): T | null => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    console.log(`Using cached data for: ${key}`);
    return cached.data;
  }
  return null;
};

// Helper function to set cached data
const setCachedData = <T>(key: string, data: T): void => {
  cache.set(key, { data, timestamp: Date.now() });
  console.log(`Cached data for: ${key}`);
};

// Mock API function with delay to simulate real API
const mockApiCall = async <T>(data: T, delay: number = 1000): Promise<T> => {
  await new Promise(resolve => setTimeout(resolve, delay));
  return data;
};

// Fetch GitHub user profile (mock)
export const fetchGitHubUser = async (username: string): Promise<GitHubApiResponse<GitHubUser>> => {
  const cacheKey = `user:${username}`;
  
  // Check cache first
  const cachedUser = getCachedData<GitHubUser>(cacheKey);
  if (cachedUser) {
    return { data: cachedUser, error: null };
  }

  try {
    console.log(`Fetching GitHub user: ${username}`);
    
    // Check if we have mock data for this user
    const mockUser = MOCK_USERS[username.toLowerCase()];
    if (mockUser) {
      const userData = await mockApiCall(mockUser, 800);
      setCachedData(cacheKey, userData);
      return { data: userData, error: null };
    }

    // If no mock data, return user not found
    return { data: null, error: 'User not found. Please check the username and try again.' };
  } catch (error) {
    console.error('GitHub API error:', error);
    return { 
      data: null, 
      error: 'Network error. Please check your internet connection and try again.' 
    };
  }
};

// Fetch GitHub user repositories (mock)
export const fetchGitHubRepositories = async (username: string): Promise<GitHubApiResponse<GitHubRepository[]>> => {
  const cacheKey = `repos:${username}`;
  
  // Check cache first
  const cachedRepos = getCachedData<GitHubRepository[]>(cacheKey);
  if (cachedRepos) {
    return { data: cachedRepos, error: null };
  }

  try {
    console.log(`Fetching GitHub repositories for: ${username}`);
    
    // Check if we have mock data for this user
    const mockRepos = MOCK_REPOS[username.toLowerCase()];
    if (mockRepos) {
      const reposData = await mockApiCall(mockRepos, 600);
      setCachedData(cacheKey, reposData);
      return { data: reposData, error: null };
    }

    // If no mock data, return empty array
    return { data: [], error: null };
  } catch (error) {
    console.error('GitHub API error:', error);
    return { 
      data: null, 
      error: 'Network error. Please check your internet connection and try again.' 
    };
  }
};

// Combined function to fetch both user and repositories
export const fetchGitHubUserData = async (username: string) => {
  console.log(`Fetching GitHub data for: ${username}`);
  
  // Check if we have both user and repos cached
  const userCacheKey = `user:${username}`;
  const reposCacheKey = `repos:${username}`;
  
  const cachedUser = getCachedData<GitHubUser>(userCacheKey);
  const cachedRepos = getCachedData<GitHubRepository[]>(reposCacheKey);
  
  if (cachedUser && cachedRepos) {
    console.log('Using cached data for both user and repos');
    return {
      user: cachedUser,
      repositories: cachedRepos,
      error: null
    };
  }

  // If we have partial cache, fetch only what's missing
  if (cachedUser && !cachedRepos) {
    console.log('Using cached user data, fetching repos only');
    const reposResult = await fetchGitHubRepositories(username);
    return {
      user: cachedUser,
      repositories: reposResult.data || [],
      error: reposResult.error
    };
  }
  
  if (!cachedUser && cachedRepos) {
    console.log('Using cached repos data, fetching user only');
    const userResult = await fetchGitHubUser(username);
    return {
      user: userResult.data,
      repositories: cachedRepos,
      error: userResult.error
    };
  }

  // Fetch both if neither is cached
  console.log('Fetching both user and repos data');
  const [userResponse, reposResponse] = await Promise.allSettled([
    fetchGitHubUser(username),
    fetchGitHubRepositories(username)
  ]);

  const user = userResponse.status === 'fulfilled' ? userResponse.value : { data: null, error: 'Failed to fetch user data' };
  const repositories = reposResponse.status === 'fulfilled' ? reposResponse.value : { data: null, error: 'Failed to fetch repositories' };

  // Combine errors if both failed
  const errors = [];
  if (user.error) errors.push(user.error);
  if (repositories.error) errors.push(repositories.error);

  return {
    user: user.data,
    repositories: repositories.data || [],
    error: errors.length > 0 ? errors.join('; ') : null
  };
}; 