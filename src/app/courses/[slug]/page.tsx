import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseBySlug, categories } from "@/data/courses";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CoursePage({ params }: PageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  
  if (!course) {
    notFound();
  }
  
  const category = categories.find(c => c.id === course.category);
  
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center font-bold text-xl">
              TC
            </div>
            <span className="font-bold text-xl">THE Course</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/courses" className="hover:text-purple-400 transition-colors">Courses</Link>
            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium transition-colors">
              Start Learning
            </button>
          </div>
        </nav>
      </header>
      
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-blue-900/30 to-gray-950" />
        <div className="relative container mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium">
                  {category?.icon} {category?.name}
                </span>
                <span className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-sm font-medium">
                  {course.difficulty}
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl text-gray-300 mb-6">{course.tagline}</p>
              
              <div className="flex flex-wrap gap-6 text-sm text-gray-400 mb-8">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  {course.totalLessons} Lessons
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {course.totalDuration} Hours
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  {course.instructor}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {course.tags.slice(0, 6).map((tag) => (
                  <span 
                    key={tag}
                    className="px-3 py-1 bg-gray-800/50 rounded-full text-sm text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <Link 
                href={`/courses/${course.slug}/introduction-to-roblox-studio`}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl font-semibold text-lg transition-all"
              >
                Start Course
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-sm text-gray-300 mb-2">Preview of</p>
                <h3 className="text-xl font-semibold">Module 1: Getting Started</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Course Content */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* About */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-6">About This Course</h2>
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                    {course.description}
                  </p>
                </div>
              </div>
              
              {/* What You'll Learn */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-6">What You&apos;ll Master</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {course.modules.slice(0, 6).map((module) => (
                    <div 
                      key={module.id}
                      className="p-4 bg-gray-800/50 rounded-xl border border-gray-700"
                    >
                      <h3 className="font-semibold mb-2">{module.title}</h3>
                      <p className="text-sm text-gray-400">{module.lessons.length} lessons</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Course Modules */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Course Curriculum</h2>
                <div className="space-y-4">
                  {course.modules.map((module, moduleIndex) => (
                    <details 
                      key={module.id}
                      className="group bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden"
                    >
                      <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-800/70 transition-colors">
                        <div>
                          <span className="text-sm text-purple-400 mb-1 block">
                            Module {moduleIndex + 1}
                          </span>
                          <h3 className="text-lg font-semibold">{module.title}</h3>
                          <p className="text-sm text-gray-400 mt-1">{module.lessons.length} lessons</p>
                        </div>
                        <svg 
                          className="w-6 h-6 text-gray-400 group-open:rotate-180 transition-transform"
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <div className="border-t border-gray-700">
                        {module.lessons.slice(0, 5).map((lesson, lessonIndex) => (
                          <Link
                            key={lesson.id}
                            href={`/courses/${course.slug}/${lesson.slug}`}
                            className="flex items-center gap-4 p-4 hover:bg-gray-700/30 transition-colors border-b border-gray-700/50 last:border-b-0"
                          >
                            <div className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm font-medium">
                              {lessonIndex + 1}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium text-sm">{lesson.title}</h4>
                              <p className="text-xs text-gray-500">{lesson.duration} min</p>
                            </div>
                            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </Link>
                        ))}
                        {module.lessons.length > 5 && (
                          <div className="p-4 text-center text-sm text-gray-400 bg-gray-900/50">
                            + {module.lessons.length - 5} more lessons
                          </div>
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* CTA Card */}
                <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
                  <h3 className="text-lg font-semibold mb-4">Ready to Start?</h3>
                  <p className="text-gray-400 text-sm mb-6">
                    Join thousands of students learning {course.title.split(':')[0]} today.
                  </p>
                  <Link 
                    href={`/courses/${course.slug}/introduction-to-roblox-studio`}
                    className="block w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl font-semibold text-center transition-all"
                  >
                    Start Learning Free
                  </Link>
                </div>
                
                {/* Features */}
                <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
                  <h3 className="text-lg font-semibold mb-4">Course Features</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300 text-sm">{course.totalLessons} comprehensive lessons</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300 text-sm">Video + written content</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300 text-sm">Lifetime access</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300 text-sm">Progress tracking</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300 text-sm">100% free access</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="container mx-auto px-6 text-center">
          <Link href="/courses" className="text-purple-400 hover:text-purple-300">
            ← Back to All Courses
          </Link>
        </div>
      </footer>
    </div>
  );
}
