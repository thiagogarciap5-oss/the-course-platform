/**
 * Course Content Automation Script
 * 
 * This script adds new course content to the courses database.
 * Run this to generate and add new courses to the platform.
 * 
 * Usage:
 *   npx ts-node src/automations/add-courses.ts
 * 
 * For scheduled automation, use:
 *   node src/automations/scheduled-generator.js
 */

import { generateCourse, courseTemplates } from './course-generator';

async function addNewCourses() {
  console.log('🚀 Starting course generation...\n');
  
  const newCourses = [];
  
  // Generate courses that aren't in the current database
  for (const template of courseTemplates) {
    console.log(`Generating: ${template.title}`);
    
    const course = generateCourse(template);
    newCourses.push(course);
    
    console.log(`  ✓ ${course.totalLessons} lessons`);
    console.log(`  ✓ ${course.totalDuration} hours`);
    console.log(`  ✓ ${course.modules.length} modules\n`);
  }
  
  // In a real application, this would update the database
  // For now, we log the generated content
  console.log('='.repeat(50));
  console.log(`\n✅ Successfully generated ${newCourses.length} courses!\n`);
  
  // Calculate totals
  const totalLessons = newCourses.reduce((acc, c) => acc + c.totalLessons, 0);
  const totalHours = newCourses.reduce((acc, c) => acc + c.totalDuration, 0);
  
  console.log(`📚 Total Lessons: ${totalLessons}`);
  console.log(`⏱️  Total Hours: ${totalHours}`);
  console.log(`📖 Total Modules: ${newCourses.reduce((acc, c) => acc + c.modules.length, 0)}\n`);
  
  return newCourses;
}

// Run if executed directly
addNewCourses().catch(console.error);
