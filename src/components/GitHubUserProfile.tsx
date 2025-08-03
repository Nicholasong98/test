import React from 'react';
import { useGitHubApi } from '../hooks/useApi';
import { SearchInput } from './SearchInput';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';
import { formatDate } from '../utils';

const GitHubUserProfile: React.FC = () => {
  const { userData, loading, error, searchUser } = useGitHubApi();

  // Debounced search function
  const handleSearch = (query: string) => {
    if (query.trim()) {
      console.log(`GitHubUserProfile: searching for "${query.trim()}"`);
      searchUser(query.trim());
    }
  };

  // Test function to manually trigger search
  const handleTestSearch = () => {
    console.log('Testing GitHub API with "octocat"');
    searchUser('octocat');
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Search GitHub User
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Enter a GitHub username to view their profile and repositories
      </p>
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md p-3 mb-4">
        <p className="text-sm text-blue-700 dark:text-blue-300">
          💡 <strong>Demo Mode:</strong> Using mock data for demonstration. Try: octocat, facebook, google, microsoft
        </p>
      </div>

      {/* Test Button */}
      <div className="mb-4">
        <button
          onClick={handleTestSearch}
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md text-sm"
        >
          {loading ? 'Testing...' : 'Test with "octocat"'}
        </button>
      </div>

      <SearchInput
        placeholder="Enter GitHub username (e.g., octocat)"
        onSearch={handleSearch}
        debounceMs={2000}
        className="mb-6"
      />

      {loading && (
        <div className="text-center py-8">
          <LoadingSpinner size="medium" />
          <p className="mt-2 text-gray-600 dark:text-gray-400">Loading GitHub data...</p>
        </div>
      )}

      {error && (
        <div className="mb-6">
          <ErrorMessage
            message={error}
            onDismiss={() => {}} // No dismiss for search errors
            variant="error"
          />
        </div>
      )}

      {userData.user && !loading && !error && (
        <div className="space-y-6">
          {/* User Profile */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
            <div className="flex items-center space-x-4">
              <img
                src={userData.user.avatar_url}
                alt={`${userData.user.login} avatar`}
                className="w-16 h-16 rounded-full"
                loading="lazy"
              />
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  {userData.user.name || userData.user.login}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  @{userData.user.login}
                </p>
                {userData.user.bio && (
                  <p className="text-gray-700 dark:text-gray-300 mt-2">
                    {userData.user.bio}
                  </p>
                )}
                                 <div className="flex items-center space-x-4 mt-3 text-sm text-gray-600 dark:text-gray-400">
                   <span>📅 Joined {formatDate(userData.user.created_at)}</span>
                 </div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mt-6 text-center">
              <div className="bg-white dark:bg-gray-600 rounded-lg p-3">
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {userData.user.public_repos}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Repositories</div>
              </div>
              <div className="bg-white dark:bg-gray-600 rounded-lg p-3">
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {userData.user.followers}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Followers</div>
              </div>
              <div className="bg-white dark:bg-gray-600 rounded-lg p-3">
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {userData.user.following}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Following</div>
              </div>
            </div>
          </div>

          {/* Repositories */}
          {userData.repositories.length > 0 && (
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Recent Repositories
              </h4>
              <div className="space-y-3">
                {userData.repositories.slice(0, 5).map((repo) => (
                  <div
                    key={repo.id}
                    className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h5 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                          {repo.name}
                        </h5>
                        {repo.description && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            {repo.description}
                          </p>
                        )}
                        <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                          <span className="flex items-center">
                            <span className={`w-3 h-3 rounded-full mr-1 ${
                              repo.language ? 'bg-blue-500' : 'bg-gray-300'
                            }`}></span>
                            {repo.language || 'Unknown'}
                          </span>
                          <span>⭐ {repo.stargazers_count}</span>
                          <span>🔄 {repo.forks_count}</span>
                          <span>📅 {formatDate(repo.updated_at)}</span>
                        </div>
                      </div>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium"
                      >
                        View →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!userData.user && !loading && !error && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          <svg className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
          <p>Search for a GitHub user to see their profile</p>
        </div>
      )}
    </div>
  );
};

export default GitHubUserProfile; 