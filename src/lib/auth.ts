// Simple client-side auth for demo purposes
// In production, use NextAuth.js or similar

export interface User {
  id: string;
  email: string;
  name: string;
  progress: Record<string, Progress>;
  bookmarks: string[];
  createdAt: string;
}

export interface Progress {
  lessonId: string;
  completed: boolean;
  completedAt?: string;
  watchTime: number;
}

const STORAGE_KEY = 'the-course-user';

export function getUser(): User | null {
  if (typeof window === 'undefined') return null;
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export function createUser(email: string, name: string): User {
  const user: User = {
    id: crypto.randomUUID(),
    email,
    name,
    progress: {},
    bookmarks: [],
    createdAt: new Date().toISOString(),
  };
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
}

export function updateUser(user: User): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function markLessonComplete(userId: string, lessonId: string): void {
  const user = getUser();
  if (!user) return;
  
  user.progress[lessonId] = {
    lessonId,
    completed: true,
    completedAt: new Date().toISOString(),
    watchTime: 0,
  };
  
  updateUser(user);
}

export function toggleBookmark(userId: string, lessonId: string): boolean {
  const user = getUser();
  if (!user) return false;
  
  const index = user.bookmarks.indexOf(lessonId);
  if (index === -1) {
    user.bookmarks.push(lessonId);
  } else {
    user.bookmarks.splice(index, 1);
  }
  
  updateUser(user);
  return user.bookmarks.includes(lessonId);
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getProgress(userId: string, lessonId: string): Progress | null {
  const user = getUser();
  if (!user) return null;
  return user.progress[lessonId] || null;
}

export function getCompletedCount(userId: string): number {
  const user = getUser();
  if (!user) return 0;
  return Object.values(user.progress).filter(p => p.completed).length;
}
