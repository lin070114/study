interface RoutineStep {
  time: string;
  title: string;
  description: string;
}

const ROUTINE_STEPS: RoutineStep[] = [
  {
    time: '08:20',
    title: '통학길',
    description: '어제 틀린 O/X 퀴즈 10분 복습',
  },
  {
    time: '13:00',
    title: '공강 시간',
    description: '에이쁠 투두에 과제·시험 일정 정리',
  },
  {
    time: '19:00',
    title: '도서관',
    description: '투두에서 바로 집중 타이머 시작, 딴짓 차단',
  },
  {
    time: '23:00',
    title: '마무리',
    description: '오늘 누적 집중 시간·점수 리포트 확인',
  },
];

export function RoutineSection() {
  return (
    <div className="mx-auto max-w-[1080px] px-4 min-[768px]:px-8">
      <div className="mb-8">
        <h2 className="text-[28px] font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc]">
          하루 학습 루틴
        </h2>
        <p className="mt-2 text-base leading-[1.6] text-[#4b5563] dark:text-[#cbd5e1]">
          통학길부터 밤 마무리까지, A+ PACK 4단계 이용 방법
        </p>
      </div>

      <ol className="grid grid-cols-1 gap-6 min-[768px]:grid-cols-2 min-[1280px]:grid-cols-4">
        {ROUTINE_STEPS.map((step) => (
          <li
            key={step.time}
            className="flex flex-col rounded-lg border border-[#e2e8f0] bg-[#ffffff] p-6 dark:border-[#334155] dark:bg-[#0f172a]"
          >
            <time className="text-sm font-semibold tabular-nums text-[#4b5563] dark:text-[#cbd5e1]">
              {step.time}
            </time>
            <h3 className="mt-2 text-[20px] font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc]">
              {step.title}
            </h3>
            <p className="mt-4 text-base leading-[1.6] text-[#4b5563] dark:text-[#cbd5e1]">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
