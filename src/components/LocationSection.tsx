export function LocationSection() {
  return (
    <div className="mx-auto max-w-[1080px] px-4 min-[768px]:px-8">
      <h2 className="mb-8 text-[28px] font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc]">
        오프라인 체험존 찾아오는 길
      </h2>

      <div className="w-full overflow-hidden rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc] dark:border-[#334155] dark:bg-[#1e293b]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m5!3m3!1m2!1s0x357b4116d0196943%3A0xb56a9d5a27fd63eb!2z7ZWc7Iug64yA7ZWZ6rWQ!5e0!3m2!1sko!2skr!4v1796024285809!5m2!1sko!2skr"
          title="A+ PACK 오프라인 체험존 찾아오는 길 지도"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="block h-[360px] w-full max-w-full rounded-[8px] border-0"
        />
      </div>
    </div>
  );
}
