import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import GitHubUserProfile from '../components/GitHubUserProfile';
import { PostsFeed } from '../components/PostsFeed';
import { HeaderThemeToggle } from '../components/ThemeToggle';
import { usePostsApi } from '../hooks/useApi';
import { usePerformance } from '../hooks/usePerformance';

const DashboardPage: React.FC = () => {
  const { state, logout } = useAuth();
  const { getMetrics } = usePerformance('DashboardPage');
  
  // Posts API hook
  const {
    posts,
    loading: postsLoading,
    error: postsError,
    hasMore,
    loadPosts,
    loadMore,
  } = usePostsApi();

  // Load initial posts on mount
  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  // Log performance metrics in development
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const metrics = getMetrics();
      console.log('[Performance] DashboardPage metrics:', metrics);
    }
  }, [getMetrics]);

  if (!state.user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                Developer Onboarding Dashboard
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Welcome back, {state.user.username}!
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <HeaderThemeToggle />
              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* GitHub Section */}
          <div>
            <GitHubUserProfile />
          </div>

          {/* Posts Section */}
          <div>
            <PostsFeed
              posts={posts}
              loading={postsLoading}
              error={postsError}
              onLoadMore={loadMore}
              hasMore={hasMore}
            />
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Development Progress
            </h2>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">Phase 1: Project Foundation ✓</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">Phase 2: Authentication System ✓</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">Phase 3: API Integration ✓</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">Phase 4: Dashboard & UI Components ✓</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">Phase 5: Polish & Optimization ✓</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage; 