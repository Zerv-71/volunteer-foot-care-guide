import { useCallback, useState } from 'react';
import type { ChecklistItem } from '../types/guide';

/**
 * 管理出發前裝備打勾清單狀態
 * @param items 檢核項目清單
 */
export function useChecklist(items: ChecklistItem[]) {
  const [checkedIds, setCheckedIds] = useState<Set<string>>(() => new Set());

  const toggleItem = useCallback((id: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    setCheckedIds(new Set());
  }, []);

  return {
    checkedIds,
    completedCount: checkedIds.size,
    totalCount: items.length,
    isAllComplete: items.length > 0 && checkedIds.size === items.length,
    toggleItem,
    resetAll,
  };
}
