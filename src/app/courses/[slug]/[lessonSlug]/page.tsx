import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseBySlug, getNextLesson, getPreviousLesson } from "@/data/courses";

interface PageProps {
  params: Promise<{ slug: string; lessonSlug: string }>;
}

export default async function LessonPage({ params }: PageProps) {
  const { slug, lessonSlug } = await params;
  const course = getCourseBySlug(slug);
  
  if (!course) {
    notFound();
  }
  
  // Find the lesson
  let currentLesson = null;
  let currentModule = null;
  
  for (const module of course.modules) {
    const lesson = module.lessons.find(l => l.slug === lessonSlug);
    if (lesson) {
      currentLesson = lesson;
      currentModule = module;
      break;
    }
  }
  
  if (!currentLesson || !currentModule) {
    notFound();
  }
  
  const nextLesson = getNextLesson(slug, currentLesson.id);
  const previousLesson = getPreviousLesson(slug, currentLesson.id);
  
  // Get all lessons for sidebar navigation
  const allLessons = course.modules.flatMap(m => m.lessons);
  const lessonIndex = allLessons.findIndex(l => l.id === currentLesson.id);
  
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800 flex-shrink-0">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link 
              href={`/courses/${slug}`}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Course
            </Link>
            <span className="text-gray-600">|</span>
            <div>
              <h1 className="font-semibold">{course.title}</h1>
              <p className="text-sm text-gray-400">{currentModule.title}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-400">
              Lesson {lessonIndex + 1} of {allLessons.length}
            </div>
            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium transition-colors">
              Mark Complete
            </button>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Lesson Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto px-6 py-12">
            {/* Video Section */}
            <div className="aspect-video bg-gray-900 rounded-2xl overflow-hidden mb-12 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-purple-500/20 rounded-full flex items-center justify-center">
                    <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-gray-400">Video Coming Soon</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {currentLesson.duration} minutes
                  </p>
                </div>
              </div>
            </div>
            
            {/* Lesson Info */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{currentLesson.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {currentLesson.duration} minutes
                </span>
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                  Written lesson below
                </span>
              </div>
            </div>
            
            {/* Lesson Content */}
            <article className="prose prose-invert prose-lg max-w-none">
              <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700">
                <div dangerouslySetInnerHTML={{ 
                  __html: formatMarkdown(currentLesson.content) 
                }} />
              </div>
            </article>
            
            {/* Navigation */}
            <div className="flex items-center justify-between mt-12 pt-8 border-t border-gray-800">
              {previousLesson ? (
                <Link
                  href={`/courses/${slug}/${previousLesson.slug}`}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <div className="text-left">
                    <p className="text-xs text-gray-400">Previous</p>
                    <p className="font-medium">{previousLesson.title}</p>
                  </div>
                </Link>
              ) : (
                <div />
              )}
              
              {nextLesson ? (
                <Link
                  href={`/courses/${slug}/${nextLesson.slug}`}
                  className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl transition-colors"
                >
                  <div className="text-right">
                    <p className="text-xs text-purple-200">Next</p>
                    <p className="font-medium">{nextLesson.title}</p>
                  </div>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ) : (
                <Link
                  href={`/courses/${slug}`}
                  className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Course Complete!
                </Link>
              )}
            </div>
          </div>
        </main>
        
        {/* Sidebar - Lesson List */}
        <aside className="w-80 bg-gray-900 border-l border-gray-800 overflow-auto hidden lg:block">
          <div className="p-4 border-b border-gray-800 sticky top-0 bg-gray-900/95 backdrop-blur-sm">
            <h3 className="font-semibold">Course Content</h3>
            <p className="text-sm text-gray-400">{course.modules.length} modules • {allLessons.length} lessons</p>
          </div>
          
          <div className="p-4">
            {course.modules.map((module, moduleIndex) => (
              <div key={module.id} className="mb-6">
                <h4 className="text-sm font-medium text-gray-400 mb-3">
                  Module {moduleIndex + 1}: {module.title.replace(/^Module \d+: /, '')}
                </h4>
                <ul className="space-y-1">
                  {module.lessons.map((lesson) => {
                    const isActive = lesson.id === currentLesson.id;
                    return (
                      <li key={lesson.id}>
                        <Link
                          href={`/courses/${slug}/${lesson.slug}`}
                          className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                            isActive 
                              ? 'bg-purple-500/20 text-purple-300' 
                              : 'hover:bg-gray-800 text-gray-400 hover:text-white'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs ${
                            isActive 
                              ? 'bg-purple-500 text-white' 
                              : 'bg-gray-700'
                          }`}>
                            {isActive ? (
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            ) : (
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium line-clamp-2">{lesson.title}</p>
                            <p className="text-xs text-gray-500 mt-1">{lesson.duration} min</p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

// Simple markdown to HTML converter
function formatMarkdown(content: string): string {
  let html = content;
  
  // Headers
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold mt-8 mb-4">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mt-10 mb-4">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mt-10 mb-4">$1</h1>');
  
  // Bold and italic
  html = html.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  
  // Code blocks
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="bg-gray-900 p-4 rounded-lg overflow-x-auto my-4"><code class="text-sm text-green-400">$2</code></pre>');
  html = html.replace(/`([^`]+)`/g, '<code class="bg-gray-900 px-2 py-1 rounded text-purple-300 text-sm">$1</code>');
  
  // Lists
  html = html.replace(/^\d+\. (.*$)/gim, '<li class="ml-6 list-decimal mb-2">$1</li>');
  html = html.replace(/^- (.*$)/gim, '<li class="ml-6 list-disc mb-2">$1</li>');
  
  // Tables (basic)
  html = html.replace(/\|(.+)\|/g, (match) => {
    const cells = match.split('|').filter(c => c.trim());
    if (cells.every(c => c.trim().match(/^-+$/))) {
      return '';
    }
    return '<tr>' + cells.map(c => `<td class="border border-gray-700 px-4 py-2">${c.trim()}</td>`).join('') + '</tr>';
  });
  
  // Paragraphs
  html = html.replace(/\n\n/g, '</p><p class="mb-4">');
  html = '<p class="mb-4">' + html + '</p>';
  
  // Clean up empty paragraphs
  html = html.replace(/<p class="mb-4"><\/p>/g, '');
  html = html.replace(/<p class="mb-4">(\s*<(?:h[1-6]|ul|ol|li|pre|table)[^>]*>)/g, '$1');
  html = html.replace(/(<\/(?:h[1-6]|ul|ol|pre|table)>)\s*<\/p>/g, '$1');
  
  // Line breaks
  html = html.replace(/\n/g, '<br>');
  
  return html;
}
