import {useState} from 'react';

type BillingCycle = 'monthly' | 'semester';

interface PricingSectionProps {
  onSelectPlan: () => void;
}

const BASIC_FEATURES = [
  '25분·50분 포커스 타이머',
  '에이쁠 투두 및 타이머 연동',
  '이탈(딴짓) 자동 감지 및 집중 점수',
  '기본 O/X 퀴즈 및 필기 퀴즈 생성',
];

const PRO_FEATURES = [
  'Basic의 모든 기능 포함',
  '전공 맞춤 필기 속지 전체 무제한 이용',
  '오답노트 자동 분류 및 시험 전 집중 복습',
  '주간·월간 누적 집중 리포트 저장 및 기기 동기화',
];

export function PricingSection({onSelectPlan}: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');

  const isSemester = billingCycle === 'semester';

  return (
    <div className="mx-auto max-w-[1080px] px-4 min-[768px]:px-8">
      <div className="mb-8 flex flex-col gap-6 min-[768px]:flex-row min-[768px]:items-end min-[768px]:justify-between">
        <div>
          <h2 className="text-[28px] font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc]">
            플랜 안내
          </h2>
          <p className="mt-2 text-base leading-[1.6] text-[#4b5563] dark:text-[#cbd5e1]">
            무료로 먼저 써보고, 시험 기간에 맞춰 필요한 플랜을 선택하세요.
          </p>
        </div>

        <div
          role="group"
          aria-label="결제 주기 선택"
          className="flex flex-wrap gap-3"
        >
          <button
            type="button"
            aria-pressed={!isSemester}
            onClick={() => setBillingCycle('monthly')}
            className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-md px-4 py-2 text-base font-medium transition-colors duration-150 ${
              !isSemester
                ? 'bg-[#2563eb] text-[#ffffff] dark:bg-[#60a5fa] dark:text-[#0f172a]'
                : 'border border-[#e2e8f0] bg-[#ffffff] text-[#4b5563] hover:border-[#2563eb] hover:text-[#2563eb] dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#cbd5e1] dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa]'
            }`}
          >
            월간
          </button>
          <button
            type="button"
            aria-pressed={isSemester}
            onClick={() => setBillingCycle('semester')}
            className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-md px-4 py-2 text-base font-medium transition-colors duration-150 ${
              isSemester
                ? 'bg-[#2563eb] text-[#ffffff] dark:bg-[#60a5fa] dark:text-[#0f172a]'
                : 'border border-[#e2e8f0] bg-[#ffffff] text-[#4b5563] hover:border-[#2563eb] hover:text-[#2563eb] dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#cbd5e1] dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa]'
            }`}
          >
            학기권 (20% 할인)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 min-[768px]:grid-cols-2">
        <article className="flex flex-col justify-between rounded-lg border border-[#e2e8f0] bg-[#ffffff] p-6 min-[768px]:p-8 dark:border-[#334155] dark:bg-[#0f172a]">
          <div>
            <h3 className="text-[20px] font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc]">
              Basic
            </h3>

            <div className="mt-4">
              <p className="text-3xl font-bold tracking-tight tabular-nums text-[#111827] dark:text-[#f8fafc]">
                무료
              </p>
              <p className="mt-2 text-sm text-[#4b5563] dark:text-[#cbd5e1]">
                설치 없이 브라우저에서 바로 시작
              </p>
            </div>

            <ul className="mt-6 space-y-3 border-t border-[#e2e8f0] pt-6 text-base leading-[1.6] text-[#4b5563] dark:border-[#334155] dark:text-[#cbd5e1]">
              {BASIC_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[#111827] dark:text-[#f8fafc]">
                    —
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={onSelectPlan}
              className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-md border border-[#2563eb] bg-[#ffffff] px-6 py-3 text-base font-medium text-[#2563eb] transition-colors duration-150 hover:bg-[#2563eb] hover:text-[#ffffff] dark:border-[#60a5fa] dark:bg-[#0f172a] dark:text-[#60a5fa] dark:hover:bg-[#60a5fa] dark:hover:text-[#0f172a]"
            >
              무료로 시작하기
            </button>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-lg border border-[#2563eb] bg-[#ffffff] p-6 min-[768px]:p-8 dark:border-[#60a5fa] dark:bg-[#0f172a]">
          <div>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[20px] font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc]">
                Pro
              </h3>
              <span className="shrink-0 whitespace-nowrap rounded bg-[#2563eb] px-2.5 py-1 text-xs font-semibold text-[#ffffff] dark:bg-[#60a5fa] dark:text-[#0f172a]">
                인기
              </span>
            </div>

            <div className="mt-4">
              <p className="text-3xl font-bold tracking-tight tabular-nums text-[#111827] dark:text-[#f8fafc]">
                {isSemester ? '학기권 15,600원' : '월 4,900원'}
              </p>
              <p className="mt-2 text-sm tabular-nums text-[#4b5563] dark:text-[#cbd5e1]">
                {isSemester
                  ? '4개월 기준 · 월 3,900원 (월간 대비 20% 할인)'
                  : '매월 결제 · 학기권 전환 시 15,600원(20% 할인)'}
              </p>
            </div>

            <ul className="mt-6 space-y-3 border-t border-[#e2e8f0] pt-6 text-base leading-[1.6] text-[#111827] dark:border-[#334155] dark:text-[#f8fafc]">
              {PRO_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[#2563eb] dark:text-[#60a5fa]">
                    —
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={onSelectPlan}
              className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-md bg-[#2563eb] px-6 py-3 text-base font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#1d4ed8] dark:bg-[#60a5fa] dark:text-[#0f172a] dark:hover:bg-[#93c5fd]"
            >
              Pro 무료 체험하기
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
