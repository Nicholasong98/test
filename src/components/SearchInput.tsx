import React, { useState, useCallback, forwardRef } from 'react';
import { useDebounce } from '../hooks/useDebounce';

interface SearchInputProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  debounceMs?: number;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ 
    placeholder = 'Search...', 
    onSearch, 
    debounceMs = 300, 
    disabled = false,
    className = '',
    'aria-label': ariaLabel = 'Search input'
  }, ref) => {
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, debounceMs);

    // Trigger search when debounced query changes
    React.useEffect(() => {
      if (debouncedQuery.trim() && debouncedQuery.length >= 3) {
        console.log(`SearchInput: triggering search for "${debouncedQuery.trim()}"`);
        onSearch(debouncedQuery.trim());
      }
    }, [debouncedQuery, onSearch]);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(e.target.value);
    }, []);

    const handleSubmit = useCallback((e: React.FormEvent) => {
      e.preventDefault();
      if (query.trim()) {
        onSearch(query.trim());
      }
    }, [query, onSearch]);

    const handleClear = useCallback(() => {
      setQuery('');
    }, []);

    return (
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <input
            ref={ref}
            type="text"
            value={query}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            aria-label={ariaLabel}
            className={`form-input w-full pr-10 ${className}`}
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              aria-label="Clear search"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}
        </div>
      </form>
    );
  }
);

SearchInput.displayName = 'SearchInput'; 