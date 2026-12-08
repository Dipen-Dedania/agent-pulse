import React, { useEffect, useState } from 'react';
import { Bubble } from './components/Bubble/Bubble';
import { SettingsPanel } from './components/Settings/SettingsPanel';
import { TooltipOverlay, AnimatedLogo, Button } from './components/Shared';
import { TourCard } from './components/Tour/TourCard';
import { ScreenEdgeOverlay } from './components/ScreenEdge/ScreenEdgeOverlay';
import { WindowChrome } from './components/Chrome/WindowChrome';
import { BootGate } from './BootGate';
import { bootMark, signalFirstPaint } from './boot-marks';
import { ToolId } from '../common/types';
import { initialAppTab, type AppTab } from '../common/app-navigation';
import { motion, MotionConfig, Transition, Variants } from 'framer-motion';
import { gentle, listContainer, listItem } from './motion';

// The hero's feature-card stagger reuses `listContainer`'s cadence but waits
// for the hero text above to settle first — a local spread, not a new token.
const heroFeatureGrid: Variants = {
  initial: listContainer.initial,
  animate: {
    transition: {
      ...(listContainer.animate as { transition: Transition }).transition,
      delayChildren: 0.3,
    },
  },
};

type Feature = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

const iconClass = 'w-5 h-5';

const FEATURES: Feature[] = [
  {
    title: 'Status Bubbles',
    description:
      'Always-on-top, draggable indicators for every agent on your desktop.',
    icon: (
      <svg
        className={iconClass}
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <circle cx='8' cy='9' r='4' />
        <circle cx='16' cy='15' r='3' />
      </svg>
    ),
  },
  {
    title: 'Unified Bridge',
    description:
      'Normalizes lifecycle events from Claude, Cursor, Copilot, ChatGPT (Codex), Kiro & Antigravity.',
    icon: (
      <svg
        className={iconClass}
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M4 12c4-6 12-6 16 0' />
        <circle cx='4' cy='12' r='1.5' />
        <circle cx='20' cy='12' r='1.5' />
        <circle cx='12' cy='6' r='1.5' />
      </svg>
    ),
  },
  {
    title: 'Usage Meters',
    description:
      'Live Claude, ChatGPT (Codex) & Antigravity quota tracking with cap & nudge alerts.',
    icon: (
      <svg
        className={iconClass}
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M3 17a9 9 0 0 1 18 0' />
        <path d='M12 17l4-5' />
        <circle cx='12' cy='17' r='1' />
      </svg>
    ),
  },
  {
    title: 'Command Guardrails',
    description:
      'Block risky shell commands before they reach an agent — core + custom rules.',
    icon: (
      <svg
        className={iconClass}
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z' />
        <path d='M9 12l2 2 4-4' />
      </svg>
    ),
  },
  {
    title: 'Pulse Timeline',
    description:
      'Local heatmap, hour-of-day rhythm, tool mix & project breakdown — fully private.',
    icon: (
      <svg
        className={iconClass}
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M3 12h4l2-6 4 12 2-6h6' />
      </svg>
    ),
  },
  {
    title: 'Auto-Updates',
    description:
      'Background delivery via Firebase Storage — always on the latest signed build.',
    icon: (
      <svg
        className={iconClass}
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M21 12a9 9 0 1 1-3-6.7' />
        <path d='M21 4v5h-5' />
      </svg>
    ),
  },
];

const FeatureCard: React.FC<{ feature: Feature }> = ({ feature }) => (
  <motion.div
    variants={listItem}
    className='text-left glass-secondary p-3 transition-colors'
  >
    <div className='flex items-center gap-2 mb-1'>
      <div className='w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-edge flex items-center justify-center text-info shrink-0'>
        {feature.icon}
      </div>
      <h3 className='text-[13px] font-semibold text-strong leading-tight'>
        {feature.title}
      </h3>
    </div>
    <p className='text-[11px] text-muted leading-snug'>
      {feature.description}
    </p>
  </motion.div>
);

