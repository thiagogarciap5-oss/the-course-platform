# 24/7 Course Generation Automation

This document explains how to set up continuous course content generation using OpenHands agents.

## Overview

The course platform includes automated systems for:
1. **Continuous Course Generation** - Adding new courses automatically
2. **Content Expansion** - Expanding existing courses with new lessons
3. **Quality Updates** - Improving existing content

## Automated Course Templates

The platform includes templates for:

### Technology Courses (Coming Soon)
- Python Mastery (500+ lessons)
- Machine Learning & AI (550+ lessons)
- Mobile App Development (500+ lessons)
- Cloud Computing (450+ lessons)
- Cybersecurity Advanced (500+ lessons)
- Blockchain Development (450+ lessons)
- Game Development Unity (550+ lessons)
- Unreal Engine (500+ lessons)

### Business Courses (Coming Soon)
- Startup Mastery (500+ lessons)
- E-commerce Business (450+ lessons)
- Copywriting Mastery (400+ lessons)
- Personal Finance (500+ lessons)
- Stock Market Trading (450+ lessons)
- Real Estate Investing (450+ lessons)

### Nature & Survival (Coming Soon)
- Foraging Mastery (500+ lessons)
- Wilderness First Aid (400+ lessons)
- Navigation & Orienteering (350+ lessons)
- Primitive Skills (450+ lessons)
- Marine Survival (350+ lessons)
- Urban Survival (400+ lessons)

### Creative Arts (Coming Soon)
- Photography Mastery (500+ lessons)
- Music Production (550+ lessons)
- Graphic Design (450+ lessons)
- UI/UX Design (500+ lessons)
- Creative Writing (450+ lessons)
- Video Production (500+ lessons)

## Setting Up 24/7 Automation

### Option 1: OpenHands Cloud Automation

1. Go to https://app.all-hands.dev
2. Create a new automation/skill
3. Use the following prompt template:

```
You are a course content generator for THE Course platform.

Your task is to generate comprehensive course content. Follow these steps:

1. Read the current courses from: src/data/courses.ts
2. Choose a course template from src/automations/course-generator.ts
3. Generate detailed lesson content for that course
4. Update src/data/courses.ts with the new content

Each lesson must include:
- Title and slug
- Duration (15-25 minutes)
- Comprehensive markdown content covering EVERY aspect
- Code examples where applicable
- Practice exercises
- Real-world applications

Generate at least 10 new lessons per session.
```

### Option 2: GitHub Actions Scheduled Run

Create `.github/workflows/generate-content.yml`:

```yaml
name: Generate Course Content

on:
  schedule:
    # Run every day at midnight
    - cron: '0 0 * * *'
  workflow_dispatch:

jobs:
  generate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npx ts-node src/automations/add-courses.ts
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
      - name: Create Pull Request
        uses: peter-evans/create-pull-request@v5
        with:
          title: 'Auto-generate course content'
          commit-message: 'Add new course content'
          branch: auto/course-content
```

### Option 3: Vercel Cron Job

Create `vercel.json`:

```json
{
  "crons": [{
    "path": "/api/generate-content",
    "schedule": "0 0 * * *"
  }]
}
```

Create `/pages/api/generate-content.ts`:

```typescript
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Verify cron secret
  if (req.headers.authorization !== process.env.CRON_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    // Generate new course content
    // Update database
    // Send notification
    
    res.json({ success: true, message: 'Content generated' });
  } catch (error) {
    res.status(500).json({ error: 'Generation failed' });
  }
}
```

## Course Generation Guidelines

### Content Quality Standards

Every lesson must include:
- Clear learning objectives
- Comprehensive explanations
- Multiple examples
- Code snippets (where applicable)
- Practice exercises
- Real-world applications
- Common mistakes to avoid
- Summary and next steps

### Lesson Structure

```
# [Topic Name]

## Learning Objectives
- [ ] Objective 1
- [ ] Objective 2
- [ ] Objective 3

## Introduction
[Engaging intro to the topic]

## Core Concepts
[Detailed explanation with examples]

## Deep Dive
[Advanced concepts and techniques]

## Practical Examples
[Hands-on examples and exercises]

## Best Practices
[Industry best practices]

## Common Mistakes
[Mistakes to avoid]

## Summary
[Quick recap]

## Practice Exercises
[Exercises for readers]

## Additional Resources
[Links to learn more]

## Next Steps
[Preview of next lesson]
```

### Code Example Format

```[language]
// Title: [Example Name]
// Description: [What this demonstrates]

// Step 1: [Description]
[code]

// Step 2: [Description]
[code]

// Final Result
[code]
```

## Monitoring Automation

### Tracking Progress

Monitor automation with:
- GitHub Actions logs
- Vercel deployment logs
- Custom analytics dashboard
- Email notifications

### Success Metrics

Track:
- Lessons generated per day
- Courses completed
- Content quality scores
- User engagement

## Manual Override

To manually trigger content generation:

```bash
npm run generate-content
```

## Troubleshooting

### Common Issues

1. **Rate Limiting**: Implement delays between API calls
2. **Content Duplicates**: Check existing content before generating
3. **Quality Issues**: Review and edit generated content
4. **Storage Limits**: Archive old content, optimize storage

### Debug Mode

Run with verbose logging:

```bash
DEBUG=* npm run generate-content
```

## Support

For questions about content generation:
- GitHub Issues: [repository]/issues
- Email: support@thecourse.com
