# Course Content Generator Skill

## Purpose
Generate comprehensive course content for THE Course platform automatically.

## When to Use
- When asked to add new courses
- When asked to expand existing courses
- When asked to generate lesson content
- When asked to update course content

## How to Use

### Step 1: Review Current Content
Check `src/data/courses.ts` for existing courses.

### Step 2: Choose Template
Select from templates in `src/automations/course-generator.ts`.

### Step 3: Generate Content
Create detailed markdown lessons following the structure:
- Title with lesson number
- Learning objectives
- Comprehensive content
- Code examples
- Practice exercises
- Summary

### Step 4: Update Database
Add generated lessons to `src/data/courses.ts`.

## Content Requirements

Each lesson must include:
- Title (e.g., "Lesson 1.1: Introduction to...")
- Slug (URL-friendly version)
- Duration (15-25 minutes)
- Full markdown content
- Code examples (where applicable)
- Practice exercises

## Quality Standards

✅ DO:
- Cover EVERY aspect of the topic
- Use clear, simple language
- Include real examples
- Add code snippets
- Include practice exercises
- Reference related concepts

❌ DON'T:
- Leave content incomplete
- Use placeholder text
- Skip important details
- Use outdated information
- Write shallow content

## Output Format

```typescript
{
  id: 'course-module-lesson',
  slug: 'lesson-slug',
  title: 'Lesson Title',
  duration: 20,
  content: `# Full Markdown Content
  ...`,
  order: 1
}
```
