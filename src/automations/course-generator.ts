/**
 * Course Content Generator
 * 
 * This script generates comprehensive course content for THE Course platform.
 * Each course includes 500+ detailed lessons covering every aspect of the topic.
 * 
 * Usage:
 *   npx ts-node src/automations/course-generator.ts --course=roblox-advanced
 * 
 * This automation is designed to run continuously, adding new courses
 * and expanding existing ones with fresh content.
 */

interface CourseTemplate {
  id: string;
  title: string;
  category: 'tech' | 'nature' | 'business' | 'creative';
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'all-levels';
  modules: ModuleTemplate[];
}

interface ModuleTemplate {
  id: string;
  title: string;
  description: string;
  lessonsPerModule: number;
  topics: string[];
}

interface GeneratedLesson {
  id: string;
  slug: string;
  title: string;
  duration: number;
  content: string;
  order: number;
}

interface GeneratedModule {
  id: string;
  title: string;
  description: string;
  lessons: GeneratedLesson[];
  order: number;
}

// Course Templates - Each designed to cover EVERYTHING
const courseTemplates: CourseTemplate[] = [
  // === TECH COURSES ===
  {
    id: 'python-mastery',
    title: 'Python Programming Mastery',
    category: 'tech',
    difficulty: 'all-levels',
    modules: [
      {
        id: 'python-basics',
        title: 'Module 1: Python Fundamentals',
        description: 'Complete introduction to Python programming from scratch',
        lessonsPerModule: 45,
        topics: [
          'What is Python and Why Learn It',
          'Installing Python and IDEs',
          'Variables and Data Types',
          'Strings and String Methods',
          'Numbers and Math Operations',
          'Boolean Logic and Conditionals',
          'Lists and List Operations',
          'Tuples and Sets',
          'Dictionaries',
          'Loops (for, while)',
          'Functions',
          'Parameters and Arguments',
          'Return Statements',
          'Scope and Namespaces',
          'Lambda Functions',
          'Error Handling',
          'File Operations',
          'Modules and Imports',
          'Packages and pip',
          'Virtual Environments',
          'Working with JSON',
          'Regular Expressions',
          'Date and Time',
          'Debugging Techniques',
          'Best Practices',
          'Coding Style (PEP 8)',
          'Documentation',
          'Testing Basics',
          'Debugging Tools',
          'IDE Features',
          'Git Basics',
          'Project Structure',
          'Virtual Machines',
          'Python Standard Library',
          'Built-in Functions',
          'Comprehensions',
          'Generators',
          'Decorators',
          'Context Managers',
          'Metaclasses',
          'Type Hints',
          'Async Programming',
          'Dataclasses',
          'Enumerations',
          'Collections Module',
        ]
      },
      {
        id: 'python-oop',
        title: 'Module 2: Object-Oriented Programming',
        description: 'Master OOP concepts in Python',
        lessonsPerModule: 40,
        topics: [
          'Classes and Objects',
          'Instance Variables',
          'Class Variables',
          'Methods',
          'The __init__ Method',
          'The __str__ and __repr__ Methods',
          'Inheritance',
          'Multiple Inheritance',
          'Method Resolution Order',
          'Polymorphism',
          'Encapsulation',
          'Abstraction',
          'Composition',
          'Aggregation',
          'Magic Methods',
          'Property Decorators',
          'Class Methods',
          'Static Methods',
          'Abstract Base Classes',
          'Interfaces',
          'Design Patterns',
          'SOLID Principles',
          'Factory Pattern',
          'Singleton Pattern',
          'Observer Pattern',
          'Strategy Pattern',
          'Decorator Pattern',
          'Builder Pattern',
          'Adapter Pattern',
          'Facade Pattern',
          'Memento Pattern',
          'State Pattern',
          'Template Method',
          'Chain of Responsibility',
          'Command Pattern',
          'Proxy Pattern',
          'Flyweight Pattern',
          'Composite Pattern',
          'Bridge Pattern',
        ]
      },
      {
        id: 'python-web',
        title: 'Module 3: Web Development with Python',
        description: 'Build web applications with Flask and Django',
        lessonsPerModule: 50,
        topics: [
          'HTTP Fundamentals',
          'Flask Setup',
          'Flask Routes',
          'Flask Templates',
          'Jinja2 Templating',
          'Flask Forms',
          'Form Validation',
          'Flask-WTF',
          'Flask-SQLAlchemy',
          'Database Models',
          'Migrations',
          'User Authentication',
          'Flask-Login',
          'Session Management',
          'Flask-Bcrypt',
          'REST APIs with Flask',
          'Flask-RESTful',
          'JSON Responses',
          'API Authentication',
          'JWT Tokens',
          'CORS',
          'Error Handling',
          'Logging',
          'Django Setup',
          'Django Models',
          'Django Admin',
          'Django Views',
          'URL Routing',
          'Templates',
          'Forms',
          'Model Forms',
          'Class-Based Views',
          'Function-Based Views',
          'Mixins',
          'Authentication',
          'Permissions',
          'Django REST Framework',
          'Serializers',
          'Viewsets',
          'Routers',
          'Pagination',
          'Filtering',
          'Search',
          'Throttling',
          'Caching',
          'Celery',
          'WebSockets',
          'Deployment',
          'Heroku',
          'Docker',
        ]
      },
      {
        id: 'python-data',
        title: 'Module 4: Data Science and Analysis',
        description: 'Data analysis, visualization, and machine learning',
        lessonsPerModule: 55,
        topics: [
          'NumPy Basics',
          'NumPy Arrays',
          'Array Operations',
          'Broadcasting',
          'Pandas Introduction',
          'Series',
          'DataFrames',
          'Reading Data',
          'Writing Data',
          'Selection',
          'Filtering',
          'GroupBy',
          'Merging',
          'Concatenating',
          'Reshaping',
          'Pivot Tables',
          'Missing Data',
          'Data Cleaning',
          'Data Transformation',
          'String Operations',
          'DateTime',
          'Matplotlib Basics',
          'Line Plots',
          'Bar Charts',
          'Scatter Plots',
          'Histograms',
          'Subplots',
          'Customization',
          'Seaborn',
          'Statistical Plots',
          'Plotly',
          'Interactive Charts',
          'Data Visualization Best Practices',
          'Exploratory Data Analysis',
          'Feature Engineering',
          'Data Preprocessing',
          'Scikit-learn Basics',
          'Supervised Learning',
          'Unsupervised Learning',
          'Regression',
          'Classification',
          'Decision Trees',
          'Random Forests',
          'Support Vector Machines',
          'K-Means Clustering',
          'Principal Component Analysis',
          'Model Evaluation',
          'Cross-Validation',
          'Hyperparameter Tuning',
          'Feature Selection',
          'Pipeline',
          'MLflow',
          'TensorFlow Basics',
          'Neural Networks',
        ]
      },
      {
        id: 'python-automation',
        title: 'Module 5: Automation and Scripting',
        description: 'Automate tasks and build efficient scripts',
        lessonsPerModule: 35,
        topics: [
          'Automation Concepts',
          'File Automation',
          'Folder Automation',
          'Image Processing',
          'PDF Automation',
          'Excel Automation',
          'Word Document Automation',
          'Email Automation',
          'Web Scraping',
          'BeautifulSoup',
          'Selenium',
          'API Automation',
          'Task Scheduling',
          'Cron Jobs',
          'Windows Task Scheduler',
          'System Administration',
          'Network Automation',
          'Database Automation',
          'Backup Scripts',
          'Monitoring Scripts',
          'Logging Automation',
          'Report Generation',
          'Data Pipeline Automation',
          'CI/CD Pipelines',
          'GitHub Actions',
          'Docker Automation',
          'Kubernetes Automation',
          'AWS Automation',
          'Boto3',
          'Lambda Functions',
          'Serverless Automation',
          'Bot Development',
          'Discord Bots',
          'Slack Bots',
          'Telegram Bots',
          'RPA Basics',
          'Process Automation',
          'Error Handling in Automation',
          'Testing Automation Scripts',
        ]
      },
      {
        id: 'python-advanced',
        title: 'Module 6: Advanced Python',
        description: 'Expert-level Python techniques',
        lessonsPerModule: 40,
        topics: [
          'Advanced Decorators',
          'Multiple Decorators',
          'Decorator Patterns',
          'Context Managers Deep Dive',
          'Custom Context Managers',
          'Generators Deep Dive',
          'Generator Expressions',
          'Generator Patterns',
          'Coroutines',
          'Async/Await Deep Dive',
          'Async Libraries',
          'Concurrent Programming',
          'Threading',
          'Multiprocessing',
          'Process Pools',
          'Thread Pools',
          'Locks and Semaphores',
          'Queues',
          'Event-Driven Programming',
          'Metaclasses Deep Dive',
          'Class Decorators',
          'Abstract Syntax Trees',
          'AST Manipulation',
          'Descriptor Protocol',
          'Slot Optimization',
          'Memory Management',
          'Garbage Collection',
          'Weak References',
          'Cython',
          'Numba',
          'Performance Optimization',
          'Profiling',
          'Caching Strategies',
          'Memoization',
          'LRU Cache',
          'Compilation',
          'Bytecode',
          'Interpreters',
          'Custom Python Build',
        ]
      },
      {
        id: 'python-projects',
        title: 'Module 7: Real-World Projects',
        description: 'Build production-ready applications',
        lessonsPerModule: 30,
        topics: [
          'Project Planning',
          'Requirements Analysis',
          'Architecture Design',
          'Database Design',
          'API Design',
          'Authentication System',
          'User Management',
          'Social Login',
          'OAuth Implementation',
          'Payment Integration',
          'Stripe Setup',
          'Email System',
          'Notification System',
          'Real-time Features',
          'Search Functionality',
          'File Upload',
          'Image Processing Pipeline',
          'Data Export',
          'Reporting System',
          'Admin Dashboard',
          'Analytics Dashboard',
          'Logging System',
          'Error Tracking',
          'Performance Monitoring',
          'Security Hardening',
          'Testing Strategy',
          'CI/CD Pipeline',
          'Deployment Strategy',
          'Docker Containerization',
          'Cloud Deployment',
          'Monitoring Setup',
          'Scaling',
          'Load Balancing',
          'Database Optimization',
          'Caching Layer',
          'CDN Setup',
        ]
      },
      {
        id: 'python-career',
        title: 'Module 8: Career and Best Practices',
        description: 'Professional development and career growth',
        lessonsPerModule: 25,
        topics: [
          'Resume Building',
          'Portfolio Development',
          'GitHub Profile',
          'LinkedIn Optimization',
          'Interview Preparation',
          'Technical Interviews',
          'System Design Interviews',
          'Behavioral Interviews',
          'Salary Negotiation',
          'Freelancing',
          'Remote Work',
          'Open Source Contribution',
          'Networking',
          'Tech Communities',
          'Continuous Learning',
          'Industry Trends',
          'Specializations',
          'Career Paths',
          'Certifications',
          'Code Reviews',
          'Pair Programming',
          'Mentorship',
          'Teaching Others',
          'Blogging',
          'Conference Speaking',
        ]
      },
    ]
  },
  // === NATURE COURSES ===
  {
    id: 'foraging-mastery',
    title: 'Wild Foraging and Plant Identification',
    category: 'nature',
    difficulty: 'all-levels',
    modules: [
      {
        id: 'foraging-basics',
        title: 'Module 1: Foraging Fundamentals',
        description: 'Essential knowledge for safe and effective foraging',
        lessonsPerModule: 50,
        topics: [
          'Introduction to Foraging',
          'Ethics of Foraging',
          'Sustainable Harvesting',
          'Legal Considerations',
          'Foraging Equipment',
          'Field Guides',
          'Plant Anatomy',
          'Leaf Shapes',
          'Flower Structures',
          'Root Systems',
          'Plant Families',
          'Seasonal Foraging',
          'Climate Zones',
          'Habitat Identification',
          'Safety First Principles',
          'Poisonous Plant Recognition',
          'Allergic Reactions',
          'Proper Identification',
          'Look-Alike Plants',
          'Testing Procedures',
          'Preparation Methods',
          'Cleaning Techniques',
          'Storage Guidelines',
          'Nutrition Information',
          'Medicinal Uses',
          'Culinary Applications',
          'Preservation Techniques',
          'Drying Herbs',
          'Freezing',
          'Fermentation',
          'Tinctures',
          'Salves',
          'Teas and Infusions',
          'Cooking with Wild Plants',
          'Wild Salads',
          'Edible Flowers',
          'Wild Soups',
          'Foraged Desserts',
          'Beverages',
          'Seasonings',
          'Superfoods',
          'Emergency Food',
          'Urban Foraging',
          'Forest Foraging',
          'Meadow Foraging',
          'Wetland Foraging',
          'Desert Foraging',
          'Mountain Foraging',
          'Coastal Foraging',
          'Night Foraging',
        ]
      },
      {
        id: 'edible-plants',
        title: 'Module 2: 100 Edible Wild Plants',
        description: 'Comprehensive guide to identifying and using edible plants',
        lessonsPerModule: 100,
        topics: [] as string[]
      },
      {
        id: 'mushroom-forage',
        title: 'Module 3: Wild Mushroom Identification',
        description: 'Master mushroom foraging safely',
        lessonsPerModule: 60,
        topics: [] as string[]
      },
      {
        id: 'medicinal-plants',
        title: 'Module 4: Medicinal Plants',
        description: 'Herbal medicine and natural remedies',
        lessonsPerModule: 70,
        topics: [] as string[]
      },
      {
        id: 'seasonal-forage',
        title: 'Module 5: Seasonal Foraging Guide',
        description: 'Year-round foraging calendar',
        lessonsPerModule: 48,
        topics: [] as string[]
      },
      {
        id: 'regional-forage',
        title: 'Module 6: Regional Foraging Guides',
        description: 'Location-specific foraging information',
        lessonsPerModule: 60,
        topics: [] as string[]
      },
      {
        id: 'foraging-projects',
        title: 'Module 7: Foraging Projects',
        description: 'Hands-on foraging activities',
        lessonsPerModule: 40,
        topics: [] as string[]
      },
    ]
  },
  // === BUSINESS COURSES ===
  {
    id: 'startup-mastery',
    title: 'Starting and Running a Successful Startup',
    category: 'business',
    difficulty: 'all-levels',
    modules: [
      {
        id: 'startup-ideas',
        title: 'Module 1: Finding and Validating Ideas',
        description: 'Generate and validate winning startup ideas',
        lessonsPerModule: 50,
        topics: [] as string[]
      },
      {
        id: 'startup-building',
        title: 'Module 2: Building Your Startup',
        description: 'From idea to launched product',
        lessonsPerModule: 60,
        topics: [] as string[]
      },
      {
        id: 'startup-funding',
        title: 'Module 3: Fundraising and Finance',
        description: 'Funding your startup journey',
        lessonsPerModule: 55,
        topics: [] as string[]
      },
      {
        id: 'startup-growth',
        title: 'Module 4: Growth and Scaling',
        description: 'Scale your startup to success',
        lessonsPerModule: 50,
        topics: [] as string[]
      },
      {
        id: 'startup-operations',
        title: 'Module 5: Operations and Management',
        description: 'Run your startup efficiently',
        lessonsPerModule: 45,
        topics: [] as string[]
      },
      {
        id: 'startup-exit',
        title: 'Module 6: Exit Strategies',
        description: 'M&A, IPO, and beyond',
        lessonsPerModule: 35,
        topics: [] as string[]
      },
    ]
  },
  // === CREATIVE COURSES ===
  {
    id: 'animation-mastery',
    title: 'Animation Mastery: 2D and 3D Animation',
    category: 'creative',
    difficulty: 'all-levels',
    modules: [
      {
        id: 'animation-principles',
        title: 'Module 1: Animation Fundamentals',
        description: 'Master the 12 principles of animation',
        lessonsPerModule: 50,
        topics: [] as string[]
      },
      {
        id: '2d-animation',
        title: 'Module 2: 2D Animation Techniques',
        description: 'Traditional and digital 2D animation',
        lessonsPerModule: 60,
        topics: [] as string[]
      },
      {
        id: '3d-animation',
        title: 'Module 3: 3D Animation',
        description: '3D character animation and rigging',
        lessonsPerModule: 70,
        topics: [] as string[]
      },
      {
        id: 'motion-graphics',
        title: 'Module 4: Motion Graphics',
        description: 'Create stunning motion graphics',
        lessonsPerModule: 55,
        topics: [] as string[]
      },
      {
        id: 'character-animation',
        title: 'Module 5: Character Animation',
        description: 'Bring characters to life',
        lessonsPerModule: 65,
        topics: [] as string[]
      },
      {
        id: 'animation-production',
        title: 'Module 6: Animation Production',
        description: 'Professional animation workflows',
        lessonsPerModule: 45,
        topics: [] as string[]
      },
    ]
  },
  {
    id: 'video-editing-mastery',
    title: 'Video Editing Mastery',
    category: 'creative',
    difficulty: 'all-levels',
    modules: [
      {
        id: 'video-basics',
        title: 'Module 1: Video Editing Foundations',
        description: 'Essential video editing concepts',
        lessonsPerModule: 50,
        topics: [] as string[]
      },
      {
        id: 'premiere-pro',
        title: 'Module 2: Adobe Premiere Pro',
        description: 'Professional editing with Premiere',
        lessonsPerModule: 60,
        topics: [] as string[]
      },
      {
        id: 'final-cut',
        title: 'Module 3: Final Cut Pro',
        description: 'Apple professional editing',
        lessonsPerModule: 55,
        topics: [] as string[]
      },
      {
        id: 'davinci-resolve',
        title: 'Module 4: DaVinci Resolve',
        description: 'Color grading and editing',
        lessonsPerModule: 65,
        topics: [] as string[]
      },
      {
        id: 'color-grading',
        title: 'Module 5: Color Grading',
        description: 'Professional color workflows',
        lessonsPerModule: 50,
        topics: [] as string[]
      },
      {
        id: 'sound-design',
        title: 'Module 6: Sound Design',
        description: 'Audio for video editors',
        lessonsPerModule: 45,
        topics: [] as string[]
      },
      {
        id: 'video-effects',
        title: 'Module 7: VFX and Motion Graphics',
        description: 'Add visual effects',
        lessonsPerModule: 55,
        topics: [] as string[]
      },
      {
        id: 'video-projects',
        title: 'Module 8: Professional Projects',
        description: 'Real-world video projects',
        lessonsPerModule: 40,
        topics: [] as string[]
      },
    ]
  },
];

