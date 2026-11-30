import {useCallback, useEffect, useState} from 'react';
import {CreditsSection} from './components/CreditsSection';
import {FaqSection} from './components/FaqSection';
import {FeaturesSection} from './components/FeaturesSection';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {LocationSection} from './components/LocationSection';
import {PricingSection} from './components/PricingSection';
import {ProblemSection} from './components/ProblemSection';
import {RoutineSection} from './components/RoutineSection';
import {ScrollProgressBar} from './components/ScrollProgressBar';
import {SpecBarSection} from './components/SpecBarSection';
import {TrialSection} from './components/TrialSection';
import {TryItSection} from './components/TryItSection';
import {PAGE_SECTIONS} from './data/sections';

const THEME_STORAGE_KEY = 'aplus-theme';

function getInitialDarkState(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('hero');
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkState);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  useEffect(() => {
    const elements = PAGE_SECTIONS.map((section) =>
      document.getElementById(section.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSectionId(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    setActiveSectionId(sectionId);
    try {
      window.history.replaceState(null, '', `#${sectionId}`);
    } catch {
      // Ignore history restrictions in sandboxed environments
    }
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#ffffff] text-[#111827] dark:bg-[#0f172a] dark:text-[#f8fafc]">
      <ScrollProgressBar />
      <Header
        activeSectionId={activeSectionId}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      <main className="pt-[67px]">
        <section
          id="hero"
          className="scroll-mt-[67px] bg-[#ffffff] py-16 min-[768px]:py-20 dark:bg-[#0f172a]"
        >
          <HeroSection
            onStartTrial={() => handleNavigate('trial')}
            isDark={isDark}
          />
          <div className="mt-12 min-[768px]:mt-16">
            <SpecBarSection />
          </div>
        </section>

        <section
          id="problem"
          className="scroll-mt-[67px] border-t border-[#e2e8f0] bg-[#f8fafc] py-16 min-[768px]:py-20 dark:border-[#334155] dark:bg-[#1e293b]"
        >
          <ProblemSection />
        </section>

        <section
          id="features"
          className="scroll-mt-[67px] border-t border-[#e2e8f0] bg-[#ffffff] py-16 min-[768px]:py-20 dark:border-[#334155] dark:bg-[#0f172a]"
        >
          <FeaturesSection />
        </section>

        <section
          id="routine"
          className="scroll-mt-[67px] border-t border-[#e2e8f0] bg-[#f8fafc] py-16 min-[768px]:py-20 dark:border-[#334155] dark:bg-[#1e293b]"
        >
          <RoutineSection />
        </section>

        <section
          id="scenes"
          className="scroll-mt-[67px] border-t border-[#e2e8f0] bg-[#ffffff] py-16 min-[768px]:py-20 dark:border-[#334155] dark:bg-[#0f172a]"
        >
          <TryItSection />
        </section>

        <section
          id="pricing"
          className="scroll-mt-[67px] border-t border-[#e2e8f0] bg-[#f8fafc] py-16 min-[768px]:py-20 dark:border-[#334155] dark:bg-[#1e293b]"
        >
          <PricingSection onSelectPlan={() => handleNavigate('trial')} />
        </section>

        <section
          id="faq"
          className="scroll-mt-[67px] border-t border-[#e2e8f0] bg-[#ffffff] py-16 min-[768px]:py-20 dark:border-[#334155] dark:bg-[#0f172a]"
        >
          <FaqSection />
        </section>

        <section
          id="trial"
          className="scroll-mt-[67px] border-t border-[#e2e8f0] bg-[#f8fafc] py-16 min-[768px]:py-20 dark:border-[#334155] dark:bg-[#1e293b]"
        >
          <TrialSection />
        </section>

        <section
          id="location"
          className="scroll-mt-[67px] border-t border-[#e2e8f0] bg-[#ffffff] py-16 min-[768px]:py-20 dark:border-[#334155] dark:bg-[#0f172a]"
        >
          <LocationSection />
        </section>
      </main>

      <footer
        id="credits"
        className="scroll-mt-[67px] border-t border-[#e2e8f0] bg-[#f8fafc] py-16 min-[768px]:py-20 dark:border-[#334155] dark:bg-[#1e293b]"
      >
        <CreditsSection />
        <div className="mx-auto mt-8 flex max-w-[1080px] items-center justify-between gap-4 border-t border-[#e2e8f0] px-4 pt-6 text-sm text-[#4b5563] min-[768px]:px-8 dark:border-[#334155] dark:text-[#cbd5e1]">
          <span>A+ PACK</span>
          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              handleNavigate('hero');
            }}
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-2 font-medium text-[#2563eb] transition-colors duration-150 hover:text-[#1d4ed8] dark:text-[#60a5fa] dark:hover:text-[#93c5fd]"
          >
            맨 위로
          </a>
        </div>
      </footer>
    </div>
  );
}
