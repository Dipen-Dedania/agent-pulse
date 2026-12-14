import { lazy, Suspense, useSyncExternalStore, type ComponentProps } from 'react';

const GlassLayer = lazy(() => import('./liquid-glass/glass-layer').then(({ GlassLayer }) => ({ default: GlassLayer })));
const GlassLens = lazy(() => import('./liquid-glass/glass-lens').then(({ GlassLens }) => ({ default: GlassLens })));
const motionPreference = typeof window === 'undefined' ? undefined : window.matchMedia('(prefers-reduced-motion: reduce)');
function subscribe(listener: () => void) {
  motionPreference?.addEventListener('change', listener);
  return () => motionPreference?.removeEventListener('change', listener);
}
const supportsGlass = () => typeof WebGL2RenderingContext !== 'undefined' && !motionPreference?.matches;
const prerender = () => false;

export function SiteLens({ value }: { value: string }) {
  const enabled = useSyncExternalStore(subscribe, supportsGlass, prerender);
  return enabled ? <Suspense fallback={null}><GlassLens value={value} /></Suspense> : null;
}

// The reference card bends the backdrop at the rim and leaves the center still.
const cardOptics = {
  bendMode: 'radial', bendDepth: 0.7, bendCurve: 12, refraction: 1,
  frostMix: 1, frostEdge: 1, saturation: 1.5, dispersion: 0,
  magnify: 0, light: 0, cursorLight: false, shadow: 0,
} as const;

/** Keep the content mounted when the renderer loads or motion preferences change. */
export function SiteCard({ children, className = '', ...props }: ComponentProps<'div'>) {
  const enabled = useSyncExternalStore(subscribe, supportsGlass, prerender);
  return (
    <div {...props} data-glass-host="" className={`glass-card ${className}`}>
      {enabled && (
        <Suspense fallback={null}>
          <GlassLayer swell={false} blur={3} tint={0.85} optics={cardOptics} />
        </Suspense>
      )}
      <span aria-hidden="true" className="glass-card-shadow" />
      {children}
    </div>
  );
}

export function GlassLink({ children, primary = false, className = '', ...props }: ComponentProps<'a'> & { primary?: boolean }) {
  const enabled = useSyncExternalStore(subscribe, supportsGlass, prerender);
  return (
    <a {...props} data-glass-host="" className={`glass-link ${primary ? 'primary-glass-link' : 'clear-glass-link'} ${className}`}>
      {enabled && (
        <Suspense fallback={null}>
          <GlassLayer material={primary ? 'tinted' : 'clear'} pull={false} blur={5} tint={0.66} />
        </Suspense>
      )}
      <span className="relative">{children}</span>
    </a>
  );
}
