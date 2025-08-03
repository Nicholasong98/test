# Developer Onboarding Test - AI Company

A React TypeScript application demonstrating authentication and API integration using publicly available services.

## 🚀 Features

### ✅ Completed Features

#### Authentication System
- Mock authentication (accepts any non-empty credentials)
- localStorage session persistence
- Protected routes with redirect logic
- Login/logout functionality
- Error handling and loading states

#### GitHub API Integration
- Search GitHub users by username
- Display user profile with avatar, bio, and stats
- Show user's public repositories (first 10)
- Repository details with stars, forks, and language
- Error handling for rate limits and user not found

#### JSONPlaceholder API Integration
- Fetch posts with author information
- Infinite scroll pagination
- Post details with author avatars
- Load more functionality
- Error handling and loading states

#### Dark/Light Theme Toggle
- **Theme Context** - Complete theme management system
- **Theme Toggle Button** - Animated sun/moon icon with smooth transitions
- **System Preference Detection** - Automatically detects user's system theme
- **localStorage Persistence** - Remembers user's theme preference
- **Comprehensive Dark Mode** - All components support dark theme
- **Smooth Transitions** - CSS transitions for theme switching

#### Performance Optimizations
- **Error Boundaries** - Comprehensive error handling with fallback UI
- **Debounced Search** - Optimized search input with 500ms debounce
- **Scroll Position Hook** - Performance-optimized scroll detection
- **Virtual List Component** - Ready for large data sets
- **Performance Monitoring** - Development-time render tracking
- **Lazy Loading** - Code splitting with React.lazy and Suspense
- **Optimized Hooks** - Custom hooks for localStorage and API calls

#### UI/UX Features
- Responsive design (mobile and desktop)
- Modern, clean interface with dark/light themes
- Loading spinners and error messages
- Professional styling with CSS utilities
- TypeScript for type safety
- Smooth animations and transitions
- Accessibility features (ARIA labels, focus management)

## 🛠️ Technology Stack

- **Frontend**: React 19 with TypeScript
- **Routing**: React Router DOM
- **State Management**: React Context API (Auth + Theme)
- **Styling**: Custom CSS with utility classes and CSS variables
- **APIs**: GitHub REST API, JSONPlaceholder API
- **Build Tool**: Create React App
- **Performance**: Error boundaries, debouncing, virtual scrolling

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd developer-onboarding-test
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ErrorBoundary.tsx
│   ├── GitHubUserProfile.tsx
│   ├── LoadingSpinner.tsx
│   ├── PostsFeed.tsx
│   ├── ProtectedRoute.tsx
│   ├── SearchInput.tsx
│   ├── ThemeToggle.tsx
│   └── VirtualList.tsx
├── context/            # React Context providers
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
├── hooks/              # Custom React hooks
│   ├── useApi.ts
│   ├── useDebounce.ts
│   ├── useLocalStorage.ts
│   ├── usePerformance.ts
│   └── useScrollPosition.ts
├── pages/              # Page components
│   ├── DashboardPage.tsx
│   └── LoginPage.tsx
├── services/           # API service functions
│   ├── github.ts
│   └── posts.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   └── index.ts
└── App.tsx            # Main application component
```

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 🌐 API Integration

### GitHub API
- **Base URL**: `https://api.github.com`
- **Endpoints**:
  - `GET /users/{username}` - Get user profile
  - `GET /users/{username}/repos` - Get user repositories
- **Rate Limiting**: 60 requests/hour for unauthenticated requests
- **Error Handling**: User not found, rate limit exceeded, network errors

### JSONPlaceholder API
- **Base URL**: `https://jsonplaceholder.typicode.com`
- **Endpoints**:
  - `GET /users` - Get all users
  - `GET /posts?_start={start}&_limit={limit}` - Get paginated posts
- **Features**: Pagination, author information, error handling

## 🎨 Theme System

### Features
- **Automatic Detection**: Detects system theme preference
- **Manual Toggle**: User can switch between light/dark themes
- **Persistence**: Theme choice saved in localStorage
- **Smooth Transitions**: CSS transitions for theme switching
- **Comprehensive Coverage**: All components support both themes

### Usage
- Click the theme toggle button in the header
- Theme automatically syncs with system preference
- Theme persists across browser sessions

## ⚡ Performance Features

### Error Handling
- **Error Boundaries**: Catch and display errors gracefully
- **Fallback UI**: User-friendly error messages
- **Development Details**: Error stack traces in development mode

### Search Optimization
- **Debounced Input**: 500ms delay to reduce API calls
- **Clear Button**: Easy way to reset search
- **Accessibility**: Proper ARIA labels and keyboard navigation

### Scroll Performance
- **Optimized Detection**: Uses requestAnimationFrame for smooth scrolling
- **Near Bottom Detection**: Automatically loads more content
- **Passive Listeners**: Better scroll performance

### Memory Management
- **Performance Monitoring**: Track render times and memory usage
- **Lazy Loading**: Code splitting for better initial load times
- **Virtual Scrolling**: Ready for large datasets

## 🎯 Development Progress

### Phase 1: Project Foundation ✅
- React + TypeScript setup
- Project structure and routing
- Basic styling system
- State management architecture

### Phase 2: Authentication System ✅
- Login page with form validation
- Mock authentication logic
- localStorage session management
- Protected routes
- Logout functionality

### Phase 3: API Integration ✅
- GitHub API service with error handling
- JSONPlaceholder API service with pagination
- Custom hooks for API management
- User profile and posts components
- Search functionality

### Phase 4: Dashboard & UI Components ✅
- **Theme System**: Complete dark/light theme implementation
- **Theme Toggle**: Animated toggle button with smooth transitions
- **Dark Mode Support**: All components support dark theme
- **Enhanced UI**: Improved styling and user experience
- **Responsive Design**: Mobile and desktop optimization

### Phase 5: Polish & Optimization ✅
- **Error Boundaries**: Comprehensive error handling system
- **Performance Hooks**: Debouncing, scroll optimization, localStorage
- **Search Component**: Optimized search with debouncing
- **Virtual List**: Ready for large datasets
- **Performance Monitoring**: Development-time metrics
- **Code Splitting**: Lazy loading for better performance
- **Type Safety**: Full TypeScript implementation

## 🧪 Testing

The application includes basic tests for the main App component. Run tests with:

```bash
npm test
```

## 🚀 Deployment

Build the application for production:

```bash
npm run build
```

The build folder contains the optimized production files that can be deployed to any static hosting service.

## 📝 Notes

- **Authentication**: Uses mock authentication for demo purposes
- **API Keys**: No API keys required for basic functionality
- **Rate Limiting**: GitHub API has rate limits for unauthenticated requests
- **Responsive**: Works on mobile and desktop devices
- **TypeScript**: Full type safety throughout the application
- **Theme Support**: Complete dark/light theme system with persistence
- **Performance**: Optimized for smooth user experience
- **Error Handling**: Comprehensive error boundaries and fallbacks

## 🤝 Contributing

This is a test project for developer onboarding. The codebase demonstrates:

- Modern React patterns and best practices
- TypeScript implementation
- API integration and error handling
- Responsive design with theme support
- Performance optimizations and monitoring
- Clean, maintainable code structure
- Context API for state management
- Error boundaries and fallback UI

## 📄 License

This project is created for demonstration purposes.
