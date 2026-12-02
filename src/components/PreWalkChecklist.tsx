import { CheckSquare, RotateCcw } from 'lucide-react';
import { PREWALK_CHECKLIST_ITEMS } from '../data/guide-content';
import { useChecklist } from '../hooks/use-checklist';

/**
 * 出發前裝備與暖身互動打勾清單
 */
export function PreWalkChecklist() {
  const { checkedIds, completedCount, totalCount, isAllComplete, toggleItem, resetAll } =
    useChecklist(PREWALK_CHECKLIST_ITEMS);

  return (
    <div className="widget-box" aria-labelledby="checklist-heading">
      <div className="widget-header">
        <h3 id="checklist-heading" className="widget-title">
          <CheckSquare size={22} aria-hidden="true" />
          <span>出發前裝備打勾清單（已完成 {completedCount} / {totalCount} 項）</span>
        </h3>
        <button type="button" className="btn-secondary" onClick={resetAll}>
          <RotateCcw size={16} aria-hidden="true" />
          <span>全部重設</span>
        </button>
      </div>

      <ul className="checklist-list">
        {PREWALK_CHECKLIST_ITEMS.map((item) => {
          const isChecked = checkedIds.has(item.id);
          return (
            <li
              key={item.id}
              className={
                isChecked ? 'checklist-item checklist-item--checked' : 'checklist-item'
              }
            >
              <label>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                />
                <span>
                  <strong>{item.label}</strong>
                  <br />
                  <small style={{ color: 'var(--text-secondary)' }}>{item.detail}</small>
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      {isAllComplete && (
        <p
          role="status"
          style={{
            margin: '0.85rem 0 0',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-soft)',
            color: 'var(--brand-dark)',
            fontWeight: 800,
          }}
        >
          ✓ 裝備與暖身都準備完成！祝您今天投遞順利、雙腳輕鬆。
        </p>
      )}
    </div>
  );
}
