
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { User, AccountType } from '../types';
import { MOCK_USERS } from '../services/mockApi';

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<User | null>;
  signup: (details: Omit<User, 'id' | 'following' | 'profilePicture' | 'bio' | 'skills'>) => Promise<User | null>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, pass: string): Promise<User | null> => {
    // Mock API call
    return new Promise(resolve => {
      setTimeout(() => {
        const foundUser = MOCK_USERS.find(u => u.email === email);
        if (foundUser) {
          setUser(foundUser);
          resolve(foundUser);
        } else {
          resolve(null);
        }
      }, 500);
    });
  };

  const signup = async (details: Omit<User, 'id' | 'following' | 'profilePicture'| 'bio' | 'skills'>): Promise<User | null> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const newUser: User = {
          ...details,
          id: `user_${Date.now()}`,
          following: [],
          profilePicture: `https://i.pravatar.cc/150?u=${Date.now()}`,
          bio: 'New user on Gyan Setu!',
          skills: details.accountType === AccountType.Guru ? ['Life Experience'] : undefined
        };
        // In a real app, this would be saved to a DB
        MOCK_USERS.push(newUser); 
        setUser(newUser);
        resolve(newUser);
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
