/*데이터 보관하고 처리 */
// 할일 보관, 저장, 처리, 모달 상태 관리 및 조립

import { useState, useEffect, useCallback } from "react";
import { saveData, loadData, STORAGE_KEYS } from "../../shared/lib/storage";
import { todayKey } from "../../shared/lib/date";
import { usePet, EXP_REWARD } from "../pet";
import {
  addTodo,
  deleteTodo,
  toggleTodo,
  updateTodo,
  countCompleted,
  markRewarded,
  getTodayTodos,
  isAllCompleted,
  getUpcomingTodos,
} from "./todoUtils";
import { getActivity, recordActivity } from "./activity";
import TodoItem from "./TodoItem";
import TodoEditorModal from "./TodoEditorModal";
import ProgressBar from "./ProgressBar";
import TodoToast from "./TodoToast";
import Button from "../../shared/components/Button";
import "./Todo.css";

export default function TodoCard({ selectedDate: pickedDate, onSelectDate }) {
  // 1) 처음 렌더링 때 localStorage에서 불러오기
  const [todos, setTodos] = useState(() => loadData(STORAGE_KEYS.TODOS, []));

  // 2) 모달 상태: "closed" / "add" / "edit" + 수정 대상
  const [modal, setModal] = useState({ mode: "closed", target: null });

  // 3) 토스트에 띄울 글자 ("" 이면 안 보임)
  const [toast, setToast] = useState("");

  // 3-1) 보고 있는 목록: "today"(오늘) / "upcoming"(미리 등록한 할 일)
  const [view, setView] = useState("today");

  // 4) 펫 EXP 함수 (문세연)
  const { addExp } = usePet();

  // 5) todos가 바뀔 때마다: localStorage 저장 + 오늘 활동 기록 갱신
  useEffect(() => {
    saveData(STORAGE_KEYS.TODOS, todos);

    const today = todayKey();
    const todayTodos = getTodayTodos(todos, today);
    recordActivity(today, {
      todoCount: todayTodos.length,
      completedTodoCount: countCompleted(todayTodos),
    });
  }, [todos]);

  // 6) 화면에는 오늘 날짜 할 일만 표시 (지난 날 기록은 저장만 해둠 → 캘린더에서 사용)
  const today = todayKey();
  const selectedDate = pickedDate || today;
  const isToday = selectedDate === today;
  const isPast = selectedDate < today;
  const dateTodos = getTodayTodos(todos, selectedDate);
  const completedCount = countCompleted(dateTodos);

  // 7) 미리 등록한 할 일 (오늘 이후 날짜). 그날이 되면 자동으로 오늘 목록에 나타남
  const upcomingTodos = getUpcomingTodos(todos, today);
  const isUpcoming = isToday && view === "upcoming" && upcomingTodos.length > 0;
  const shownTodos = isUpcoming ? upcomingTodos : dateTodos;

  // "2026-11-20" → "11/20"
  const shortDate = (date) => `${Number(date.slice(5, 7))}/${Number(date.slice(8, 10))}`;

  /* ---------------------------------------------------------
   * 체크 처리 (+ EXP 지급)
   * - addExp는 setTodos(prev => ...) 안에서 부르지 않음
   *   (React 개발 모드에서 그 안쪽이 두 번 실행될 수 있어 EXP가 두 번 들어갈 수 있음)
   * - 그래서 현재 todos로 다음 목록(next)을 먼저 계산하고,
   *   EXP 지급을 끝낸 뒤 setTodos(next) 한 번만 호출
   * --------------------------------------------------------- */
  const handleToggle = (todoId) => {
    const target = todos.filter((todo) => todo.todoId === todoId)[0];
    // 이미 완료한 할 일은 체크 해제 불가 (TodoItem에서도 막지만 한 번 더 확인)
    if (!target || target.completed) return;

    const willComplete = !target.completed;   // 이번 클릭으로 "완료"가 되는지
    let next = toggleTodo(todos, todoId);
    let gainedTotal = 0;

    // ① 하나 완료 +10 : 완료로 바뀌고, 아직 EXP 안 받은 할 일만
    if (willComplete && !target.rewarded) {
      const result = addExp(EXP_REWARD.todo, "todo");
      // 펫이 없으면(온보딩 전) gained가 0 → rewarded 표시 안 함 (나중에 받을 수 있게)
      if (result.gained > 0) {
        next = markRewarded(next, todoId);
        gainedTotal += result.gained;
      }
    }

    // ② 오늘 전부 완료 보너스 +10 : 하루 한 번만
    const today = todayKey();
    if (willComplete && isAllCompleted(getTodayTodos(next, today))) {
      if (!getActivity(today).bonusGiven) {
        const bonus = addExp(EXP_REWARD.allTodoBonus, "allTodoBonus");
        if (bonus.gained > 0) {
          recordActivity(today, { bonusGiven: true });
          gainedTotal += bonus.gained;
        }
      }
    }

    // ③ 받은 EXP가 있으면 오늘 기록에 더하고 토스트 표시
    if (gainedTotal > 0) {
      const earned = getActivity(today).earnedExp;
      recordActivity(today, { earnedExp: earned + gainedTotal });
      setToast(`+${gainedTotal} EXP · 잘했어요!`);
    }

    setTodos(next);
  };

  // 삭제: 완료한 할 일은 삭제 불가 (TodoItem에서 버튼도 숨김)
  const handleDelete = (todoId) => {
    const target = todos.filter((todo) => todo.todoId === todoId)[0];
    if (!target || target.completed) return;
    setTodos((prev) => deleteTodo(prev, todoId));
  };

  const openAddModal = () => setModal({ mode: "add", target: null });
  // 수정: 완료한 할 일은 수정 불가
  const openEditModal = (todo) => {
    if (todo.completed) return;
    setModal({ mode: "edit", target: todo });
  };
  const closeModal = () => setModal({ mode: "closed", target: null });

  const handleConfirm = (text, date) => {
    if (modal.mode === "add") {
      setTodos((prev) => addTodo(prev, text, date));
    } else if (modal.mode === "edit") {
      setTodos((prev) => updateTodo(prev, modal.target.todoId, text, date));
    }
    closeModal();
  };

  // 토스트 사라질 때 (useCallback: 렌더링마다 새 함수가 안 만들어지게 → 타이머가 리셋되지 않음)
  const clearToast = useCallback(() => setToast(""), []);

  const isEdit = modal.mode === "edit";

  return (
    <section className="todo-card">
      <header className="todo-header">
        <div className="todo-heading-row">
          <h3 className="todo-heading">
            {isUpcoming ? "UPCOMING" : isToday ? "TODAY'S TO-DO" : `${shortDate(selectedDate)} TO-DO`}
          </h3>

          {!isToday && onSelectDate && (
            <button className="todo-upcoming-btn" onClick={() => onSelectDate(null)}>
              오늘
            </button>
          )}

          {/* 미리 등록한 할 일이 있을 때만: 누르면 오늘 ↔ 예정 목록 전환 */}
          {isToday && upcomingTodos.length > 0 && (
            <button
              className="todo-upcoming-btn"
              onClick={() => setView(isUpcoming ? "today" : "upcoming")}
            >
              {isUpcoming ? "← 오늘" : `예정 ${upcomingTodos.length}`}
            </button>
          )}
        </div>
         {!isPast && (
          <div className="add-btn">
            <Button onClick={openAddModal}>+ ADD</Button>
          </div>
        )}
         </header>

      {shownTodos.length === 0 ? (
        <div className="todo-empty">
          <p>
            {isToday
              ? "오늘 할 일이 없어요. + ADD로 하나 추가해볼까요?"
              : isPast
              ? "이 날은 등록한 할 일이 없어요."
              : "이 날 할 일이 아직 없어요. + ADD로 미리 등록해볼까요?"}
          </p>
          {isToday && <p className="todo-empty-sub">완료하면 +10 EXP</p>}
        </div>
      ) : (
        <ul className="todo-list">
          {shownTodos.map((todo) => (
            <TodoItem
              key={todo.todoId}
              todo={todo}
              locked={isUpcoming || !isToday}
              readOnly={!isUpcoming && isPast}
              dateLabel={isUpcoming ? shortDate(todo.date) : null}
              onToggle={handleToggle}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}

      <footer className="todo-footer">
        <span className="todo-count">
          {completedCount} / {dateTodos.length} COMPLETE
        </span>
        <ProgressBar value={completedCount} max={dateTodos.length} />
      </footer>

      <TodoEditorModal
        isOpen={modal.mode !== "closed"}
        title={isEdit ? "할 일 수정" : "새로운 할 일"}
        confirmLabel={isEdit ? "SAVE" : "ADD"}
        initialValue={isEdit ? modal.target.title : ""}
        initialDate={isEdit ? modal.target.date : selectedDate > today ? selectedDate : today}
        today={today}
        showProblem={!isEdit}
        onConfirm={handleConfirm}
        onCancel={closeModal}
      />

      <TodoToast message={toast} onDone={clearToast} />
    </section>
  );
}