import { useCallback, useEffect, useState } from 'react';
import type { RecoveryTimerStep } from '../types/guide';

/**
 * 管理回家 10 分鐘黃金恢復步驟計時器
 * @param steps 恢復步驟清單
 */
export function useRecoveryTimer(steps: RecoveryTimerStep[]) {
  const [stepIndex, setStepIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(() => steps[0]?.durationSeconds ?? 120);
  const [isRunning, setIsRunning] = useState(false);

  const currentStep = steps[stepIndex];

  const selectStep = useCallback(
    (index: number) => {
      const bounded = Math.max(0, Math.min(index, steps.length - 1));
      setStepIndex(bounded);
      setSecondsLeft(steps[bounded]?.durationSeconds ?? 120);
      setIsRunning(false);
    },
    [steps],
  );

  const toggleRunning = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setStepIndex(0);
    setSecondsLeft(steps[0]?.durationSeconds ?? 120);
  }, [steps]);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) {
          return prev - 1;
        }
        // 目前步驟倒數歸零時，若還有下一步則自動切換並持續計時
        if (stepIndex < steps.length - 1) {
          const nextIdx = stepIndex + 1;
          setStepIndex(nextIdx);
          return steps[nextIdx]?.durationSeconds ?? 120;
        }
        setIsRunning(false);
        return 0;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isRunning, stepIndex, steps]);

  const isFinished = !isRunning && stepIndex === steps.length - 1 && secondsLeft === 0;

  return {
    stepIndex,
    currentStep,
    secondsLeft,
    isRunning,
    isFinished,
    totalSteps: steps.length,
    selectStep,
    toggleRunning,
    resetTimer,
  };
}
