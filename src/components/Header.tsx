import {useEffect, useRef, useState} from 'react';
import {PAGE_SECTIONS} from '../data/sections';

interface HeaderProps {
  activeSectionId: string;
  onNavigate: (sectionId: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const DESKTOP_NAV_IDS = ['features', 'routine', 'scenes', 'pricing', 'faq'];

export function Header({
  activeSectionId,
  onNavigate,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const desktopLinks = PAGE_SECTIONS.filter((section) =>
    DESKTOP_NAV_IDS.includes(section.id),
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        mobileMenuOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 600) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-[3px] z-50 border-b border-[#e2e8f0] bg-[#ffffff] dark:border-[#334155] dark:bg-[#0f172a]"
    >

      <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between gap-4 px-4 min-[768px]:gap-8 min-[768px]:px-8">
        <a
          href="#hero"
          onClick={(event) => handleLinkClick(event, 'hero')}
          className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-lg font-bold tracking-tight text-[#111827] transition-colors duration-150 hover:text-[#2563eb] dark:text-[#f8fafc] dark:hover:text-[#60a5fa]"
        >
          A+ PACK
        </a>

        <nav
          aria-label="주요 섹션 이동"
          className="hidden items-center gap-3 min-[601px]:flex min-[768px]:gap-6"
        >
          {desktopLinks.map((section) => {
            const isActive = activeSectionId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(event) => handleLinkClick(event, section.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-[14px] font-medium transition-colors duration-150 min-[768px]:text-base ${
                  isActive
                    ? 'text-[#2563eb] underline decoration-[#2563eb] underline-offset-8 dark:text-[#60a5fa] dark:decoration-[#60a5fa]'
                    : 'text-[#4b5563] hover:text-[#2563eb] dark:text-[#cbd5e1] dark:hover:text-[#60a5fa]'
                }`}
              >
                {section.navLabel}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#trial"
            onClick={(event) => handleLinkClick(event, 'trial')}
            className="hidden min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[#2563eb] px-4 py-2 text-sm font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#1d4ed8] min-[601px]:inline-flex dark:bg-[#60a5fa] dark:text-[#0f172a] dark:hover:bg-[#93c5fd]"
          >
            무료 체험 신청
          </a>

          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
            onClick={onToggleTheme}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-3 text-sm font-medium text-[#111827] transition-colors duration-150 hover:border-[#2563eb] hover:text-[#2563eb] dark:border-[#334155] dark:bg-[#1e293b] dark:text-[#f8fafc] dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa]"
          >
            <span>{isDark ? '다크' : '라이트'}</span>
            <span
              aria-hidden="true"
              className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors duration-150 ${
                isDark ? 'bg-[#60a5fa]' : 'bg-[#cbd5e1]'
              }`}
            >
              <span
                className={`inline-block h-3 w-3 rounded-full bg-[#ffffff] transition-transform duration-150 dark:bg-[#0f172a] ${
                  isDark ? 'translate-x-3.5' : 'translate-x-0.5'
                }`}
              />
            </span>
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#e2e8f0] bg-[#ffffff] text-[#111827] transition-colors duration-150 hover:border-[#2563eb] hover:text-[#2563eb] min-[601px]:hidden dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#f8fafc] dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa]"
          >
            {mobileMenuOpen ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="모바일 섹션 메뉴"
          className="border-t border-[#e2e8f0] bg-[#ffffff] px-4 py-4 min-[601px]:hidden dark:border-[#334155] dark:bg-[#0f172a]"
        >
          <ul className="flex flex-col gap-3">
            {PAGE_SECTIONS.map((section) => {
              const isActive = activeSectionId === section.id;
              const isPrimaryCta = section.id === 'trial';
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(event) => handleLinkClick(event, section.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={
                      isPrimaryCta
                        ? 'flex min-h-[44px] items-center justify-center rounded-md bg-[#2563eb] px-4 text-base font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#1d4ed8] dark:bg-[#60a5fa] dark:text-[#0f172a] dark:hover:bg-[#93c5fd]'
                        : `flex min-h-[44px] items-center justify-between border-b border-[#e2e8f0] text-base font-medium transition-colors duration-150 dark:border-[#334155] ${
                            isActive
                              ? 'text-[#2563eb] dark:text-[#60a5fa]'
                              : 'text-[#111827] hover:text-[#2563eb] dark:text-[#f8fafc] dark:hover:text-[#60a5fa]'
                          }`
                    }
                  >
                    <span>{section.title}</span>
                    {!isPrimaryCta && (
                      <span className="text-sm font-normal tabular-nums text-[#4b5563] dark:text-[#cbd5e1]">
                        {section.index}
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
