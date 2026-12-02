import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Stethoscope } from 'lucide-react';
import { RED_FLAG_QUESTIONS } from '../data/guide-content';

/**
 * 紅旗警訊互動自我檢核：即時分流「立刻就醫 / 門診評估 / 居家舒緩」
 */
export function RedFlagTriage() {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());

  const toggleQuestion = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const triageStatus = useMemo(() => {
    const selectedItems = RED_FLAG_QUESTIONS.filter((q) => selectedIds.has(q.id));
    if (selectedItems.some((q) => q.category === 'urgent')) {
      return 'urgent';
    }
    if (selectedItems.some((q) => q.category === 'subacute')) {
      return 'subacute';
    }
    return 'safe';
  }, [selectedIds]);

  return (
    <section id="stage-redflags" className="stage-section" aria-labelledby="redflags-heading">
      <div className="stage-header">
        <span className="stage-badge stage-badge--danger">階段 4｜安全把關</span>
        <h2 id="redflags-heading" className="stage-title">
          紅旗警訊自我檢核：在家舒緩還是立刻就醫？
        </h2>
      </div>

      <p>
        一般長走造成的肌肉痠痛多在 <strong>3–5 天內明顯好轉</strong>。請勾選您目前符合的狀況，系統會即時提醒下一步安全做法：
      </p>

      <ul className="checklist-list" style={{ marginBottom: '1rem' }}>
        {RED_FLAG_QUESTIONS.map((item) => {
          const isChecked = selectedIds.has(item.id);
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
                  onChange={() => toggleQuestion(item.id)}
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

      {triageStatus === 'urgent' && (
        <div role="alert" className="info-card info-card--danger">
          <h3 style={{ color: 'var(--danger-red)' }}>
            <AlertTriangle size={20} style={{ verticalAlign: 'text-bottom' }} aria-hidden="true" />{' '}
            警示：您勾選了緊急紅旗警訊，請勿繼續按摩或熱敷，應盡快就醫！
          </h3>
          <p>
            單側腫脹發熱、神經麻電、骨點劇痛、化膿發燒或深茶色尿皆可能涉及深層靜脈栓塞、骨折、感染或急性肌損傷，請立即前往復健科、骨科或急診評估。
          </p>
        </div>
      )}

      {triageStatus === 'subacute' && (
        <div role="status" className="info-card info-card--amber">
          <h3 style={{ color: 'var(--accent-amber)' }}>
            <Stethoscope size={20} style={{ verticalAlign: 'text-bottom' }} aria-hidden="true" />{' '}
            建議預約復健科、骨科或物理治療所進一步評估
          </h3>
          <p>
            若規範居家照護 4–6 週仍無改善或合併晨間關節僵硬，建議由醫師安排軟組織超音波檢查並評估體外震波（ESWT）等第 2 階梯療法。
          </p>
        </div>
      )}

      {triageStatus === 'safe' && (
        <div role="status" className="info-card" style={{ background: 'var(--bg-soft)' }}>
          <h3 style={{ color: 'var(--brand-dark)' }}>
            <CheckCircle2 size={20} style={{ verticalAlign: 'text-bottom' }} aria-hidden="true" />{' '}
            目前無上述紅旗警訊，可安心依本指南進行居家舒緩
          </h3>
          <p>
            建議執行抬腿泡腳、坐姿滾筒按摩與伸展並觀察 3–5 天；若期間出現任何腫脹發熱或麻木感，請立即停止按摩並就醫。
          </p>
        </div>
      )}
    </section>
  );
}
