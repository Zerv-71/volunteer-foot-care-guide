import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { RedFlagTriage } from './RedFlagTriage';

describe('RedFlagTriage', () => {
  it('triages safe, subacute, and urgent red-flag states accurately', async () => {
    const user = userEvent.setup();
    render(<RedFlagTriage />);

    expect(screen.getByRole('status')).toHaveTextContent('目前無上述紅旗警訊');

    const persistentCheckbox = screen.getByLabelText(/已持續執行核心居家照護超過 4–6 週/);
    await user.click(persistentCheckbox);
    expect(screen.getByRole('status')).toHaveTextContent('建議預約復健科、骨科或物理治療所');

    const urgentCheckbox = screen.getByLabelText(/單側小腿明顯腫脹、發熱/);
    await user.click(urgentCheckbox);
    expect(screen.getByRole('alert')).toHaveTextContent('請勿繼續按摩或熱敷，應盡快就醫');
  });
});
