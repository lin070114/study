interface HeroSectionProps {
  onStartTrial: () => void;
  isDark: boolean;
}

function createHeroPlaceholderSrc(isDark: boolean): string {
  const bg = isDark ? '#1e293b' : '#f8fafc';
  const fg = isDark ? '#cbd5e1' : '#4b5563';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="${bg}"/><text x="400" y="300" fill="${fg}" font-family="Noto Sans KR, sans-serif" font-size="24" text-anchor="middle" dominant-baseline="middle">대표 이미지 자리 (4:3)</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function HeroSection({onStartTrial, isDark}: HeroSectionProps) {
  return (
    <div className="mx-auto max-w-[1080px] px-4 min-[768px]:px-8">
      <div className="grid grid-cols-1 gap-6 min-[601px]:grid-cols-12 min-[601px]:grid-rows-[auto_auto] min-[601px]:gap-x-12 min-[601px]:gap-y-6">
        <div className="min-[601px]:col-span-6 min-[601px]:col-start-1 min-[601px]:row-start-1 min-[601px]:self-end">
          <h1 className="text-[40px] font-bold leading-[1.3] tracking-tight text-[#111827] min-[1280px]:text-[48px] dark:text-[#f8fafc]">
            책상에서 통학길까지, 공부의 흐름을 끊지 않는 단 하나의 키트
          </h1>
          <p className="mt-4 text-base leading-[1.6] text-[#4b5563] dark:text-[#cbd5e1]">
            스마트폰 차단 타이머 · 올인원 필기 템플릿 · 10분 틈새 암기
          </p>
        </div>

        <div className="min-[601px]:col-span-6 min-[601px]:col-start-7 min-[601px]:row-span-2 min-[601px]:row-start-1 min-[601px]:self-center">
          <div className="overflow-hidden rounded-lg border border-[#e2e8f0] bg-[#f8fafc] dark:border-[#334155] dark:bg-[#1e293b]">
            <img
              src={createHeroPlaceholderSrc(isDark)}
              width={800}
              height={600}
              alt="책상에서 통학길까지 이어지는 A+ PACK 대학생 올인원 학습 키트 대표 이미지 자리"
              referrerPolicy="no-referrer"
              className="block aspect-[4/3] w-full max-w-full object-cover"
            />
          </div>
        </div>

        <div className="min-[601px]:col-span-6 min-[601px]:col-start-1 min-[601px]:row-start-2 min-[601px]:self-start">
          <a
            href="#trial"
            onClick={(event) => {
              event.preventDefault();
              onStartTrial();
            }}
            className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-md bg-[#2563eb] px-6 py-3 text-base font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#1d4ed8] min-[601px]:w-auto dark:bg-[#60a5fa] dark:text-[#0f172a] dark:hover:bg-[#93c5fd]"
          >
            무료 체험 시작하기
          </a>
        </div>
      </div>
    </div>
  );
}
