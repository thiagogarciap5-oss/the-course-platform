export interface Lesson {
  id: string;
  title: string;
  slug: string;
  duration: number; // in minutes
  videoUrl?: string;
  content: string; // Markdown content
  resources?: Resource[];
  order: number;
}

export interface Resource {
  title: string;
  url: string;
  type: 'pdf' | 'link' | 'download';
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  order: number;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  thumbnail: string;
  category: 'tech' | 'nature' | 'business' | 'creative';
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'all-levels';
  totalLessons: number;
  totalDuration: number; // in hours
  instructor: string;
  modules: Module[];
  featured: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  progress: Record<string, LessonProgress>;
  bookmarks: string[]; // lesson IDs
  createdAt: string;
}

export interface LessonProgress {
  completed: boolean;
  completedAt?: string;
  watchTime?: number; // seconds watched
  notes?: string;
}
