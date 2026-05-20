# Surgery Quiz App

Frontend-only quiz built from `public/test.md`. The first variant of each question is treated as the correct answer; answer order is randomized per question.

## Commands

```bash
npm install
npm run parse-questions   # regenerate src/data/questions.json from public/test.md
npm run dev
npm run build
```

## Features

- Choose number of questions (or quick presets: 10, 20, 30, 50, all)
- Filter by level (1, 2, 3) or use all 279 questions
- Shuffled questions and shuffled answer options
- Review screen with correct/incorrect breakdown
# quizarman
