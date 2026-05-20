import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const inputPath = join(__dirname, "..", "public", "test.md");
const outputPath = join(__dirname, "..", "src", "data", "questions.json");

const lines = readFileSync(inputPath, "utf8").split(/\r?\n/);
const levelRe = /^\d+ уровень/;
const questionRe = /^<question(\d*)>(.*)$/;
const variantRe = /^<variant>\s*(.*)$/;

/** @type {{ id: string; level: string; text: string; variants: string[] }[]} */
const questions = [];
let current = null;
let index = 0;

for (const line of lines) {
  const trimmed = line.trim();
  if (!trimmed || levelRe.test(trimmed)) continue;

  const questionMatch = trimmed.match(questionRe);
  if (questionMatch) {
    if (current?.variants.length) {
      questions.push(current);
    }
    index += 1;
    const level = questionMatch[1] || "1";
    current = {
      id: `q-${index}`,
      level,
      text: questionMatch[2].trim(),
      variants: [],
    };
    continue;
  }

  if (!current) continue;

  const variantMatch = trimmed.match(variantRe);
  if (variantMatch) {
    current.variants.push(variantMatch[1].trim());
    continue;
  }

  if (!trimmed.startsWith("<")) {
    current.variants.push(trimmed);
  }
}

if (current?.variants.length) {
  questions.push(current);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, JSON.stringify(questions, null, 2), "utf8");
console.log(`Wrote ${questions.length} questions to ${outputPath}`);
