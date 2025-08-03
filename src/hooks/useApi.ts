import { useState, useCallback } from 'react';
import { GitHubUser, GitHubRepository, PostWithAuthor } from '../types';
import { fetchGitHubUserData } from '../services/github';
import { fetchPostsWithAuthors } from '../services/posts';

// Generic API hook
export const useApi = <T>({ initialData }: { initialData: T }) => {
  const [data, setData] = useState<T>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (apiCall: () => Promise<T>) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiCall();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, execute };
};

// GitHub API hook
export const useGitHubApi = () => {
  const [userData, setUserData] = useState<{
    user: GitHubUser | null;
    repositories: GitHubRepository[];
  }>({ user: null, repositories: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchUser = useCallback(async (username: string) => {
    if (!username.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await fetchGitHubUserData(username.trim());
      
      if (result.error) {
        setError(result.error);
        setUserData({ user: null, repositories: [] });
      } else {
        setUserData({
          user: result.user,
          repositories: result.repositories
        });
        setError(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch GitHub data');
      setUserData({ user: null, repositories: [] });
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    userData,
    loading,
    error,
    searchUser,
  };
};

// Posts API hook
export const usePostsApi = () => {
  const [posts, setPosts] = useState<PostWithAuthor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    setCurrentPage(0);
    
    try {
      const result = await fetchPostsWithAuthors(0, 10);
      setPosts(result);
      setHasMore(result.length === 10);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const nextPage = currentPage + 1;
      const result = await fetchPostsWithAuthors(nextPage * 10, 10);
      
      if (result.length > 0) {
        setPosts(prev => [...prev, ...result]);
        setCurrentPage(nextPage);
        setHasMore(result.length === 10);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load more posts');
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, currentPage]);

  return {
    posts,
    loading,
    error,
    hasMore,
    loadPosts,
    loadMore,
  };
}; 