import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  hasRole: (role: UserRole) => boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored authentication token
    const token = localStorage.getItem('authToken');
    if (token) {
      // In a real app, validate token with backend
      const mockUser: User = {
        id: '1',
        email: 'john.doe@university.edu',
        firstName: 'John',
        lastName: 'Doe',
        role: UserRole.RESEARCHER,
        department: 'Computer Science',
        expertise: ['Machine Learning', 'Data Science'],
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
        lastLogin: new Date().toISOString()
      };
      setUser(mockUser);
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Mock login - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser: User = {
        id: '1',
        email,
        firstName: 'John',
        lastName: 'Doe',
        role: email.includes('admin') ? UserRole.ADMINISTRATOR : 
              email.includes('reviewer') ? UserRole.REVIEWER : UserRole.RESEARCHER,
        department: 'Computer Science',
        expertise: ['Machine Learning', 'Data Science'],
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
        lastLogin: new Date().toISOString()
      };
      
      setUser(mockUser);
      localStorage.setItem('authToken', 'mock-jwt-token');
    } catch (error) {
      throw new Error('Login failed');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authToken');
  };

  const isAuthenticated = !!user;

  const hasRole = (role: UserRole) => {
    return user?.role === role;
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated,
    hasRole,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};