import type { QuizAnswer, QuizQuestion } from "../types/quiz";

type QuizScreenProps = {
  questions: QuizQuestion[];
  currentIndex: number;
  answers: QuizAnswer[];
  onSelect: (optionId: string) => void;
  onNext: () => void;
  onPrev: () => void;
  onFinish: () => void;
};

export function QuizScreen({
  questions,
  currentIndex,
  answers,
  onSelect,
  onNext,
  onPrev,
  onFinish,
}: QuizScreenProps) {
  const question = questions[currentIndex];
  const currentAnswer = answers.find((a) => a.questionId === question.id);
  const answered = Boolean(currentAnswer);
  const isCorrect =
    answered && currentAnswer!.selectedOptionId === currentAnswer!.correctOptionId;
  const isLast = currentIndex === questions.length - 1;
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const correctOption = question.options.find((o) => o.id === question.correctOptionId);

  return (
    <section className="card quiz-card">
      <div className="quiz-header">
        <span>
          Сұрақ {currentIndex + 1} / {questions.length}
        </span>
        <span className="level-badge">{question.level} деңгей</span>
      </div>

      <div className="progress">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>

      <h2 className="question-text">{question.text}</h2>

      <ul className="options">
        {question.options.map((option) => {
          const selected = currentAnswer?.selectedOptionId === option.id;
          const isOptionCorrect = option.id === question.correctOptionId;
          let className = "option";

          if (answered) {
            if (isOptionCorrect) className += " option-correct";
            else if (selected) className += " option-wrong";
            else className += " option-muted";
          } else if (selected) {
            className += " selected";
          }

          return (
            <li key={option.id}>
              <button
                type="button"
                className={className}
                disabled={answered}
                onClick={() => onSelect(option.id)}
              >
                {option.text}
              </button>
            </li>
          );
        })}
      </ul>

      {answered && (
        <div className={`answer-feedback ${isCorrect ? "feedback-correct" : "feedback-wrong"}`}>
          {isCorrect ? (
            <p>Дұрыс!</p>
          ) : (
            <>
              <p>Қате жауап.</p>
              <p>
                <strong>Дұрыс жауап:</strong> {correctOption?.text}
              </p>
            </>
          )}
        </div>
      )}

      <div className="quiz-actions">
        <button type="button" className="secondary" disabled={currentIndex === 0} onClick={onPrev}>
          Артқа
        </button>
        {isLast ? (
          <button
            type="button"
            className="primary"
            disabled={!answered}
            onClick={onFinish}
          >
            Аяқтау
          </button>
        ) : (
          <button
            type="button"
            className="primary"
            disabled={!answered}
            onClick={onNext}
          >
            Келесі
          </button>
        )}
      </div>
    </section>
  );
}
