import { useEffect, useRef } from 'react';
import IntroSplash from './components/IntroSplash';
import Navbar from './components/Navbar';
import HeroHowSection from './components/HeroHowSection';
import PricingSection from './components/PricingSection';
import AboutSection from './components/AboutSection';
import FeedbackSection from './components/FeedbackSection';
import FaqSection from './components/FaqSection';
import CtaFooterSection from './components/CtaFooterSection';
import SimulationDialog from './components/SimulationDialog';
import { mountHeroScene } from './lib/heroScene';
import { createIntro, createReveal } from './lib/intro';
import { prefersReducedMotion } from './lib/format';

export default function App() {
  const rootRef = useRef(null);
  const ctaRef = useRef(null);
  const simRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let stopReveal = null;
    const stopScene = mountHeroScene(root);
    const stopIntro = createIntro(root, () => {
      stopReveal = createReveal(root, true);
    });
    if (!stopIntro) {
      stopReveal = createReveal(root, false);
    }

    return () => {
      stopIntro?.();
      stopReveal?.();
      stopScene?.();
    };
  }, []);

  const goCta = (behavior) => {
    const el = ctaRef.current;
    if (!el) return;
    el.scrollIntoView({ behavior, block: 'center' });
    const title = el.querySelector('#daftar-title');
    if (title) title.focus({ preventScroll: true });
  };

  const toCta = () => goCta(prefersReducedMotion() ? 'instant' : 'smooth');

  const jumpCta = () => {
    const doc = document.documentElement;
    doc.style.scrollBehavior = 'auto';
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        doc.style.scrollBehavior = '';
      })
    );
    goCta('instant');
  };

  const openSim = () => simRef.current?.open();

  return (
    <div className="tk" ref={rootRef}>
      <IntroSplash />
      <Navbar onJumpCta={jumpCta} />

      <main id="top">
        <HeroHowSection onOpenSim={openSim} />
        <PricingSection onToCta={toCta} />
        <AboutSection onToCta={toCta} />
        <FeedbackSection />
        <FaqSection />
        <CtaFooterSection ctaRef={ctaRef} onOpenSim={openSim} />
      </main>

      <SimulationDialog ref={simRef} onJumpCta={jumpCta} />
    </div>
  );
}
