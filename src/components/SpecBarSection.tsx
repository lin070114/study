interface SpecItem {
  index: string;
  label: string;
}

const SPEC_ITEMS: SpecItem[] = [
  {index: '01', label: '25/50분 집중 루틴'},
  {index: '02', label: '이탈(딴짓) 자동 감지'},
  {index: '03', label: '필기 → O/X 퀴즈 즉시 변환'},
  {index: '04', label: '설치 없이 브라우저 무료 실행'},
];

export function SpecBarSection() {
  return (
    <div className="mx-auto max-w-[1080px] px-4 min-[768px]:px-8">
      <div
        role="region"
        aria-label="A+ PACK 핵심 스펙 요약"
        className="grid grid-cols-2 gap-4 min-[768px]:grid-cols-4 min-[768px]:gap-6"
      >
        {SPEC_ITEMS.map((item) => (
          <div
            key={item.index}
            className="flex flex-col justify-between rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-4 min-[768px]:p-6 dark:border-[#334155] dark:bg-[#1e293b]"
          >
            <span className="text-sm font-medium tabular-nums text-[#4b5563] dark:text-[#cbd5e1]">
              {item.index}
            </span>
            <p className="mt-2 text-base font-semibold leading-[1.5] text-[#111827] dark:text-[#f8fafc]">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
