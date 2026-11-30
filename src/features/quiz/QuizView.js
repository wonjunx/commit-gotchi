import { useState } from "react";
import { loadData, saveData, STORAGE_KEYS } from "../../shared/lib/storage";
import { todayKey } from "../../shared/lib/date";
import { usePet, PET_TYPES } from "../pet";
import Button from "../../shared/components/Button";
import { QUIZ_BY_TYPE } from "./quizData";
import "./Quiz.css";

// 난이도별 정답 EXP
const LEVEL_EXP = { easy: 2, medium: 5, hard: 10 };
const LEVEL_LABEL = { easy: "쉬움", medium: "보통", hard: "어려움" };
const DAILY_LIMIT = 3;      // 하루에 풀 수 있는 문제 수

// 지금 문제(currentId)를 빼고 랜덤으로 하나 고르기
const pickRandom = (list, currentId) => {
  const others = list.filter((item) => item.id !== currentId);
  const pool = others.length > 0 ? others : list;
  return pool[Math.floor(Math.random() * pool.length)];
};

// 주관식 비교용: 공백·대소문자·꺾쇠 무시 ("<IMG>" → "img", "[0, 1, 2]" → "[0,1,2]")
const normalize = (text) => text.toLowerCase().replace(/[\s<>/]/g, "");

// 오늘 푼 문제 기록 (날짜가 바뀌면 빈 배열)
//   [{ id, correct, mine(내가 고른/쓴 답), gained }]
const loadToday = () => {
  const saved = loadData(STORAGE_KEYS.QUIZ, {});
  return saved.date === todayKey() ? saved.history || [] : [];
};

export default function QuizView() {
  const { pet, addExp } = usePet();
  const type = pet && QUIZ_BY_TYPE[pet.type] ? pet.type : "c";
  const list = QUIZ_BY_TYPE[type];
  const langName = PET_TYPES.filter((t) => t.id === type)[0].language;

  const [quiz, setQuiz] = useState(() => pickRandom(list, null));
  const [picked, setPicked] = useState(null);     // 객관식 고른 번호
  const [typed, setTyped] = useState("");         // 주관식 입력
  const [result, setResult] = useState(null);     // null / { correct, gained }
  const [history, setHistory] = useState(loadToday);
  const solved = history.length;
  const isDone = solved >= DAILY_LIMIT;

  const canSubmit = quiz.kind === "choice" ? picked !== null : typed.trim() !== "";

  const submit = (e) => {
    e.preventDefault();
    if (!canSubmit || result || isDone) return;

    const correct =
      quiz.kind === "choice"
        ? picked === quiz.answer
        : quiz.answer.some((a) => normalize(a) === normalize(typed));

    // 맞혔으면 EXP, 맞든 틀리든 오늘 푼 문제 수 +1
    const gained = correct ? addExp(LEVEL_EXP[quiz.level], "quiz").gained : 0;
    const mine = quiz.kind === "choice" ? quiz.options[picked] : typed.trim();
    const next = [...history, { id: quiz.id, correct, mine, gained }];
    saveData(STORAGE_KEYS.QUIZ, { date: todayKey(), history: next });
    setHistory(next);
    setResult({ correct, gained });
  };

  const nextQuiz = () => {
    setQuiz(pickRandom(list, quiz.id));
    setPicked(null);
    setTyped("");
    setResult(null);
  };

  return (
    <section className="quiz">
      <header className="quiz-header">
        <h2 className="quiz-title">QUIZ · {langName}</h2>
        <span className="quiz-count">
          오늘 {Math.min(solved, DAILY_LIMIT)} / {DAILY_LIMIT} 문제
        </span>
      </header>

      {isDone && !result ? (
        <div className="quiz-review">
          <p className="quiz-review-head">
            오늘의 퀴즈 끝! {history.filter((h) => h.correct).length} / {DAILY_LIMIT} 정답 ·
            내일 새로운 문제가 열려요.
          </p>
          {history.map((h, i) => {
            const q = list.filter((item) => item.id === h.id)[0];
            if (!q) return null;
            const answer = q.kind === "choice" ? q.options[q.answer] : q.answer[0];
            return (
              <div key={h.id} className={`quiz-card quiz-review-item ${h.correct ? "correct" : "wrong"}`}>
                <div className="quiz-tags">
                  <span className="quiz-review-num">Q{i + 1}</span>
                  <span className={`quiz-level ${q.level}`}>{LEVEL_LABEL[q.level]}</span>
                  <span className="quiz-review-mark">
                    {h.correct ? `⭕ 정답 · +${h.gained} EXP` : "❌ 오답"}
                  </span>
                </div>
                <p className="quiz-q">{q.q}</p>
                {q.code && <pre className="quiz-code">{q.code}</pre>}
                <p className="quiz-review-answer">
                  내 답 <b>{h.mine}</b>
                  {!h.correct && <> · 정답 <b className="ok">{answer}</b></>}
                </p>
                <p className="quiz-explain">{q.explain}</p>
              </div>
            );
          })}
        </div>
      ) : (
      <form className="quiz-card" onSubmit={submit}>
        <div className="quiz-tags">
          <span className={`quiz-level ${quiz.level}`}>
            {LEVEL_LABEL[quiz.level]} · +{LEVEL_EXP[quiz.level]} EXP
          </span>
          <span className="quiz-kind">{quiz.kind === "choice" ? "객관식" : "주관식"}</span>
        </div>
        <p className="quiz-q">{quiz.q}</p>
        {quiz.code && <pre className="quiz-code">{quiz.code}</pre>}

        {quiz.kind === "choice" ? (
          <div className="quiz-options">
            {quiz.options.map((opt, i) => (
              <button
                key={i}
                type="button"
                className={`quiz-option ${picked === i ? "picked" : ""} ${
                  result && i === quiz.answer ? "answer" : ""
                }`}
                onClick={() => !result && setPicked(i)}
              >
                <b>{i + 1}</b> {opt}
              </button>
            ))}
          </div>
        ) : (
          <input
            className="quiz-input"
            placeholder="정답을 입력하세요"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            disabled={result !== null}
          />
        )}

        {result && (
          <div className={`quiz-result ${result.correct ? "correct" : "wrong"}`}>
            <p className="quiz-result-title">
              {result.correct
                ? result.gained > 0
                  ? `정답! +${result.gained} EXP 🎉`
                  : "정답!"
                : `아쉬워요! 정답: ${
                    quiz.kind === "choice" ? quiz.options[quiz.answer] : quiz.answer[0]
                  }`}
            </p>
            <p className="quiz-explain">{quiz.explain}</p>
          </div>
        )}

        <div className="quiz-buttons">
          {result && isDone ? (
            <Button variant="primary" onClick={() => setResult(null)}>
              오늘 푼 문제 보기
            </Button>
          ) : result ? (
            <Button variant="primary" onClick={nextQuiz}>
              다음 문제 →
            </Button>
          ) : (
            <Button variant="primary" disabled={!canSubmit}>
              제출
            </Button>
          )}
        </div>
      </form>
      )}
    </section>
  );
}
