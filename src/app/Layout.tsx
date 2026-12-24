import { Suspense, useEffect, useRef } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { SkyBackdrop } from '../components/SkyBackdrop';
import { TopAtmosphereBar } from '../components/TopAtmosphereBar';
import { MyMelodyGuide } from '../components/MyMelodyGuide';
import { ClickSpark } from '../components/ClickSpark';
import { PageLoader } from '../components/ui/PageLoader';
import { ErrorBoundary } from '../components/ui/ErrorBoundary';
import { useTheme } from '../hooks/useTheme';
import { useLenis } from '../hooks/useLenis';
import { usePageMeta } from '../hooks/usePageMeta';
import { getRouteMetaByPath } from './routes';

const pageVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 14 : -14,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -10 : 10,
  }),
};

export function Layout() {
  const location = useLocation();
  const outlet = useOutlet();
  const { theme, toggleTheme } = useTheme();
  const { scrollToTop } = useLenis();

  const currentRoute = getRouteMetaByPath(location.pathname);
  const prevDepthRef = useRef<number>(currentRoute.depth);
  const direction = currentRoute.depth >= prevDepthRef.current ? 1 : -1;

  useEffect(() => {
    prevDepthRef.current = currentRoute.depth;
    scrollToTop(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, currentRoute.depth]);

  usePageMeta({
    title: currentRoute.title,
    description: currentRoute.description,
  });

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark
        sparkColor={theme === 'ink' ? '#f4adc0' : '#c93b68'}
        secondaryColor={theme === 'ink' ? '#fff3f6' : '#f4adc0'}
        sparkSize={9}
        sparkRadius={24}
        sparkCount={8}
        duration={380}
      >
        <div className="relative min-h-dvh overflow-x-hidden">
          <SkyBackdrop theme={theme} />
          <TopAtmosphereBar
            theme={theme}
            onToggleTheme={toggleTheme}
            isRefugioActive={currentRoute.key === 'refugio'}
          />

          <main
            className="relative z-10 pb-20"
            style={{ paddingBottom: 'calc(5rem + env(safe-area-inset-bottom))' }}
          >
            <ErrorBoundary>
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={location.pathname}
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: 0.22,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                >
                  <Suspense fallback={<PageLoader />}>{outlet}</Suspense>
                </motion.div>
              </AnimatePresence>
            </ErrorBoundary>
          </main>

          <MyMelodyGuide currentRoute={currentRoute} />
        </div>
      </ClickSpark>
    </MotionConfig>
  );
}
