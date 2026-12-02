import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RecoveryTimerWidget } from './RecoveryTimerWidget';

describe('RecoveryTimerWidget', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('counts down, pauses, switches steps, and resets cleanly', () => {
    render(<RecoveryTimerWidget />);

    expect(screen.getByText('02:00')).toBeInTheDocument();
    expect(screen.getByText('步驟 1 / 5')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /開始這一步/ }));
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByText('01:57')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /暫停計時/ }));
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByText('01:57')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /下一步/ }));
    expect(screen.getByText('步驟 2 / 5')).toBeInTheDocument();
    expect(screen.getByText('02:00')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /重新計時/ }));
    expect(screen.getByText('步驟 1 / 5')).toBeInTheDocument();
  });
});
