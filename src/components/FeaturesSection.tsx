interface FeatureCard {
  index: string;
  title: string;
  description: string;
  highlightMeta?: string;
  featured?: boolean;
}

const FEATURES: FeatureCard[] = [
  {
    index: '01',
    title: '포커스 타이머',
    description:
      '스마트폰 알림을 차단하고 25분·50분 집중 루틴을 유지합니다',
    highlightMeta: '25분 · 50분 집중 루틴 · 이탈 자동 감지',
    featured: true,
  },
  {
    index: '02',
    title: '에이쁠 노트',
    description:
      '학기별 과제·시험 D-day와 전공 맞춤 필기 속지를 한곳에 정리합니다',
  },
  {
    index: '03',
    title: '10분 통학 암기',
    description:
      '이동 중 오프라인으로 푸는 초미니 O/X 퀴즈와 자동 오답노트',
  },
];

export function FeaturesSection() {
  return (
    <div className="mx-auto max-w-[1080px] px-4 min-[768px]:px-8">
      <h2 className="mb-8 text-[28px] font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc]">
        특징 3가지
      </h2>

      <div className="grid grid-cols-1 gap-6 min-[768px]:grid-cols-12">
        {FEATURES.map((feature) => (
          <article
            key={feature.index}
            className={`flex flex-col justify-between rounded-lg border bg-[#f8fafc] transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.18)] motion-reduce:hover:translate-y-0 dark:bg-[#1e293b] dark:hover:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.55)] ${
              feature.featured
                ? 'border-[#2563eb] p-6 min-[768px]:col-span-7 min-[768px]:row-span-2 min-[768px]:p-8 dark:border-[#60a5fa]'
                : 'border-[#e2e8f0] p-6 hover:border-[#2563eb] min-[768px]:col-span-5 dark:border-[#334155] dark:hover:border-[#60a5fa]'
            }`}
          >
            <div>
              <span className="text-sm font-medium tabular-nums text-[#4b5563] dark:text-[#cbd5e1]">
                {feature.index}
              </span>
              <h3
                className={`mt-2 font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc] ${
                  feature.featured
                    ? 'text-[22px] min-[768px]:text-[24px]'
                    : 'text-[20px]'
                }`}
              >
                {feature.title}
              </h3>
              <p className="mt-4 text-base leading-[1.6] text-[#4b5563] dark:text-[#cbd5e1]">
                {feature.description}
              </p>
            </div>

            {feature.highlightMeta && (
              <p className="mt-8 border-t border-[#e2e8f0] pt-4 text-sm font-medium tabular-nums text-[#4b5563] dark:border-[#334155] dark:text-[#cbd5e1]">
                {feature.highlightMeta}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
