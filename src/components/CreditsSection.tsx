interface CreditRow {
  label: string;
  value: string;
}

const CREDIT_ROWS: CreditRow[] = [
  {
    label: '내가 한 일',
    value: '기획, 문구 작성, 기능 구성, 수정 방향 결정',
  },
  {
    label: 'AI가 한 일',
    value: 'Google AI Studio(Gemini)로 웹페이지 구조와 코드 생성',
  },
  {
    label: '글꼴',
    value: 'Noto Sans KR (SIL Open Font License)',
  },
  {
    label: '지도',
    value: 'Google Maps Embed (iframe 퍼가기)',
  },
  {
    label: '안내',
    value: 'A+ PACK은 수업용으로 기획된 가상의 서비스입니다.',
  },
];

export function CreditsSection() {
  return (
    <div className="mx-auto max-w-[1080px] px-4 min-[768px]:px-8">
      <h2 className="mb-8 text-[28px] font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc]">
        정보·Credits
      </h2>

      <dl className="divide-y divide-[#e2e8f0] border-y border-[#e2e8f0] dark:divide-[#334155] dark:border-[#334155]">
        {CREDIT_ROWS.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 gap-2 py-4 min-[768px]:grid-cols-[160px_1fr] min-[768px]:gap-6"
          >
            <dt className="text-base font-semibold text-[#111827] dark:text-[#f8fafc]">
              {row.label}
            </dt>
            <dd className="text-base leading-[1.6] text-[#4b5563] dark:text-[#cbd5e1]">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
