import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { AntigravityUsageSection } from '../AntigravityUsageSection';

it('offers the weekly scheduler as an explicit opt-in on existing configurations', () => {
  const onChange = vi.fn();
  const config = {
    enabled: true, intervalMs: 300000,
    capWarning: { enabled: false, threshold: 20 }, nudge: { enabled: false, threshold: 50 },
  };
  render(<AntigravityUsageSection config={config} onChange={onChange} status={{state: 'unknown'}} onRefresh={() => {}} />);
  const toggle = screen.getByRole('switch', { name: 'Enable Antigravity weekly scheduler' });
  expect(toggle).toHaveAttribute('aria-checked', 'false');
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(toggle);
  expect(onChange).toHaveBeenCalledWith({ weeklyOpenerEnabled: true });
});
