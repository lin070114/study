import {useState} from 'react';
import {HERO_STUDY_KIT_DATA_URL} from '../assets/heroStudyKitData';

interface HeroSectionProps {
  onStartTrial: () => void;
  isDark: boolean;
}

export function HeroSection({onStartTrial}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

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
            {imageError ? (
              <div className="flex aspect-[4/3] w-full items-center justify-center px-6 text-center text-base text-[#4b5563] dark:text-[#cbd5e1]">
                A+ PACK 대학생 올인원 학습 키트
              </div>
            ) : (
              <img
                src={HERO_STUDY_KIT_DATA_URL}
                width={800}
                height={600}
                alt="햇살이 드는 대학 캠퍼스 창가 책상에서 스마트폰 포커스 타이머와 태블릿 강의 필기, 노트를 함께 활용해 공부하는 대학생의 A+ PACK 학습 장면"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="block aspect-[4/3] w-full max-w-full object-cover"
              />
            )}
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