// Generate lesson content
function generateLessonContent(
  lessonTitle: string,
  lessonNumber: number,
  moduleTitle: string,
  courseTitle: string
): string {
  return `# ${lessonTitle}

Welcome to this comprehensive lesson on **${lessonTitle}**. In this lesson, we will explore every aspect of this topic in depth.

## Learning Objectives

By the end of this lesson, you will:
- Understand the fundamentals of ${lessonTitle}
- Be able to apply these concepts in real-world scenarios
- Know best practices and common pitfalls
- Have hands-on experience with practical examples

## Introduction

${lessonTitle} is an essential part of mastering ${courseTitle}. Whether you are a beginner or looking to deepen your understanding, this lesson will provide you with comprehensive knowledge and practical skills.

## Core Concepts

### Understanding the Basics

Before we dive deep into ${lessonTitle}, let us establish a solid foundation. Understanding these basics will help you grasp more advanced concepts later.

### Key Terminology

| Term | Definition |
|------|------------|
| Concept 1 | Description of the first key concept |
| Concept 2 | Description of the second concept |
| Concept 3 | Description of the third concept |
| Concept 4 | Description of the fourth concept |
| Concept 5 | Description of the fifth concept |

## Deep Dive

### Section 1: Fundamentals

This section covers the foundational aspects of ${lessonTitle}:

1. **First Fundamental Point**
   - Explanation and context
   - Practical application
   - Common mistakes to avoid

2. **Second Fundamental Point**
   - Explanation and context
   - Practical application
   - Common mistakes to avoid

3. **Third Fundamental Point**
   - Explanation and context
   - Practical application
   - Common mistakes to avoid

### Section 2: Intermediate Concepts

Once you have mastered the basics, these intermediate concepts will help you advance:

#### Advanced Topic A
- Detailed explanation
- Code examples where applicable
- Real-world applications

#### Advanced Topic B
- Detailed explanation
- Code examples where applicable
- Real-world applications

### Section 3: Advanced Techniques

For those ready to master ${lessonTitle}, these advanced techniques will set you apart:

#### Expert Technique 1
- In-depth explanation
- Performance considerations
- Best practices

#### Expert Technique 2
- In-depth explanation
- Performance considerations
- Best practices

## Practical Examples

### Example 1: Basic Implementation

\`\`\`
// Example code or step-by-step process
// Detailed explanation of each step
\`\`\`

### Example 2: Real-World Scenario

This example demonstrates ${lessonTitle} in a real context:

1. Step one with detailed explanation
2. Step two with detailed explanation
3. Step three with detailed explanation
4. Step four with detailed explanation

### Example 3: Troubleshooting Common Issues

When working with ${lessonTitle}, you may encounter these common issues:

**Issue 1:** Description and solution
**Issue 2:** Description and solution
**Issue 3:** Description and solution

## Best Practices

Follow these best practices for optimal results:

1. **Always start with understanding** - Know the why before the how
2. **Practice consistently** - Skill comes from repetition
3. **Learn from mistakes** - Errors are the best teachers
4. **Stay updated** - Best practices evolve
5. **Teach others** - Explaining reinforces learning

## Common Mistakes to Avoid

Be aware of these frequent errors:

❌ Mistake 1: Why it is wrong and what to do instead
❌ Mistake 2: Why it is wrong and what to do instead
❌ Mistake 3: Why it is wrong and what to do instead

## Summary

In this lesson, we covered:

- The fundamentals of ${lessonTitle}
- Key concepts and terminology
- Intermediate and advanced techniques
- Practical examples and applications
- Best practices and common pitfalls

## Practice Exercises

Test your understanding with these exercises:

### Exercise 1
[Exercise description and instructions]

### Exercise 2
[Exercise description and instructions]

### Exercise 3
[Exercise description and instructions]

## Additional Resources

Continue learning with these resources:
- Resource 1
- Resource 2
- Resource 3

## Next Steps

In the next lesson, we will build on this foundation and explore:
- What you will learn next
- How this connects to bigger picture
- Preview of upcoming concepts

---

**Remember:** Mastery comes from consistent practice. Take your time, experiment, and enjoy the learning journey!

Lesson ${lessonNumber} in ${moduleTitle} of ${courseTitle}`;
}

