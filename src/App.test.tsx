import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Mock the AuthProvider to avoid complex setup
jest.mock('./context/AuthContext', () => ({
  AuthProvider: ({ children }: { children: React.ReactNode }) => <div data-testid="auth-provider">{children}</div>,
  useAuth: () => ({
    state: {
      isAuthenticated: false,
      user: null,
      loading: false,
      error: null,
    },
    login: jest.fn(),
    logout: jest.fn(),
    clearError: jest.fn(),
  }),
}));

// Mock the pages to avoid complex setup
jest.mock('./pages/LoginPage', () => ({
  __esModule: true,
  default: () => <div data-testid="login-page">Login Page</div>,
}));

jest.mock('./pages/DashboardPage', () => ({
  __esModule: true,
  default: () => <div data-testid="dashboard-page">Dashboard Page</div>,
}));

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('App Component', () => {
  test('renders without crashing', () => {
    renderWithRouter(<App />);
    expect(screen.getByTestId('auth-provider')).toBeInTheDocument();
  });

  test('has proper routing structure', () => {
    renderWithRouter(<App />);
    // The app should render without errors
    expect(document.querySelector('.App')).toBeInTheDocument();
  });
});
