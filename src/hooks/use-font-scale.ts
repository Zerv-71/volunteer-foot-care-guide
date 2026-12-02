import { useEffect, useState } from 'react';
import type { FontScale } from '../types/guide';

const STORAGE_KEY = 'volunteer-foot-care-font-scale';

function readInitialFontScale(): FontScale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'normal' || saved === 'large' || saved === 'xlarge') {
      return saved;
    }
  } catch {
    // 隱私瀏覽或禁用儲存時安全退回預設字級
  }
  return 'normal';
}

/**
 * 管理全站無障礙三段字體縮放狀態，並同步至 HTML 根節點屬性
 */
export function useFontScale() {
  const [fontScale, setFontScale] = useState<FontScale>(readInitialFontScale);

  useEffect(() => {
    document.documentElement.dataset.fontScale = fontScale;
    try {
      window.localStorage.setItem(STORAGE_KEY, fontScale);
    } catch {
      // 忽略瀏覽器儲存空間限制
    }
  }, [fontScale]);

  return { fontScale, setFontScale };
}