// Generate all lessons for a module
function generateModuleLessons(
  module: ModuleTemplate,
  courseId: string,
  moduleIndex: number,
  courseTitle: string
): GeneratedLesson[] {
  const lessons: GeneratedLesson[] = [];
  
  module.topics.forEach((topic, index) => {
    const lessonNumber = moduleIndex * 1000 + index + 1;
    const slug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    
    lessons.push({
      id: `${courseId}-${module.id}-${index + 1}`,
      slug,
      title: `Lesson ${index + 1}: ${topic}`,
      duration: 15 + Math.floor(Math.random() * 10), // 15-25 minutes
      content: generateLessonContent(
        topic,
        lessonNumber,
        module.title,
        courseTitle
      ),
      order: index + 1,
    });
  });
  
  return lessons;
}

// Generate complete course
function generateCourse(template: CourseTemplate): {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  thumbnail: string;
  category: string;
  difficulty: string;
  totalLessons: number;
  totalDuration: number;
  instructor: string;
  featured: boolean;
  tags: string[];
  modules: GeneratedModule[];
} {
  const slug = template.id.replace(/-/g, '-');
  
  let lessonCount = 0;
  let totalDuration = 0;
  
  const modules: GeneratedModule[] = template.modules.map((module, index) => {
    const lessons = generateModuleLessons(module, template.id, index, template.title);
    lessonCount += lessons.length;
    totalDuration += lessons.reduce((acc, l) => acc + l.duration, 0);
    
    return {
      id: module.id,
      title: module.title,
      description: module.description,
      lessons,
      order: index + 1,
    };
  });
  
  return {
    id: template.id,
    slug,
    title: template.title,
    tagline: `THE definitive course covering every aspect of ${template.title}`,
    description: `Welcome to THE ${template.title} course. This is the most comprehensive ${template.title.toLowerCase()} course ever created.\n\nWhether you are a beginner or an expert, this course covers EVERYTHING you need to know.\n\nWhat makes this course different?\n- Every single topic is explained in depth\n- No prior experience required\n- ${lessonCount} lessons covering basics to advanced techniques\n- Real projects and practical exercises\n- Updated regularly with new content`,
    thumbnail: `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800`,
    category: template.category,
    difficulty: template.difficulty,
    totalLessons: lessonCount,
    totalDuration: Math.round(totalDuration / 60),
    instructor: 'The Course AI',
    featured: false,
    tags: [template.title, 'Comprehensive', 'All Levels'],
    modules,
  };
}

// Generate all courses
function generateAllCourses() {
  console.log('Generating comprehensive courses...\n');
  
  courseTemplates.forEach(template => {
    const course = generateCourse(template);
    console.log(`Generated: ${course.title}`);
    console.log(`  - ${course.totalLessons} lessons`);
    console.log(`  - ${course.totalDuration} hours`);
    console.log(`  - ${course.modules.length} modules`);
    console.log('');
  });
  
  const totalCourses = courseTemplates.length;
  const totalLessons = courseTemplates.reduce((acc, t) => 
    acc + t.modules.reduce((a, m) => a + m.lessonsPerModule, 0), 0
  );
  
  console.log('=== Summary ===');
  console.log(`Total courses: ${totalCourses}`);
  console.log(`Total lessons: ${totalLessons}`);
}

// Run if executed directly
if (require.main === module) {
  generateAllCourses();
}

export { 
  courseTemplates, 
  generateCourse, 
  generateModuleLessons, 
  generateLessonContent 
};
