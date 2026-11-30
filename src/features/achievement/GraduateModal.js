//펫이 최대 레벨에 달성했을 때의 모듈 ( 졸업 vs 계속 키우기 )
import { useState, useEffect } from "react";
import { loadData, saveData } from "../../shared/lib/storage";
import { usePet } from "../pet";
import Button from "../../shared/components/Button";
import "./Achievement.css";

// "계속 키우기"를 누른 펫 (같은 펫에게는 다시 안 띄움)
const DISMISS_KEY = "commitgotchi_graduate_dismissed";

export default function GraduateModal() {
  const { pet } = usePet();
  const [dismissed, setDismissed] = useState(() => loadData(DISMISS_KEY, ""));
  const [notice, setNotice] = useState(false);

  // 펫마다 다른 값 (언어 + 알을 고른 날)
  const petKey = pet ? `${pet.type}-${pet.stageDates ? pet.stageDates.egg : ""}` : "";
  const isOpen = pet !== null && pet.stage === "legend" && dismissed !== petKey;

  const keepRaising = () => {
    saveData(DISMISS_KEY, petKey);
    setDismissed(petKey);
    setNotice(false);
  };

  // Esc로 닫기 = 계속 키우기 (강의 7장 useEffect + cleanup)
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") keepRaising();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  if (!isOpen) return null;

  return (
    <div className="ach-backdrop">
      <div className="ach-modal">
        <h2 className="ach-modal-title">🎉 {pet.name} 레전드 달성!</h2>
        <p className="grad-text">
          최종 진화를 마쳤어요. 이제 어떻게 할까요?
          <br />
          새로운 펫을 키우거나, 지금처럼 함께 성장할 수 있어요.
        </p>

        {notice && (
          <p className="grad-notice">🥚 새 펫 키우기는 준비 중이에요! 다음 업데이트에서 만나요.</p>
        )}

        <div className="ach-modal-buttons">
          <Button onClick={() => setNotice(true)}>새 펫 키우기</Button>
          <Button variant="primary" onClick={keepRaising}>
            {pet.name} 계속 키우기
          </Button>
        </div>
      </div>
    </div>
  );
}
