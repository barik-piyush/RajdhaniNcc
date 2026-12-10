import { Component, type ReactNode, Suspense, lazy } from 'react';
import { TopographyFallback } from './TopographyFallback';
import { useIsMobile, useReducedMotion, useWebGLSupport } from '../../hooks/useMediaCapabilities';

const HeroTopographyScene = lazy(() => import('./HeroTopographyScene'));

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function HeroTopographyCanvas() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const webglSupported = useWebGLSupport();

  if (!webglSupported || reducedMotion) {
    return <TopographyFallback />;
  }

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.42,
      }}
    >
      <CanvasErrorBoundary fallback={<TopographyFallback />}>
        <Suspense fallback={<TopographyFallback />}>
          <HeroTopographyScene isMobile={isMobile} />
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}
