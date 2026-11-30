import {useEffect, useRef, useState} from 'react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function TrialSection() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isFormOpen) {
      emailInputRef.current?.focus();
    }
  }, [isFormOpen]);

  const handleOpenForm = () => {
    setIsFormOpen(true);
    setSubmittedEmail(null);
    setErrorMessage('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setErrorMessage('이메일 주소를 입력해 주세요.');
      setSubmittedEmail(null);
      emailInputRef.current?.focus();
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setErrorMessage('올바른 이메일 주소 형식으로 입력해 주세요.');
      setSubmittedEmail(null);
      emailInputRef.current?.focus();
      return;
    }

    setErrorMessage('');
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <div className="mx-auto max-w-[1080px] px-4 min-[768px]:px-8">
      <div className="max-w-[640px]">
        <h2 className="text-[28px] font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc]">
          지금 바로 A+ PACK으로 공부 루틴을 시작해 보세요
        </h2>

        <div className="mt-6">
          <button
            type="button"
            onClick={handleOpenForm}
            aria-expanded={isFormOpen}
            aria-controls="trial-email-form"
            className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-md bg-[#2563eb] px-6 py-3 text-base font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#1d4ed8] min-[601px]:w-auto dark:bg-[#60a5fa] dark:text-[#0f172a] dark:hover:bg-[#93c5fd]"
          >
            무료 체험 신청하기
          </button>
        </div>

        {isFormOpen && (
          <form
            id="trial-email-form"
            noValidate
            onSubmit={handleSubmit}
            className="mt-6 border-t border-[#e2e8f0] pt-6 dark:border-[#334155]"
          >
            <label
              htmlFor="trial-email-input"
              className="block text-base font-medium text-[#111827] dark:text-[#f8fafc]"
            >
              이메일
            </label>

            <div className="mt-2 flex flex-col gap-4 min-[601px]:flex-row min-[601px]:items-center">
              <input
                ref={emailInputRef}
                id="trial-email-input"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (errorMessage) {
                    setErrorMessage('');
                  }
                }}
                placeholder="name@university.ac.kr"
                aria-invalid={errorMessage ? 'true' : 'false'}
                aria-describedby={
                  errorMessage
                    ? 'trial-email-error'
                    : submittedEmail
                      ? 'trial-email-success'
                      : undefined
                }
                className="min-h-[44px] w-full flex-1 rounded-md border border-[#e2e8f0] bg-[#ffffff] px-4 py-2 text-base text-[#111827] placeholder:text-[#4b5563] focus:border-[#2563eb] focus:outline-none dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#f8fafc] dark:placeholder:text-[#cbd5e1] dark:focus:border-[#60a5fa]"
              />

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[#2563eb] px-6 py-2 text-base font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#1d4ed8] min-[601px]:w-auto dark:bg-[#60a5fa] dark:text-[#0f172a] dark:hover:bg-[#93c5fd]"
              >
                신청 완료
              </button>
            </div>

            {errorMessage && (
              <p
                id="trial-email-error"
                role="alert"
                className="mt-4 text-base font-medium text-[#111827] dark:text-[#f8fafc]"
              >
                안내: {errorMessage}
              </p>
            )}

            {submittedEmail && (
              <p
                id="trial-email-success"
                role="status"
                className="mt-4 text-base text-[#4b5563] dark:text-[#cbd5e1]"
              >
                {submittedEmail} 주소로 무료 체험 신청이 완료되었습니다.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
