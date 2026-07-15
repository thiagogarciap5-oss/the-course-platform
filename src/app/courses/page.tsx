import Link from "next/link";
import { courses, categories } from "@/data/courses";

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800">
        <nav className="container mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center font-bold text-xl">
              TC
            </div>
            <span className="font-bold text-xl">THE Course</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/courses" className="text-purple-400">Courses</Link>
            <Link href="/about" className="hover:text-purple-400 transition-colors">About</Link>
          </div>
        </nav>
      </header>
      
      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-gray-900/50 to-gray-950">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">All Courses</h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Comprehensive courses covering every topic. Each course is designed to teach everything — not just the basics.
          </p>
        </div>
      </section>
      
      {/* Categories Filter */}
      <section className="py-8 border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/courses"
              className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium"
            >
              All Courses
            </Link>
            {categories.map((category) => (
              <Link 
                key={category.id}
                href={`/courses?category=${category.id}`}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg font-medium transition-colors"
              >
                {category.icon} {category.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Course Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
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
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    <span className="inline-block px-3 py-1 bg-purple-500/80 rounded-full text-xs font-medium">
                      {course.difficulty}
                    </span>
                    <span className="inline-block px-3 py-1 bg-gray-900/80 rounded-full text-xs font-medium">
                      {categories.find(c => c.id === course.category)?.icon} {course.category}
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
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-4">
                      <span>{course.totalLessons} lessons</span>
                      <span>•</span>
                      <span>{course.totalDuration}h</span>
                    </div>
                    <span className="text-purple-400 group-hover:translate-x-1 transition-transform">
                      View Course →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-500 text-sm">
            More courses added regularly. Stay tuned!
          </p>
        </div>
      </footer>
    </div>
  );
}
