import type { QuizConfig } from "../types/quiz";

type SetupScreenProps = {
  totalQuestions: number;
  levelCounts: Record<string, number>;
  maxForLevel: number;
  config: QuizConfig;
  onConfigChange: (config: QuizConfig) => void;
  onStart: () => void;
};

export function SetupScreen({
  totalQuestions,
  levelCounts,
  maxForLevel,
  config,
  onConfigChange,
  onStart,
}: SetupScreenProps) {
  const canStart = config.count > 0 && config.count <= maxForLevel;

  return (
    <section className="card setup-card">
      <h1>Хирургия квизі</h1>
      <p className="subtitle">
        Барлығы {totalQuestions} сұрақ. Дұрыс жауап — әр сұрақтағы бірінші нұсқа (кез
        келген ретте көрсетіледі).
      </p>

      <label className="field">
        <span>Деңгей</span>
        <select
          value={config.level}
          onChange={(e) => onConfigChange({ ...config, level: e.target.value })}
        >
          <option value="all">Барлығы ({totalQuestions})</option>
          {Object.entries(levelCounts)
            .sort(([a], [b]) => Number(a) - Number(b))
            .map(([level, count]) => (
              <option key={level} value={level}>
                {level} деңгей ({count})
              </option>
            ))}
        </select>
      </label>

      <label className="field">
        <span>Сұрақтар саны</span>
        <input
          type="number"
          min={1}
          max={maxForLevel}
          value={config.count}
          onChange={(e) => {
            const value = Number(e.target.value);
            onConfigChange({
              ...config,
              count: Number.isFinite(value) ? value : 1,
            });
          }}
        />
        <small>1 — {maxForLevel}</small>
      </label>

      <div className="quick-counts">
        {[10, 20, 30, 50]
          .filter((n) => n <= maxForLevel)
          .map((n) => (
            <button
              key={n}
              type="button"
              className="chip"
              onClick={() => onConfigChange({ ...config, count: n })}
            >
              {n}
            </button>
          ))}
        <button
          type="button"
          className="chip"
          onClick={() => onConfigChange({ ...config, count: maxForLevel })}
        >
          Барлығы
        </button>
      </div>

      <button type="button" className="primary" disabled={!canStart} onClick={onStart}>
        Квизді бастау
      </button>
    </section>
  );
}
