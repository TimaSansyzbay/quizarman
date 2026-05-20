import { useEffect, useMemo, useState } from "react";
import rawQuestions from "./data/questions.json";
import { SetupScreen } from "./components/SetupScreen";
import { QuizScreen } from "./components/QuizScreen";
import { ResultsScreen } from "./components/ResultsScreen";
import type { QuizAnswer, QuizConfig, QuizQuestion, RawQuestion } from "./types/quiz";
import {
  filterQuestions,
  getLevelCounts,
  prepareQuiz,
} from "./utils/prepareQuiz";
import "./App.css";

type Screen = "setup" | "quiz" | "results";

const questionPool = rawQuestions as RawQuestion[];

function App() {
  const [screen, setScreen] = useState<Screen>("setup");
  const [config, setConfig] = useState<QuizConfig>({ count: 20, level: "all" });
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);

  const levelCounts = useMemo(() => getLevelCounts(questionPool), []);
  const maxForLevel = useMemo(
    () => filterQuestions(questionPool, config.level).length,
    [config.level],
  );

  useEffect(() => {
    setConfig((current) => ({
      ...current,
      count: Math.min(current.count, maxForLevel),
    }));
  }, [maxForLevel]);

  const startQuiz = () => {
    const prepared = prepareQuiz(questionPool, {
      ...config,
      count: Math.min(config.count, maxForLevel),
    });
    setQuestions(prepared);
    setAnswers([]);
    setCurrentIndex(0);
    setScreen("quiz");
  };

  const handleSelect = (optionId: string) => {
    const question = questions[currentIndex];
    const entry: QuizAnswer = {
      questionId: question.id,
      selectedOptionId: optionId,
      correctOptionId: question.correctOptionId,
    };

    setAnswers((prev) => {
      const rest = prev.filter((a) => a.questionId !== question.id);
      return [...rest, entry];
    });
  };

  const restart = () => {
    setScreen("setup");
    setQuestions([]);
    setAnswers([]);
    setCurrentIndex(0);
  };

  return (
    <main className="app">
      {screen !== "setup" && (
        <button type="button" className="home-button" onClick={restart}>
          Басты бет
        </button>
      )}

      {screen === "setup" && (
        <SetupScreen
          totalQuestions={questionPool.length}
          levelCounts={levelCounts}
          maxForLevel={maxForLevel}
          config={config}
          onConfigChange={setConfig}
          onStart={startQuiz}
        />
      )}

      {screen === "quiz" && (
        <QuizScreen
          questions={questions}
          currentIndex={currentIndex}
          answers={answers}
          onSelect={handleSelect}
          onNext={() => setCurrentIndex((i) => Math.min(i + 1, questions.length - 1))}
          onPrev={() => setCurrentIndex((i) => Math.max(i - 1, 0))}
          onFinish={() => setScreen("results")}
        />
      )}

      {screen === "results" && (
        <ResultsScreen questions={questions} answers={answers} onRestart={restart} />
      )}
    </main>
  );
}

export default App;
