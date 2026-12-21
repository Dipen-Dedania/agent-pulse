import { useEffect, useRef, useState } from 'react';
import { featureSections, type FeatureSectionData } from '../data/features';
import { SiteCard } from './SiteGlass';

interface Props {
  initialFeature: FeatureSectionData;
  onClose: () => void;
}

export default function ScreenshotLightbox({ initialFeature, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(() => featureSections.indexOf(initialFeature));
  const feature = featureSections[index];
  const count = featureSections.length;

  function move(delta: number) {
    setIndex(current => (current + delta + count) % count);
  }

  useEffect(() => {
    const element = dialog.current!;
    const trigger = document.activeElement;
    element.showModal();
    return () => {
      element.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="Feature screenshots"
      className="screenshot-lightbox"
      onCancel={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}
    >
      <img
        key={feature.id}
        src={feature.screenshot}
        alt={feature.screenshotAlt}
        className="min-h-0 max-w-full rounded-2xl object-contain shadow-2xl"
      />
      <SiteCard className="flex max-w-full shrink-0 items-center gap-1 p-1.5 text-midnight-navy">
        <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <p aria-live="polite" aria-atomic="true" className="px-1 text-center text-xs font-semibold sm:px-4 sm:text-sm">
          {feature.eyebrow}
          <span className="block text-xs font-medium text-slate-blue">{index + 1} of {count}</span>
        </p>
        <button type="button" aria-label="Next screenshot" onClick={() => move(1)}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M9 6l6 6-6 6" /></svg>
        </button>
        <span className="h-6 w-px bg-midnight-navy/20" aria-hidden />
        <button type="button" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </SiteCard>
    </dialog>
  );
}
