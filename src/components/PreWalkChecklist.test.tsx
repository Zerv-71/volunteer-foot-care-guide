import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PreWalkChecklist } from './PreWalkChecklist';

describe('PreWalkChecklist', () => {
  it('toggles checklist items, shows completion status, and resets all', async () => {
    const user = userEvent.setup();
    render(<PreWalkChecklist />);

    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(7);
    expect(screen.getByText(/已完成 0 \/ 7 項/)).toBeInTheDocument();

    for (const box of checkboxes) {
      await user.click(box);
    }

    expect(screen.getByText(/已完成 7 \/ 7 項/)).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('裝備與暖身都準備完成');

    await user.click(screen.getByRole('button', { name: /全部重設/ }));
    expect(screen.getByText(/已完成 0 \/ 7 項/)).toBeInTheDocument();
  });
});
