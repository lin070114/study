export interface PageSectionMeta {
  id: string;
  index: string;
  title: string;
  navLabel: string;
  isFooter?: boolean;
}

export const PAGE_SECTIONS: PageSectionMeta[] = [
  {
    id: 'hero',
    index: '01',
    title: '히어로',
    navLabel: '히어로',
  },
  {
    id: 'problem',
    index: '02',
    title: '문제 제기',
    navLabel: '문제 제기',
  },
  {
    id: 'features',
    index: '03',
    title: '특징 3가지',
    navLabel: '특징',
  },
  {
    id: 'routine',
    index: '04',
    title: '하루 학습 루틴',
    navLabel: '학습 루틴',
  },
  {
    id: 'scenes',
    index: '05',
    title: '직접 써보기 (체험하기)',
    navLabel: '직접 써보기',
  },
  {
    id: 'pricing',
    index: '06',
    title: '플랜 안내',
    navLabel: '플랜 안내',
  },
  {
    id: 'faq',
    index: '07',
    title: '자주 묻는 질문',
    navLabel: 'FAQ',
  },
  {
    id: 'trial',
    index: '08',
    title: '무료 체험 신청',
    navLabel: '무료 체험 신청',
  },
  {
    id: 'location',
    index: '09',
    title: '오프라인 체험존 찾아오는 길',
    navLabel: '오시는 길',
  },
  {
    id: 'credits',
    index: '10',
    title: '정보·Credits',
    navLabel: '정보·Credits',
    isFooter: true,
  },
];
