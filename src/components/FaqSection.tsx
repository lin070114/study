import {useState} from 'react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-mobile',
    question: '모바일에서도 별도 앱 설치 없이 사용할 수 있나요?',
    answer:
      '네, 스마트폰·태블릿·PC 웹 브라우저에서 설치 없이 바로 사용할 수 있습니다. 화면 폭에 맞춰 1열·2열·3열로 자동 정렬되며, 360px 모바일 화면에서도 가로 스크롤 없이 모든 버튼과 입력 칸을 편리하게 조작할 수 있습니다.',
  },
  {
    id: 'faq-offline',
    question: '지하철이나 인터넷이 불안정한 곳에서도 오프라인으로 쓸 수 있나요?',
    answer:
      '네, 포커스 타이머, 에이쁠 투두, 필기→O/X 퀴즈는 모두 외부 서버 없이 브라우저에서 즉시 작동합니다. 페이지를 한 번 열어 두면 통학길이나 지하철처럼 연결이 약한 구간에서도 끊김 없이 복습할 수 있습니다.',
  },
  {
    id: 'faq-data',
    question: '입력한 투두와 집중 기록은 어떻게 저장되나요?',
    answer:
      '현재 브라우저 체험 기능의 투두 목록, 오늘 집중한 시간, 필기 퀴즈는 외부 서버로 전송되지 않고 사용 중인 브라우저 안에서만 처리됩니다. 다크·라이트 테마 설정은 브라우저에 저장되어 새로고침해도 유지되며, Pro 플랜에서는 기기 간 동기화를 지원합니다.',
  },
  {
    id: 'faq-refund',
    question: '결제 후 환불 규정은 어떻게 되나요?',
    answer:
      '결제일로부터 7일 이내에 유료 기능을 사용하지 않은 경우 전액 환불이 가능합니다. 월간 플랜은 다음 결제일 전 언제든 해지할 수 있고, 학기권은 이용 기간을 제외한 잔여 기간에 대해 기준에 따라 환불해 드립니다.',
  },
];

export function FaqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="mx-auto max-w-[1080px] px-4 min-[768px]:px-8">
      <h2 className="mb-8 text-[28px] font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc]">
        자주 묻는 질문
      </h2>

      <div className="divide-y divide-[#e2e8f0] border-y border-[#e2e8f0] dark:divide-[#334155] dark:border-[#334155]">
        {FAQ_ITEMS.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          const panelId = `${item.id}-panel`;
          return (
            <div key={item.id}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold leading-[1.5] text-[#111827] transition-colors duration-150 hover:text-[#2563eb] min-[768px]:text-[18px] dark:text-[#f8fafc] dark:hover:text-[#60a5fa]"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-xl font-normal text-[#4b5563] dark:text-[#cbd5e1]"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 pr-8 text-base leading-[1.6] text-[#4b5563] dark:text-[#cbd5e1]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
