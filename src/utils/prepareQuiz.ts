import type { QuizConfig, QuizQuestion, RawQuestion } from "../types/quiz";
import { shuffle } from "./shuffle";

function toQuizQuestion(raw: RawQuestion): QuizQuestion {
  const options = raw.variants.map((text, index) => ({
    id: `${raw.id}-opt-${index}`,
    text,
  }));

  const shuffledOptions = shuffle(options);
  const correctOptionId = options[0].id;

  return {
    id: raw.id,
    level: raw.level,
    text: raw.text,
    options: shuffledOptions,
    correctOptionId,
  };
}

export function filterQuestions(
  pool: RawQuestion[],
  level: QuizConfig["level"],
): RawQuestion[] {
  if (level === "all") return pool;
  return pool.filter((q) => q.level === level);
}

export function prepareQuiz(pool: RawQuestion[], config: QuizConfig): QuizQuestion[] {
  const filtered = filterQuestions(pool, config.level);
  const count = Math.min(config.count, filtered.length);
  return shuffle(filtered).slice(0, count).map(toQuizQuestion);
}

export function getLevelCounts(pool: RawQuestion[]): Record<string, number> {
  return pool.reduce<Record<string, number>>((acc, q) => {
    acc[q.level] = (acc[q.level] ?? 0) + 1;
    return acc;
  }, {});
}
