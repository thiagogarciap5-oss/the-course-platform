'use client';

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { courses, categories } from "@/data/courses";

export default function Home() {
  const { user } = useAuth();
  const featuredCourses = courses.filter(c => c.featured);
  
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-blue-900/30 to-gray-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent" />
        
        <nav className="relative z-10 container mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center font-bold text-xl">
              TC
            </div>
            <span className="font-bold text-xl">THE Course</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/courses" className="hover:text-purple-400 transition-colors">Courses</Link>
            <Link href="/about" className="hover:text-purple-400 transition-colors">About</Link>
            {user ? (
              <Link href="/profile" className="px-5 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium transition-colors">
                My Profile
              </Link>
            ) : (
              <Link href="/auth/login" className="px-5 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium transition-colors">
                Sign In
              </Link>
            )}
          </div>
        </nav>
        
        <div className="relative z-10 container mx-auto px-6 pt-20 pb-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 rounded-full text-purple-300 text-sm mb-8">
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
              New courses added weekly
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              THE Course for
              <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Everything
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Comprehensive courses covering every topic imaginable. 
              Web development, game creation, survival skills, marketing, and more.
              Each course covers everything — not just the basics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/courses" 
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-lg shadow-purple-500/25"
              >
                Explore All Courses
              </Link>
              <Link 
                href="/courses/roblox-studio-mastery" 
                className="px-8 py-4 bg-white/10 hover:bg-white/20 rounded-xl font-semibold text-lg transition-colors backdrop-blur-sm border border-white/10"
              >
                Start with Roblox Studio
              </Link>
            </div>
            
            <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">15+</span>
                <span>Courses</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">5,000+</span>
                <span>Lessons</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">7,500+</span>
                <span>Hours of Content</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">100%</span>
                <span>Free Access</span>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Categories Section */}
      <section className="py-24 bg-gray-900/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Learn Anything, Everything</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From coding to wilderness survival, we cover every topic with comprehensive depth
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link 
                key={category.id}
                href={`/courses?category=${category.id}`}
                className="group p-6 bg-gray-800/50 hover:bg-gray-800 rounded-2xl border border-gray-700 hover:border-purple-500/50 transition-all"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-400 transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-400 text-sm">
                  {courses.filter(c => c.category === category.id).length} courses available
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Courses */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Courses</h2>
              <p className="text-gray-400">Our most comprehensive, detailed courses</p>
            </div>
            <Link 
              href="/courses"
              className="px-5 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
            >
              View All
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <Link 
                key={course.id}
                href={`/courses/${course.slug}`}
                className="group bg-gray-800/50 hover:bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-purple-500/50 transition-all"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-purple-500/80 rounded-full text-xs font-medium mb-2">
                      {course.difficulty}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-400 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {course.tagline}
                  </p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{course.totalLessons} lessons</span>
                    <span>•</span>
                    <span>{course.totalDuration} hours</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Why THE Course Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900/50 to-gray-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why THE Course?</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We don&apos;t just teach basics — we cover everything, in depth
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto mb-6 bg-purple-500/20 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Comprehensive</h3>
              <p className="text-gray-400">
                500+ lessons per course. Every tool, every feature, every technique explained.
              </p>
            </div>
            
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto mb-6 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">In-Depth</h3>
              <p className="text-gray-400">
                Video + written lessons. Every concept thoroughly explained with examples.
              </p>
            </div>
            
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto mb-6 bg-green-500/20 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Free Forever</h3>
              <p className="text-gray-400">
                All courses free now. Premium features coming soon for those who want more.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="relative bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-3xl p-12 md:p-16 text-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your Learning Journey</h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of learners mastering new skills. Your first lesson is waiting.
              </p>
              <Link 
                href="/courses/roblox-studio-mastery"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 hover:bg-gray-100 rounded-xl font-semibold text-lg transition-colors"
              >
                Start Learning Now
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center font-bold text-sm">
                TC
              </div>
              <span className="font-semibold">THE Course</span>
            </div>
            <p className="text-gray-500 text-sm">
              Free education for everyone. Built with passion.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
              <Link href="/about" className="hover:text-white transition-colors">About</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
