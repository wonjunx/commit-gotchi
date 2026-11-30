import { loadData, saveData, STORAGE_KEYS } from "../../shared/lib/storage";
import { PET_TYPE_IDS } from "../pet";

/* 모은 알 + 업적별 보상 기록 (처음 펫 언어 포함, 중복 없이) */
export const getCollection = () => {
  const saved = loadData(STORAGE_KEYS.COLLECTION, {});
  const pet = loadData(STORAGE_KEYS.PET, null);
  const eggs = saved.eggs || [];
  const rewards = saved.rewards || {};
  if (pet && !eggs.includes(pet.type)) return { eggs: [pet.type, ...eggs], rewards };
  return { eggs, rewards };
};

export const hasEgg = (type) => getCollection().eggs.includes(type);

//없는 알 중에서 랜덤으로
export const grantRandomEgg = (achievementId) => {
  const { eggs, rewards } = getCollection();
  if (achievementId in rewards) return null;            // 이미 처리한 업적

  const notOwned = PET_TYPE_IDS.filter((id) => !eggs.includes(id));
  const egg = notOwned.length > 0
    ? notOwned[Math.floor(Math.random() * notOwned.length)]
    : null;                                             // 다 모았으면 알 없음

  saveData(STORAGE_KEYS.COLLECTION, {
    eggs: egg ? [...eggs, egg] : eggs,
    rewards: { ...rewards, [achievementId]: egg },
  });
  return egg;
};