// First-launch introduction; returning users go directly to the dashboard.
const Landing: React.FC<{ onConfigure: () => void }> = ({ onConfigure }) => {
  useEffect(() => { bootMark('landing-mounted'); }, []);
  const startTour = () => window.electron.send('tour:start');
  // The liquid wallpaper the glass feature cards blur against comes from the
  // enclosing WindowChrome (see .settings-liquid-bg in index.css).
  return (
    <div className='h-full w-full text-body flex items-center justify-center font-sans overflow-y-auto relative py-5'>
      {/* Accent glows for "Enterprise" feel, now layered over the mesh. Toned
          down in light mode so they tint the pastel base instead of muddying it. */}
      <div className='absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 light:bg-blue-500/10 blur-[120px] rounded-full pointer-events-none' />
      <div className='absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 light:bg-purple-500/10 blur-[120px] rounded-full pointer-events-none' />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={gentle}
        className='z-10 text-center max-w-2xl w-full px-6'
      >
        <AnimatedLogo
          variant='alive'
          className='w-24 h-24 sm:w-20 sm:h-20 mx-auto mb-4 drop-shadow-[0_8px_32px_rgba(59,130,246,0.35)]'
        />
        <h1 className='text-6xl font-extrabold tracking-tight pb-5 bg-clip-text text-transparent bg-gradient-to-b from-strong to-muted'>
          Agent Pulse
        </h1>
        <p className='text-lg text-muted leading-relaxed'>
          Ambient, glanceable awareness for your AI coding team.
          <br />
          <span className='text-sm opacity-60'>
            Stop tab-switching. Start observing.
          </span>
        </p>
        <motion.div
          className='grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-10'
          variants={heroFeatureGrid}
          initial='initial'
          animate='animate'
        >
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </motion.div>

        <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
          <Button onClick={onConfigure}>Continue to Home</Button>
          <Button variant='secondary' onClick={startTour}>Quick tour</Button>
        </div>
      </motion.div>
    </div>
  );
};

// Resolve welcome only after boot IPC is ready. Tour replay never navigates.
export const FramedContent: React.FC<{ initialTab?: AppTab }> = ({ initialTab }) => {
  const [welcome, setWelcome] = useState<boolean | null>(initialTab ? false : null);
  const [error, setError] = useState(false);
  const load = () => {
    setError(false);
    window.electron.invoke('welcome:get-state').then((seen: boolean) => setWelcome(!seen)).catch(() => setError(true));
  };
  useEffect(() => { if (!initialTab) load(); }, [initialTab]);
  if (welcome === null) return <div className='p-6 text-muted'>{error ? <Button onClick={load}>Retry opening Home</Button> : 'Opening Agent Pulse…'}</div>;
  if (!welcome) return <SettingsPanel initialTab={initialTab ?? 'home'} />;
  return <>{error && <p role='alert' className='text-danger px-6'>Could not save your welcome preference. Please try Continue to Home again.</p>}<Landing onConfigure={() => {
    window.electron.invoke('welcome:complete').then(() => setWelcome(false)).catch(() => setError(true));
  }} /></>;
};

const App: React.FC = () => {
  const params = new URLSearchParams(window.location.search);
  const toolId = (params.get('toolId') as ToolId) || null;
  const view = params.get('view');

  // Framed window only: the settings window is created hidden behind the
  // floating logo splash. Two frames after the first commit the pixels are
  // really there, so tell main to show the window and close the splash.
  const isOverlay = view === 'tooltip' || view === 'tour' || view === 'screen-edge';
  useEffect(() => {
    if (toolId || isOverlay) return;
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => signalFirstPaint());
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Bubbles render outside MotionConfig — their animation is hand-tuned for the
  // always-on-top transparent window and must stay as-is for performance.
  if (toolId) {
    return <Bubble toolId={toolId} demo={params.get('demo') === '1'} />;
  }

  // Tooltip / tour / screen-edge are transparent overlay windows with no frame.
  const overlay = !isOverlay ? null
    : view === 'tooltip' ? <TooltipOverlay />
    : view === 'tour' ? <TourCard />
    : <ScreenEdgeOverlay />;

  // Every non-bubble view honors the OS "reduce motion" setting: transforms and
  // layout animations collapse to instant, cross-fades stay.
  if (overlay) {
    return <MotionConfig reducedMotion='user'>{overlay}</MotionConfig>;
  }

  // Only the Settings window has a real frame. WindowChrome (title bar +
  // wallpaper) stays mounted across the view switch; the content cross-fades.
  // The Settings panel waits behind BootGate until the main process reports
  // that every IPC handler it calls at mount is registered.
  return (
    <MotionConfig reducedMotion='user'>
      <WindowChrome>
        <BootGate><FramedContent initialTab={initialAppTab(view, params.get('tab'))} /></BootGate>
      </WindowChrome>
    </MotionConfig>
  );
};

export default App;
