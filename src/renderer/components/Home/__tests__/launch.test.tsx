import React, { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { initialAppTab } from '../../../../common/app-navigation';
import { FramedContent } from '../../../App';

vi.mock('../../Settings/SettingsPanel', () => ({ SettingsPanel: ({ initialTab }: { initialTab: string }) => {
  const [tab, setTab] = useState(initialTab);
  return <><h1>{tab}</h1><button onClick={() => setTab('backlog')}>Backlog</button></>;
} }));
vi.mock('../../Bubble/Bubble', () => ({ Bubble: () => null }));
vi.mock('../../Tour/TourCard', () => ({ TourCard: () => null }));
vi.mock('../../ScreenEdge/ScreenEdgeOverlay', () => ({ ScreenEdgeOverlay: () => null }));
vi.mock('../../Chrome/WindowChrome', () => ({ WindowChrome: () => null }));
vi.mock('../../../boot-marks', () => ({ bootMark: vi.fn(), signalFirstPaint: vi.fn() }));

beforeEach(() => {
  window.electron = { platform: 'win32', invoke: vi.fn().mockResolvedValue(true), send: vi.fn(), on: vi.fn(), off: vi.fn() };
});
afterEach(cleanup);
describe('launch routing', () => {
  it('resolves explicit tabs, existing settings links, Home links and bare launches', () => {
    expect(initialAppTab(null, null)).toBeUndefined();
    expect(initialAppTab('settings', null)).toBe('hooks');
    expect(initialAppTab('settings', 'backlog')).toBe('backlog');
    expect(initialAppTab('home', null)).toBe('home');
    expect(initialAppTab(null, 'invalid')).toBeUndefined();
  });
  it('opens Home for returning users and retains selected content on rerender', async () => {
    const { rerender } = render(<FramedContent />);
    await screen.findByRole('heading', { name: 'home' });
    fireEvent.click(screen.getByRole('button', { name: 'Backlog' }));
    rerender(<FramedContent />);
    expect(screen.getByRole('heading', { name: 'backlog' })).toBeTruthy();
    expect(screen.queryByText('Continue to Home')).toBeNull();
  });
  it('shows welcome once and acknowledges it separately from the tour', async () => {
    vi.mocked(window.electron.invoke).mockImplementation(async (channel) => channel === 'welcome:get-state' ? false : undefined);
    render(<FramedContent />);
    await screen.findByRole('button', { name: 'Continue to Home' });
    fireEvent.click(screen.getByRole('button', { name: 'Quick tour' }));
    expect(window.electron.send).toHaveBeenCalledWith('tour:start');
    expect(screen.getByRole('button', { name: 'Continue to Home' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Continue to Home' }));
    await screen.findByRole('heading', { name: 'home' });
    expect(window.electron.invoke).toHaveBeenCalledWith('welcome:complete');
  });
  it('honors explicit destinations without querying welcome', () => {
    render(<FramedContent initialTab='analytics' />);
    expect(screen.getByRole('heading', { name: 'analytics' })).toBeTruthy();
    expect(window.electron.invoke).not.toHaveBeenCalled();
  });
  it('offers a retry when startup state is unavailable', async () => {
    vi.mocked(window.electron.invoke).mockRejectedValueOnce(new Error('offline'));
    render(<FramedContent />);
    fireEvent.click(await screen.findByRole('button', { name: 'Retry opening Home' }));
    await screen.findByRole('heading', { name: 'home' });
  });
});
