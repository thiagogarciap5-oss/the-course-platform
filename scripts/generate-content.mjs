#!/usr/bin/env node

/**
 * Course Content Generator - 24/7 Automation
 * 
 * Generates comprehensive, high-quality course content
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Parse command line arguments
const args = process.argv.slice(2);
const getArg = (name, defaultVal) => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 ? args[idx + 1] : defaultVal;
};

const SPEED = getArg('speed', 'normal');
const COURSES = getArg('courses', '1');
const LESSONS = parseInt(getArg('lessons', '50'));

// Course templates
const courseTemplates = [
  { id: 'python-mastery', title: 'Python Programming Mastery', category: 'tech', thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800', tagline: 'From beginner to Python expert', difficulty: 'all-levels', modules: generateModules('Python', 10) },
  { id: 'javascript-fullstack', title: 'Complete JavaScript Full-Stack', category: 'tech', thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800', tagline: 'Master JS frontend to backend', difficulty: 'all-levels', modules: generateModules('JavaScript', 10) },
  { id: 'data-science-ml', title: 'Data Science & Machine Learning', category: 'tech', thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', tagline: 'Python, Pandas, ML, AI', difficulty: 'all-levels', modules: generateModules('Data Science', 8) },
  { id: 'cloud-devops', title: 'Cloud Computing & DevOps', category: 'tech', thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800', tagline: 'AWS, Docker, Kubernetes', difficulty: 'all-levels', modules: generateModules('DevOps', 8) },
  { id: 'mobile-app-development', title: 'Mobile App Development', category: 'tech', thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800', tagline: 'iOS, Android, React Native', difficulty: 'all-levels', modules: generateModules('Mobile', 8) },
  { id: 'cybersecurity-expert', title: 'Cybersecurity Expert', category: 'tech', thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800', tagline: 'Ethical hacking, security', difficulty: 'all-levels', modules: generateModules('Cybersecurity', 8) },
  { id: 'game-development-unity', title: 'Unity Game Development', category: 'tech', thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800', tagline: 'Create professional games', difficulty: 'all-levels', modules: generateModules('Unity', 8) },
  { id: 'digital-marketing-mastery', title: 'Digital Marketing Mastery', category: 'business', thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', tagline: 'SEO, Social Media, Ads', difficulty: 'all-levels', modules: generateModules('Marketing', 8) },
  { id: 'amazon-fba', title: 'Amazon FBA Business', category: 'business', thumbnail: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=800', tagline: 'Build a profitable Amazon biz', difficulty: 'all-levels', modules: generateModules('Amazon FBA', 6) },
  { id: 'stock-trading', title: 'Stock Trading & Investing', category: 'business', thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800', tagline: 'Trade stocks like a pro', difficulty: 'all-levels', modules: generateModules('Trading', 8) },
  { id: 'freelancing-mastery', title: 'Freelancing Mastery', category: 'business', thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800', tagline: 'Build a successful freelance career', difficulty: 'all-levels', modules: generateModules('Freelancing', 6) },
  { id: 'foraging-wild-plants', title: 'Wild Foraging & Plant ID', category: 'nature', thumbnail: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800', tagline: 'Identify and harvest wild plants', difficulty: 'all-levels', modules: generateModules('Foraging', 8) },
  { id: 'wilderness-survival', title: 'Wilderness Survival Skills', category: 'nature', thumbnail: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800', tagline: 'Survive and thrive in the wild', difficulty: 'all-levels', modules: generateModules('Survival', 8) },
  { id: 'hunting-fishing', title: 'Hunting & Fishing Mastery', category: 'nature', thumbnail: 'https://images.unsplash.com/photo-1504180220779-9edc8a7f3a7e?w=800', tagline: 'Traditional hunting and fishing', difficulty: 'all-levels', modules: generateModules('Hunting', 6) },
  { id: 'medicinal-herbs', title: 'Medicinal Herbs & Herbalism', category: 'nature', thumbnail: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800', tagline: 'Natural medicine from plants', difficulty: 'all-levels', modules: generateModules('Herbalism', 6) },
  { id: 'photography-mastery', title: 'Photography Mastery', category: 'creative', thumbnail: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800', tagline: 'Master photography', difficulty: 'all-levels', modules: generateModules('Photography', 8) },
  { id: 'video-production', title: 'Video Production & Filmmaking', category: 'creative', thumbnail: 'https://images.unsplash.com/photo-1579632652768-6cb9dcf85912?w=800', tagline: 'Create professional videos', difficulty: 'all-levels', modules: generateModules('Video', 8) },
  { id: 'music-production', title: 'Music Production Mastery', category: 'creative', thumbnail: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800', tagline: 'Produce professional music', difficulty: 'all-levels', modules: generateModules('Music', 8) },
  { id: 'graphic-design', title: 'Graphic Design Mastery', category: 'creative', thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800', tagline: 'Design stunning graphics', difficulty: 'all-levels', modules: generateModules('Design', 6) },
  { id: 'youtube-channel', title: 'YouTube Channel Growth', category: 'creative', thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800', tagline: 'Build a successful YouTube channel', difficulty: 'all-levels', modules: generateModules('YouTube', 6) },
];

function generateModules(topic, count) {
  const modules = [];
  const moduleTopics = {
    'Python': ['Python Fundamentals', 'Control Flow & Logic', 'Functions & Modules', 'Data Structures', 'Object-Oriented Programming', 'File Handling & I/O', 'Web Scraping & APIs', 'Database Integration', 'Testing & Debugging', 'Real-World Projects'],
    'JavaScript': ['JS Fundamentals', 'DOM Manipulation', 'Asynchronous JavaScript', 'Modern Frameworks', 'Node.js Backend', 'Full-Stack Projects', 'ES6+ Features', 'TypeScript Basics', 'Testing JS', 'Performance'],
    'Data Science': ['Python for Data Science', 'NumPy Mastery', 'Pandas for Analysis', 'Data Visualization', 'Statistics', 'Machine Learning', 'Deep Learning', 'Projects'],
    'DevOps': ['AWS Cloud', 'Docker', 'Kubernetes', 'CI/CD Pipelines', 'Infrastructure as Code', 'Monitoring', 'Security', 'Deployment'],
    'Mobile': ['React Native', 'Flutter', 'Native iOS', 'Native Android', 'App Architecture', 'State Management', 'API Integration', 'Publishing'],
    'Cybersecurity': ['Security Fundamentals', 'Ethical Hacking', 'Network Security', 'Web Security', 'Cryptography', 'Malware Analysis', 'Incident Response', 'Compliance'],
    'Unity': ['Unity Basics', 'C# Scripting', 'Physics', 'UI Systems', '3D Games', '2D Games', 'Multiplayer', 'Publishing'],
    'Marketing': ['SEO', 'Social Media', 'PPC Advertising', 'Content Marketing', 'Email Marketing', 'Analytics', 'Conversion', 'Strategy'],
    'Amazon FBA': ['FBA Basics', 'Product Research', 'Listing Optimization', 'Amazon PPC', 'Operations', 'Scaling'],
    'Trading': ['Market Basics', 'Technical Analysis', 'Fundamental Analysis', 'Trading Strategies', 'Risk Management', 'Psychology', 'Platforms', 'Advanced'],
    'Freelancing': ['Getting Started', 'Finding Clients', 'Proposals', 'Pricing', 'Client Management', 'Scaling'],
    'Foraging': ['Foraging Basics', 'Edible Plants', 'Mushrooms', 'Seasonal Guide', 'Safety', 'Preparation', 'Medicinal', 'Advanced'],
    'Survival': ['Survival Basics', 'Shelter', 'Fire Craft', 'Water', 'Food', 'Navigation', 'First Aid', 'Advanced'],
    'Hunting': ['Hunting Basics', 'Big Game', 'Small Game', 'Trapping', 'Fishing', 'Processing'],
    'Herbalism': ['Herbalism Basics', 'Medicinal Plants', 'Preparations', 'Growing', 'Applications', 'Safety'],
    'Photography': ['Photo Fundamentals', 'Composition', 'Lighting', 'Portrait', 'Landscape', 'Editing', 'Business', 'Advanced'],
    'Video': ['Video Basics', 'Shooting', 'Editing Software', 'Color Grading', 'Audio', 'Effects', 'Distribution', 'Business'],
    'Music': ['Music Basics', 'DAW Mastery', 'Synthesis', 'Mixing', 'Mastering', 'Sound Design', 'Production', 'Business'],
    'Design': ['Design Fundamentals', 'Software', 'Typography', 'Color Theory', 'Layout', 'Projects'],
    'YouTube': ['YouTube Basics', 'Content Creation', 'SEO', 'Monetization', 'Analytics', 'Growth'],
  };

  const topics = moduleTopics[topic] || Array(count).fill(0).map((_, i) => `Module ${i + 1}`);

  for (let i = 0; i < Math.min(count, topics.length); i++) {
    modules.push({
      id: `${topic.toLowerCase().replace(/\s+/g, '-')}-mod-${i + 1}`,
      title: topics[i],
      description: `Comprehensive coverage of ${topics[i]}`,
      lessons: generateLessons(topic, topics[i], 50)
    });
  }
  return modules;
}

function generateLessons(course, module, count) {
  const lessonNames = getLessonNames(module);
  return lessonNames.slice(0, count).map((name, i) => ({
    id: `${course.toLowerCase()}-${module.toLowerCase().replace(/\s+/g, '-')}-${i + 1}`,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    title: name,
    duration: 15 + Math.floor(Math.random() * 10),
    content: generateLessonContent(name, module, course),
    order: i + 1
  }));
}

function getLessonNames(module) {
  const patterns = [
    `Introduction to ${module}`,
    `${module} Fundamentals`,
    `${module} Basics Explained`,
    `Getting Started with ${module}`,
    `${module} Core Concepts`,
    `${module} Deep Dive`,
    `${module} Best Practices`,
    `${module} Common Mistakes`,
    `${module} Advanced Techniques`,
    `${module} Optimization`,
    `${module} Patterns`,
    `${module} Architecture`,
    `${module} Security`,
    `${module} Performance`,
    `${module} Testing`,
    `${module} Debugging`,
    `${module} Tools`,
    `${module} Workflows`,
    `${module} Integration`,
    `${module} Deployment`,
    `${module} Monitoring`,
    `${module} Troubleshooting`,
    `${module} Real-World Examples`,
    `${module} Projects`,
    `${module} Case Studies`,
    `${module} Industry Standards`,
    `${module} Career Tips`,
    `${module} Resources`,
    `${module} Next Steps`,
    `${module} Practice Exercises`,
    `${module} Quiz Answers`,
    `${module} Summary`,
    `${module} FAQ`,
    `${module} Glossary`,
    `${module} History`,
    `${module} Future`,
    `${module} Comparisons`,
    `${module} Alternatives`,
    `${module} Migration`,
    `${module} Updates`,
    `${module} Version Changes`,
    `${module} Community`,
    `${module} Support`,
    `${module} Troubleshooting Guide`,
    `${module} Mastery`,
    `${module} Certification Prep`,
    `${module} Interview Questions`,
    `${module} Portfolio Projects`,
    `${module} Code Reviews`,
    `${module} Refactoring`,
  ];
  
  // Extend to 60 lessons
  const extended = [...patterns];
  for (let i = patterns.length; i < 60; i++) {
    extended.push(`${module} Topic ${i + 1}`);
  }
  return extended;
}

function generateLessonContent(title, module, course) {
  return `# ${title}

## Learning Objectives

By the end of this lesson, you will:
- Master ${title}
- Apply ${title} in real projects
- Understand ${title} best practices
- Avoid common ${title} mistakes

## Introduction

Welcome to this comprehensive lesson on **${title}**. This is a crucial topic within ${module} and the ${course} course that every learner must understand thoroughly.

${title} forms the foundation for advanced topics you'll encounter later. Taking time to master this will accelerate your learning dramatically.

## What is ${title}?

${title} is a fundamental concept that every professional needs to understand. Whether you're building applications, analyzing data, or solving problems, ${title} provides the essential framework.

### Key Points

1. **Foundation**: ${title} builds on core principles
2. **Application**: Real-world uses span every industry
3. **Mastery**: Understanding ${title} separates beginners from professionals

## Detailed Explanation

### Section 1: Understanding the Basics

Before diving into implementation, let's establish solid foundations:

- ${title} has several key components that work together
- Each component serves a specific purpose
- Understanding how they connect is crucial

### Section 2: Implementation

Here's how to implement ${title} effectively:

\`\`\`
// ${title} implementation example
const ${title.replace(/\s+/g, '')} = {
  initialize() {
    // Setup code here
  },
  
  execute() {
    // Main logic
    return 'result';
  },
  
  cleanup() {
    // Teardown
  }
};
\`\`\`

### Section 3: Patterns and Best Practices

**Pattern 1: Standard Approach**
\`\`\`
function standard${title.replace(/\s+/g, '')}() {
  // Classic implementation
}
\`\`\`

**Pattern 2: Modern Approach**
\`\`\`
const modern${title.replace(/\s+/g, '')} = () => {
  // Current best practices
};
\`\`\`

## Step-by-Step Guide

1. **Step 1**: Set up your environment
2. **Step 2**: Understand prerequisites
3. **Step 3**: Implement basic version
4. **Step 4**: Test thoroughly
5. **Step 5**: Optimize if needed
6. **Step 6**: Document your work

## Best Practices

✅ **DO**:
- Always test your implementation
- Follow established conventions
- Document complex logic
- Handle errors gracefully
- Consider performance implications
- Write maintainable code

❌ **DON'T**:
- Skip error handling
- Use deprecated methods
- Ignore warnings
- Hardcode sensitive values
- Neglect testing

## Common Mistakes to Avoid

**Mistake 1**: Rushing through fundamentals
- **Solution**: Take time to understand core concepts

**Mistake 2**: Not practicing enough
- **Solution**: Apply what you learn daily

**Mistake 3**: Ignoring best practices
- **Solution**: Follow established patterns

**Mistake 4**: Skipping documentation
- **Solution**: Document as you build

## Real-World Examples

### Example 1: Enterprise Application
${title} is used in large-scale enterprise applications for scalability and maintainability.

### Example 2: Startup Project
Startups leverage ${title} to build MVPs quickly and iterate efficiently.

### Example 3: Personal Projects
Individual developers use ${title} to create impressive portfolio pieces.

## Practice Exercises

### Exercise 1: Basic Implementation
Create a simple implementation of ${title} following the patterns shown.

### Exercise 2: Add Features
Extend your basic implementation with additional functionality.

### Exercise 3: Real-World Scenario
Apply ${title} to solve a practical problem you might encounter.

## Summary

In this lesson on **${title}**, we covered:
- The fundamentals and theory
- Implementation techniques
- Best practices and patterns
- Common mistakes and how to avoid them
- Real-world applications

## Next Steps

Continue your learning journey:
- Advanced ${title} techniques
- Combining ${title} with other concepts
- Building complete projects
- Portfolio development

---

**Remember**: Mastery comes from consistent practice. Implement what you learn!

*Lesson from ${course} - ${module}*
`;
}

function loadExistingCourses() {
  const coursesPath = path.join(__dirname, '..', 'src', 'data', 'courses.ts');
  if (fs.existsSync(coursesPath)) {
    const content = fs.readFileSync(coursesPath, 'utf-8');
    const existingIds = [...content.matchAll(/id:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
    return existingIds;
  }
  return [];
}

function saveCourses(courses) {
  const coursesPath = path.join(__dirname, '..', 'src', 'data', 'courses.ts');
  
  const coursesContent = `// Auto-generated courses - Updated by 24/7 automation
// Last updated: ${new Date().toISOString()}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  duration: number;
  content: string;
  order: number;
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
  category: string;
  difficulty: string;
  totalLessons: number;
  totalDuration: number;
  instructor: string;
  featured: boolean;
  tags: string[];
  modules: Module[];
}

export const categories = [
  { id: 'tech', name: 'Tech & Development', icon: '💻', count: 0 },
  { id: 'business', name: 'Business & Marketing', icon: '💼', count: 0 },
  { id: 'nature', name: 'Nature & Survival', icon: '🌿', count: 0 },
  { id: 'creative', name: 'Creative Arts', icon: '🎨', count: 0 },
];

export const courses: Course[] = ${JSON.stringify(courses, null, 2)};

categories.forEach(cat => {
  cat.count = courses.filter(c => c.category === cat.id).length;
});
`;

  fs.writeFileSync(coursesPath, coursesContent);
}

function generateCourse(template, lessonsPerCourse) {
  let lessonCount = 0;
  
  const modules = template.modules.map((mod, idx) => {
    const lessonsPerModule = Math.ceil(lessonsPerCourse / template.modules.length);
    return {
      ...mod,
      order: idx + 1,
      lessons: mod.lessons.slice(0, lessonsPerModule)
    };
  });

  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const totalHours = Math.round(totalLessons * 20 / 60);

  return {
    id: template.id,
    slug: template.id,
    title: template.title,
    tagline: template.tagline,
    description: `# ${template.title}\n\n## ${template.tagline}\n\nComprehensive course covering everything you need to know about ${template.title.toLowerCase()}.`,
    thumbnail: template.thumbnail,
    category: template.category,
    difficulty: template.difficulty,
    totalLessons,
    totalDuration: totalHours,
    instructor: 'The Course AI',
    featured: false,
    tags: [template.title, 'Comprehensive', 'All Levels'],
    modules
  };
}

async function main() {
  console.log('🚀 Course Content Generator - 24/7 Automation');
  console.log('='.repeat(50));
  
  const speedMultiplier = SPEED === 'fast' ? 5 : 1;
  const actualLessons = SPEED === 'fast' ? 500 : LESSONS;
  
  console.log(`Speed: ${SPEED} (${speedMultiplier}x)`);
  console.log(`Lessons per course: ${actualLessons}`);
  console.log('='.repeat(50));
  
  const existingIds = loadExistingCourses();
  console.log(`Found ${existingIds.length} existing courses\n`);
  
  let numCourses = COURSES === 'all' ? courseTemplates.length : parseInt(COURSES);
  
  const newCourses = [];
  
  for (let i = 0; i < numCourses && i < courseTemplates.length; i++) {
    const template = courseTemplates[i];
    
    if (existingIds.includes(template.id)) {
      console.log(`⏭️  Skipping ${template.title} (exists)`);
      continue;
    }
    
    console.log(`📖 Generating: ${template.title}`);
    const course = generateCourse(template, actualLessons);
    newCourses.push(course);
    console.log(`   ✓ ${course.totalLessons} lessons, ${course.totalDuration}h\n`);
    
    if (SPEED !== 'fast') await new Promise(r => setTimeout(r, 100));
  }
  
  if (newCourses.length > 0) {
    saveCourses(newCourses);
    console.log('\n📊 Summary:');
    console.log(`   New courses: ${newCourses.length}`);
    console.log(`   Total lessons: ${newCourses.reduce((a, c) => a + c.totalLessons, 0)}`);
    console.log(`   Total hours: ${newCourses.reduce((a, c) => a + c.totalDuration, 0)}`);
  } else {
    console.log('\n✨ All courses exist or limit reached');
  }
  
  console.log('\n✅ Done!');
}

main().catch(console.error);
