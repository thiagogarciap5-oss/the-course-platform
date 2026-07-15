'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, getUser, createUser, logout as authLogout, markLessonComplete, toggleBookmark } from '@/lib/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, name: string) => void;
  logout: () => void;
  completeLesson: (lessonId: string) => void;
  toggleBookmarkLesson: (lessonId: string) => void;
  isLessonCompleted: (lessonId: string) => boolean;
  isLessonBookmarked: (lessonId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing user on mount
    const storedUser = getUser();
    setUser(storedUser);
    setLoading(false);
  }, []);

  const login = (email: string, name: string) => {
    const newUser = createUser(email, name);
    setUser(newUser);
  };

  const logout = () => {
    authLogout();
    setUser(null);
  };

  const completeLesson = (lessonId: string) => {
    if (user) {
      markLessonComplete(user.id, lessonId);
      setUser(getUser());
    }
  };

  const toggleBookmarkLesson = (lessonId: string) => {
    if (user) {
      toggleBookmark(user.id, lessonId);
      setUser(getUser());
    }
  };

  const isLessonCompleted = (lessonId: string): boolean => {
    if (!user) return false;
    return user.progress[lessonId]?.completed || false;
  };

  const isLessonBookmarked = (lessonId: string): boolean => {
    if (!user) return false;
    return user.bookmarks.includes(lessonId);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        completeLesson,
        toggleBookmarkLesson,
        isLessonCompleted,
        isLessonBookmarked,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
