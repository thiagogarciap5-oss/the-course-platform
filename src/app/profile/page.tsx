'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useEffect } from 'react';
import { courses } from '@/data/courses';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
    }
  }, [user, router]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  // Calculate stats
  const totalLessons = courses.reduce((acc, course) => acc + course.totalLessons, 0);
  const completedLessons = Object.values(user.progress).filter(p => p.completed).length;
  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center font-bold text-xl">
              TC
            </div>
            <span className="font-bold text-xl">THE Course</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/courses" className="hover:text-purple-400 transition-colors">Courses</Link>
            <button
              onClick={logout}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
            >
              Sign Out
            </button>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Profile Header */}
        <div className="flex items-center gap-6 mb-12">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-3xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-3xl font-bold">{user.name}</h1>
            <p className="text-gray-400">{user.email}</p>
            <p className="text-sm text-gray-500 mt-1">
              Member since {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="text-3xl font-bold text-purple-400 mb-2">{completedLessons}</div>
            <p className="text-gray-400">Lessons Completed</p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="text-3xl font-bold text-blue-400 mb-2">{user.bookmarks.length}</div>
            <p className="text-gray-400">Bookmarked Lessons</p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="text-3xl font-bold text-green-400 mb-2">{totalLessons}</div>
            <p className="text-gray-400">Total Available</p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="text-3xl font-bold text-yellow-400 mb-2">{progressPercent}%</div>
            <p className="text-gray-400">Overall Progress</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 mb-12">
          <h2 className="text-xl font-semibold mb-4">Your Learning Journey</h2>
          <div className="h-4 bg-gray-900 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-gray-400 text-sm mt-2">
            {completedLessons} of {totalLessons} lessons completed
          </p>
        </div>

        {/* Continue Learning */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-6">Continue Learning</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {courses.slice(0, 3).map((course) => {
              const courseLessons = course.modules.flatMap(m => m.lessons);
              const completed = courseLessons.filter(l => user.progress[l.id]?.completed).length;
              const percent = courseLessons.length > 0 ? Math.round((completed / courseLessons.length) * 100) : 0;
              
              return (
                <Link
                  key={course.id}
                  href={`/courses/${course.slug}`}
                  className="bg-gray-800/50 rounded-xl overflow-hidden border border-gray-700 hover:border-purple-500/50 transition-all"
                >
                  <div className="aspect-video relative">
                    <img 
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-2 line-clamp-1">{course.title}</h3>
                    <div className="h-2 bg-gray-900 rounded-full overflow-hidden mb-2">
                      <div 
                        className="h-full bg-purple-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <p className="text-sm text-gray-400">{percent}% complete</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Account Settings */}
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-semibold mb-6">Account Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg">
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-gray-400">{user.email}</p>
              </div>
              <button className="text-purple-400 hover:text-purple-300 text-sm">
                Edit Profile
              </button>
            </div>
            <div className="p-4 bg-gray-900/50 rounded-lg">
              <p className="text-sm text-gray-400">
                <span className="text-purple-400">Free Tier:</span> You have access to all courses with unlimited progress tracking.
              </p>
            </div>
            <div className="p-4 bg-gray-900/50 rounded-lg">
              <p className="text-sm text-gray-400">
                <span className="text-yellow-400">Premium ($1/month):</span> Coming soon! Get exclusive features, certifications, and more.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
