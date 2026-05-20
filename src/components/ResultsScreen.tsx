import type { QuizAnswer, QuizQuestion } from "../types/quiz";

type ResultsScreenProps = {
  questions: QuizQuestion[];
  answers: QuizAnswer[];
  onRestart: () => void;
};

export function ResultsScreen({ questions, answers, onRestart }: ResultsScreenProps) {
  const correctCount = answers.filter(
    (a) => a.selectedOptionId === a.correctOptionId,
  ).length;
  const percent = Math.round((correctCount / questions.length) * 100);

  return (
    <section className="card results-card">
      <h1>Нәтиже</h1>
      <p className="score">
        {correctCount} / {questions.length} дұрыс ({percent}%)
      </p>

      <ul className="review-list">
        {questions.map((question, index) => {
          const answer = answers.find((a) => a.questionId === question.id);
          const isCorrect = answer?.selectedOptionId === answer?.correctOptionId;
          const selected = question.options.find(
            (o) => o.id === answer?.selectedOptionId,
          );
          const correct = question.options.find(
            (o) => o.id === answer?.correctOptionId,
          );

          return (
            <li key={question.id} className={isCorrect ? "correct" : "wrong"}>
              <div className="review-title">
                {index + 1}. {question.text}
              </div>
              <div className="review-answer">
                Сіздің жауабыңыз: {selected?.text ?? "—"}
              </div>
              {!isCorrect && (
                <div className="review-correct">Дұрыс: {correct?.text}</div>
              )}
            </li>
          );
        })}
      </ul>

      <button type="button" className="primary" onClick={onRestart}>
        Қайта бастау
      </button>
    </section>
  );
}
