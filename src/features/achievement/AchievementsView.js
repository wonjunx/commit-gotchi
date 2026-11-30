import { useState, useEffect } from "react";
import { loadData, saveData, STORAGE_KEYS } from "../../shared/lib/storage";
import { todayKey } from "../../shared/lib/date";
import { usePet, PET_TYPES } from "../pet";
import { checkAchievements } from "./achievementRules";
import { getCollection, grantRandomEgg } from "./collection";
import "./Achievement.css";

// 주성님 githubLedger.js 의 저장 키 (GITHUB_LEDGER_KEY와 같은 값)
// TODO: 주성님 features/github/index.js 에서 readLedger를 내보내주시면 그걸로 교체
const GITHUB_LEDGER_KEY = "commitgotchi_github_ledger";
const TOAST_MS = 2500;

// 펫 종류 id → 화면에 보일 이름 ("java" → "Java")
const langName = (type) => {
  const found = PET_TYPES.filter((t) => t.id === type)[0];
  return found ? found.language : type;
};

/* 저장된 기록을 모아서 업적 판정 */
const collectResults = (pet) => {
  const user = loadData(STORAGE_KEYS.USER, {});
  const ledger = loadData(GITHUB_LEDGER_KEY, {});
  const myLedger = ledger[user.githubId];

  return checkAchievements({
    todos: loadData(STORAGE_KEYS.TODOS, []),
    activity: loadData(STORAGE_KEYS.ACTIVITY, {}),
    commitDays: myLedger ? myLedger.days : {},
    pet,
  });
};

export default function AchievementsView() {
  const { pet } = usePet();
  const today = todayKey();

  // 화면을 열 때 한 번 판정 (useState 초기값 함수 → 첫 렌더링에만 실행)
  const [results] = useState(() => collectResults(pet));
  const [toast, setToast] = useState("");
  const [collection, setCollection] = useState(getCollection);
  const { eggs, rewards } = collection;

  const doneCount = results.filter((r) => r.done).length;

  // 새로 달성한 업적 저장 + 보상 알 지급 + 토스트
  useEffect(() => {
    const saved = loadData(STORAGE_KEYS.ACHIEVEMENTS, {});
    const newly = results.filter((r) => r.done && !saved[r.id]);

    if (newly.length > 0) {
      const updated = { ...saved };
      newly.forEach((r) => {
        updated[r.id] = today;
      });
      saveData(STORAGE_KEYS.ACHIEVEMENTS, updated);
    }

    // 달성한 업적 중 아직 보상 안 받은 것 → 없는 알 중 랜덤 지급 (예전에 달성한 업적도 포함)
    const newEggs = results
      .filter((r) => r.done && r.reward)
      .map((r) => grantRandomEgg(r.id))
      .filter((egg) => egg !== null)
      .map((egg) => `${langName(egg)} 알`);
    if (newEggs.length > 0) setCollection(getCollection());

    const messages = [];
    if (newly.length > 0) messages.push(`업적 달성! ${newly.map((r) => r.title).join(" · ")}`);
    if (newEggs.length > 0) messages.push(`🥚 ${newEggs.join(" · ")} 획득!`);
    if (messages.length > 0) setToast(messages.join("  /  "));
  }, [results, today]);

  // 토스트 자동으로 사라지기 (강의 7장 useEffect + cleanup)
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <section className="ach">
      <header className="ach-header">
        <div>
          <h2 className="ach-title">업적</h2>
          <p className="ach-sub">조건을 채우면 배지와 보상을 받아요.</p>
        </div>
        <span className="ach-count">
          {doneCount} / {results.length} 달성
        </span>
      </header>

      {/* 모은 알: 가진 건 초록, 아직 없는 건 LOCKED */}
      <div className="ach-eggs">
        <span className="ach-eggs-label">
          MY EGGS · {eggs.length} / {PET_TYPES.length}
        </span>
        {PET_TYPES.map((t) => (
          <span key={t.id} className={`ach-egg ${eggs.includes(t.id) ? "owned" : ""}`}>
            {eggs.includes(t.id) ? t.language : `${t.language} · LOCKED`}
          </span>
        ))}
      </div>

      <ul className="ach-grid">
        {results.map((r) => (
          <li
            key={r.id}
            className={`ach-card ${r.done ? "done" : ""} ${r.pending ? "pending" : ""}`}
          >
            <p className="ach-card-title">{r.title}</p>
            <p className="ach-card-desc">{r.desc}</p>
            {r.reward && (
              <p className={`ach-reward ${rewards[r.id] ? "owned" : ""}`}>
                🥚 보상 ·{" "}
                {rewards[r.id]
                  ? `${langName(rewards[r.id])} 알 (획득)`
                  : r.id in rewards
                  ? "모든 알을 이미 모았어요"
                  : "아직 획득하지 않은 알 1개 (랜덤)"}
              </p>
            )}

            {r.pending ? (
              <p className="ach-status">COMING SOON</p>
            ) : r.done ? (
              <p className="ach-status">COMPLETE</p>
            ) : (
              <>
                <p className="ach-status">
                  {r.value} / {r.max}
                </p>
                <div className="ach-bar">
                  <div
                    className="ach-bar-fill"
                    style={{ width: `${(r.value / r.max) * 100}%` }}
                  />
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

      {toast && <div className="ach-toast">{toast}</div>}
    </section>
  );
}
