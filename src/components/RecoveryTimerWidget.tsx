import { Pause, Play, RotateCcw, SkipBack, SkipForward, Timer } from 'lucide-react';
import { RECOVERY_TIMER_STEPS } from '../data/guide-content';
import { useRecoveryTimer } from '../hooks/use-recovery-timer';

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * 回家 10 分鐘黃金放鬆互動倒數計時器
 */
export function RecoveryTimerWidget() {
  const {
    stepIndex,
    currentStep,
    secondsLeft,
    isRunning,
    isFinished,
    totalSteps,
    selectStep,
    toggleRunning,
    resetTimer,
  } = useRecoveryTimer(RECOVERY_TIMER_STEPS);

  return (
    <div className="widget-box" aria-labelledby="recovery-timer-heading">
      <div className="widget-header">
        <h3 id="recovery-timer-heading" className="widget-title">
          <Timer size={22} aria-hidden="true" />
          <span>照著做！睡前 10 分鐘黃金放鬆計時引導</span>
        </h3>
        <button type="button" className="btn-secondary" onClick={resetTimer}>
          <RotateCcw size={16} aria-hidden="true" />
          <span>重新計時</span>
        </button>
      </div>

      <div className="timer-display">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div>
            <small style={{ color: 'var(--text-secondary)', fontWeight: 700 }}>
              步驟 {stepIndex + 1} / {totalSteps}
            </small>
            <h4 style={{ margin: '0.15rem 0 0', fontSize: '1.15rem' }}>
              {currentStep.title}
            </h4>
          </div>
          <div className="timer-clock" aria-live="off">
            {formatClock(secondsLeft)}
          </div>
        </div>

        <p style={{ margin: 0 }}>{currentStep.instruction}</p>
        <p style={{ margin: 0, color: 'var(--accent-amber)', fontWeight: 700 }}>
          提醒：{currentStep.caution}
        </p>

        <div className="timer-controls">
          <button type="button" className="btn-primary" onClick={toggleRunning}>
            {isRunning ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            <span>{isRunning ? '暫停計時' : '開始這一步'}</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            disabled={stepIndex === 0}
            onClick={() => selectStep(stepIndex - 1)}
          >
            <SkipBack size={16} aria-hidden="true" />
            <span>上一步</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            disabled={stepIndex === totalSteps - 1}
            onClick={() => selectStep(stepIndex + 1)}
          >
            <span>下一步</span>
            <SkipForward size={16} aria-hidden="true" />
          </button>
        </div>

        {isFinished && (
          <p
            role="status"
            style={{
              margin: 0,
              padding: '0.65rem 0.85rem',
              background: 'var(--bg-soft)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--brand-dark)',
              fontWeight: 800,
            }}
          >
            ✓ 10 分鐘黃金放鬆全部完成！記得穿上厚底室內拖鞋再起身走動。
          </p>
        )}
      </div>

      <div className="step-pills" role="group" aria-label="直接跳選放鬆步驟">
        {RECOVERY_TIMER_STEPS.map((step, idx) => (
          <button
            key={step.id}
            type="button"
            className={idx === stepIndex ? 'step-pill step-pill--active' : 'step-pill'}
            onClick={() => selectStep(idx)}
          >
            {idx + 1}. {step.title.replace(/^[①-⑤]\s*/, '').split('（')[0]}
          </button>
        ))}
      </div>
    </div>
  );
}
