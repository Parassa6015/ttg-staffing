"use client";

import * as React from "react";

interface UseMultiStepResult {
  readonly step: number;
  readonly total: number;
  readonly isFirst: boolean;
  readonly isLast: boolean;
  next: () => void;
  back: () => void;
  goTo: (index: number) => void;
  reset: () => void;
}

/**
 * Headless step navigation for multi-step flows. Holds the current index and
 * clamps transitions — keeping step math out of UI components (SRP).
 */
export function useMultiStep(total: number): UseMultiStepResult {
  const [step, setStep] = React.useState(0);

  const goTo = React.useCallback(
    (index: number) => {
      setStep(() => Math.max(0, Math.min(total - 1, index)));
    },
    [total],
  );

  const next = React.useCallback(
    () => setStep((s) => Math.min(total - 1, s + 1)),
    [total],
  );
  const back = React.useCallback(() => setStep((s) => Math.max(0, s - 1)), []);
  const reset = React.useCallback(() => setStep(0), []);

  return {
    step,
    total,
    isFirst: step === 0,
    isLast: step === total - 1,
    next,
    back,
    goTo,
    reset,
  };
}
