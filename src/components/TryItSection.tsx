import {useCallback, useEffect, useRef, useState} from 'react';

type TabKey = 'timer' | 'todo' | 'quiz';

interface TabOption {
  key: TabKey;
  label: string;
}

interface TodoItem {
  id: number;
  text: string;
  done: boolean;
}

interface QuizQuestion {
  id: string;
  statement: string;
  answer: 'O' | 'X';
  explanation: string;
}

interface SessionResult {
  completedMinutes: number;
  distractions: number;
  score: number;
  completedTaskTitle: string | null;
}

const TAB_OPTIONS: TabOption[] = [
  {key: 'timer', label: '포커스 타이머'},
  {key: 'todo', label: '에이쁠 투두'},
  {key: 'quiz', label: '필기 → 퀴즈'},
];

const TIMER_PRESETS: Array<25 | 50> = [25, 50];

const INITIAL_TODOS: TodoItem[] = [
  {id: 1, text: '전공 강의 필기 핵심 개념 정리하기', done: false},
  {id: 2, text: '이번 주 과제 마감 D-day 확인하기', done: false},
];

const DEFAULT_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'default-1',
    statement:
      '시험 전날 밤을 새워 몰아 공부하는 것보다 여러 날에 걸쳐 나누어 복습하는 분산 학습이 장기 기억에 더 유리하다.',
    answer: 'O',
    explanation:
      '일정 간격을 두고 반복 복습하는 분산 학습은 벼락치기보다 기억 유지율을 높여 줍니다.',
  },
  {
    id: 'default-2',
    statement:
      '교재 문장을 그대로 밑줄 긋고 다시 읽는 방식은 스스로 질문을 떠올려 답하는 인출 연습보다 암기 효과가 높다.',
    answer: 'X',
    explanation:
      '단순 반복 읽기보다 백지 복습이나 O/X 퀴즈처럼 기억을 직접 꺼내는 인출 연습이 암기에 더 효과적입니다.',
  },
  {
    id: 'default-3',
    statement:
      '공부 중 스마트폰 알림을 잠깐만 확인하고 내려놓으면 원래의 깊은 집중 상태로 돌아가는 데 추가 시간이 거의 들지 않는다.',
    answer: 'X',
    explanation:
      '짧은 알림 확인이라도 주의 전환 비용이 발생해 이전의 집중 흐름을 회복하는 데 시간이 더 필요합니다.',
  },
];

const NOTES_PLACEHOLDER = [
  '분산 학습: 여러 날에 걸쳐 나누어 복습하는 학습 방법',
  '인출 연습: 기억을 스스로 떠올려 확인하는 암기 방식',
  '포모도로 기법: 25분 집중과 짧은 휴식을 반복하는 시간 관리법',
].join('\n');

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function getTopicParticle(word: string): '은' | '는' {
  const trimmed = word.trim();
  if (!trimmed) {
    return '는';
  }
  const lastCharCode = trimmed.charCodeAt(trimmed.length - 1);
  if (lastCharCode >= 0xac00 && lastCharCode <= 0xd7a3) {
    return (lastCharCode - 0xac00) % 28 !== 0 ? '은' : '는';
  }
  return '는';
}

function generateNotesQuiz(rawInput: string): {
  questions?: QuizQuestion[];
  error?: string;
  usedDefault?: boolean;
} {
  const trimmedAll = rawInput.trim();
  if (!trimmedAll) {
    return {questions: DEFAULT_QUIZ_QUESTIONS, usedDefault: true};
  }

  const lines = trimmedAll
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 2) {
    return {
      error: '2줄 이상 입력해 주세요. (한 줄에 "용어: 설명" 형식)',
    };
  }

  const entries: Array<{term: string; description: string}> = [];
  for (const line of lines) {
    const colonIndex = line.search(/[:：]/);
    if (colonIndex <= 0) {
      return {
        error: '모든 줄을 "용어: 설명" 형식으로 입력해 주세요.',
      };
    }

    const term = line.slice(0, colonIndex).trim();
    const description = line.slice(colonIndex + 1).trim();
    if (!term || !description) {
      return {
        error: '용어와 설명을 모두 입력해 주세요. (예: 분산 학습: 나누어 복습하기)',
      };
    }

    entries.push({term, description});
  }

  const targetFalseCount = Math.max(1, Math.floor(entries.length / 2));
  const falseIndices = new Set<number>();
  for (let i = 0; i < entries.length && falseIndices.size < targetFalseCount; i += 1) {
    if (i % 2 === 1) {
      falseIndices.add(i);
    }
  }
  if (falseIndices.size === 0 && entries.length >= 2) {
    falseIndices.add(1);
  }

  const generated: QuizQuestion[] = entries.map((entry, idx) => {
    let isFalse = falseIndices.has(idx);
    let shownDescription = entry.description;

    if (isFalse) {
      const candidate =
        entries.find(
          (other, otherIdx) =>
            otherIdx !== idx && other.description !== entry.description,
        ) ?? null;

      if (candidate) {
        shownDescription = candidate.description;
      } else {
        isFalse = false;
      }
    }

    const particle = getTopicParticle(entry.term);
    const statement = `${entry.term}${particle} ${shownDescription}이다. (O/X)`;

    return {
      id: `custom-${idx}-${entry.term}`,
      statement,
      answer: isFalse ? 'X' : 'O',
      explanation: isFalse
        ? `${entry.term}의 올바른 설명은 "${entry.description}"입니다.`
        : `${entry.term}의 설명이 맞습니다.`,
    };
  });

  const mixed: QuizQuestion[] = [];
  let left = 0;
  let right = generated.length - 1;
  while (left <= right) {
    mixed.push(generated[left]);
    if (left !== right) {
      mixed.push(generated[right]);
    }
    left += 1;
    right -= 1;
  }

  return {questions: mixed, usedDefault: false};
}

export function TryItSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('timer');
  const tabButtonRefs = useRef<Record<TabKey, HTMLButtonElement | null>>({
    timer: null,
    todo: null,
    quiz: null,
  });

  // Tab 1: Focus Timer state
  const [selectedMinutes, setSelectedMinutes] = useState<25 | 50>(25);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeTaskId, setActiveTaskId] = useState<number | null>(null);
  const [activeTaskTitle, setActiveTaskTitle] = useState<string | null>(null);
  const [distractionCount, setDistractionCount] = useState<number>(0);
  const [todayFocusMinutes, setTodayFocusMinutes] = useState<number>(0);
  const [sessionResult, setSessionResult] = useState<SessionResult | null>(null);

  const endTimeRef = useRef<number | null>(null);
  const isRunningRef = useRef<boolean>(false);
  const selectedMinutesRef = useRef<25 | 50>(25);
  const distractionCountRef = useRef<number>(0);
  const activeTaskIdRef = useRef<number | null>(null);
  const activeTaskTitleRef = useRef<string | null>(null);

  // Tab 2: A+ Todo state
  const [todos, setTodos] = useState<TodoItem[]>(INITIAL_TODOS);
  const [todoInput, setTodoInput] = useState<string>('');
  const [todoError, setTodoError] = useState<string>('');
  const todoInputRef = useRef<HTMLInputElement | null>(null);
  const nextTodoIdRef = useRef<number>(3);

  // Tab 3: Notes -> O/X Quiz state
  const [notesInput, setNotesInput] = useState<string>('');
  const [notesError, setNotesError] = useState<string>('');
  const [quizSourceNote, setQuizSourceNote] = useState<string>(
    '입력 칸이 비어 있으면 기본 O/X 3문제로 바로 풀 수 있습니다.',
  );
  const [fullQuizQuestions, setFullQuizQuestions] = useState<QuizQuestion[]>(
    DEFAULT_QUIZ_QUESTIONS,
  );
  const [activeQuizQuestions, setActiveQuizQuestions] = useState<QuizQuestion[]>(
    DEFAULT_QUIZ_QUESTIONS,
  );
  const [isWrongOnlyMode, setIsWrongOnlyMode] = useState<boolean>(false);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<'O' | 'X' | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [isQuizFinished, setIsQuizFinished] = useState<boolean>(false);
  const notesTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);

  useEffect(() => {
    selectedMinutesRef.current = selectedMinutes;
  }, [selectedMinutes]);

  useEffect(() => {
    distractionCountRef.current = distractionCount;
  }, [distractionCount]);

  useEffect(() => {
    activeTaskIdRef.current = activeTaskId;
  }, [activeTaskId]);

  useEffect(() => {
    activeTaskTitleRef.current = activeTaskTitle;
  }, [activeTaskTitle]);

  const finishFocusSession = useCallback(() => {
    endTimeRef.current = null;
    isRunningRef.current = false;
    setIsRunning(false);
    setSecondsLeft(0);

    const completedMins = selectedMinutesRef.current;
    const distractions = distractionCountRef.current;
    const score = Math.max(0, 100 - distractions * 10);
    const linkedTaskId = activeTaskIdRef.current;
    const linkedTaskTitle = activeTaskTitleRef.current;

    setTodayFocusMinutes((prev) => prev + completedMins);

    if (linkedTaskId !== null) {
      setTodos((prev) =>
        prev.map((item) =>
          item.id === linkedTaskId ? {...item, done: true} : item,
        ),
      );
    }

    setSessionResult({
      completedMinutes: completedMins,
      distractions,
      score,
      completedTaskTitle: linkedTaskTitle,
    });
  }, []);

  const syncRemainingFromClock = useCallback(() => {
    if (!isRunningRef.current || endTimeRef.current === null) {
      return;
    }

    const remainingMs = endTimeRef.current - Date.now();
    if (remainingMs <= 0) {
      finishFocusSession();
      return;
    }

    setSecondsLeft(Math.ceil(remainingMs / 1000));
  }, [finishFocusSession]);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    syncRemainingFromClock();
    const intervalId = window.setInterval(syncRemainingFromClock, 250);
    return () => window.clearInterval(intervalId);
  }, [isRunning, syncRemainingFromClock]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!isRunningRef.current) {
        return;
      }

      if (document.hidden) {
        distractionCountRef.current += 1;
        setDistractionCount(distractionCountRef.current);
      } else {
        syncRemainingFromClock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [syncRemainingFromClock]);

  const handleSelectPreset = (minutes: 25 | 50) => {
    endTimeRef.current = null;
    isRunningRef.current = false;
    setIsRunning(false);
    setSelectedMinutes(minutes);
    setSecondsLeft(minutes * 60);
    distractionCountRef.current = 0;
    setDistractionCount(0);
    setSessionResult(null);
  };

  const handleStartTimer = () => {
    const isFreshStart =
      secondsLeft === 0 || secondsLeft === selectedMinutes * 60;
    const durationSeconds =
      secondsLeft === 0 ? selectedMinutes * 60 : secondsLeft;

    if (isFreshStart) {
      distractionCountRef.current = 0;
      setDistractionCount(0);
      setSessionResult(null);
    }

    setSecondsLeft(durationSeconds);
    endTimeRef.current = Date.now() + durationSeconds * 1000;
    isRunningRef.current = true;
    setIsRunning(true);
  };

  const handlePauseTimer = () => {
    if (endTimeRef.current !== null) {
      const remainingMs = Math.max(0, endTimeRef.current - Date.now());
      setSecondsLeft(Math.ceil(remainingMs / 1000));
    }
    endTimeRef.current = null;
    isRunningRef.current = false;
    setIsRunning(false);
  };

  const handleResetTimer = () => {
    endTimeRef.current = null;
    isRunningRef.current = false;
    setIsRunning(false);
    setSecondsLeft(selectedMinutes * 60);
    distractionCountRef.current = 0;
    setDistractionCount(0);
    setSessionResult(null);
  };

  const handleStartFocusForTodo = (todo: TodoItem) => {
    const durationSeconds = selectedMinutes * 60;
    activeTaskIdRef.current = todo.id;
    activeTaskTitleRef.current = todo.text;
    setActiveTaskId(todo.id);
    setActiveTaskTitle(todo.text);

    distractionCountRef.current = 0;
    setDistractionCount(0);
    setSessionResult(null);
    setSecondsLeft(durationSeconds);

    endTimeRef.current = Date.now() + durationSeconds * 1000;
    isRunningRef.current = true;
    setIsRunning(true);
    setActiveTab('timer');
  };

  const handleAddTodo = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = todoInput.trim();
    if (!trimmed) {
      setTodoError('할 일을 입력해 주세요.');
      todoInputRef.current?.focus();
      return;
    }

    setTodos((prev) => [
      ...prev,
      {id: nextTodoIdRef.current++, text: trimmed, done: false},
    ]);
    setTodoInput('');
    setTodoError('');
    todoInputRef.current?.focus();
  };

  const handleToggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? {...item, done: !item.done} : item,
      ),
    );
  };

  const handleDeleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
    if (activeTaskIdRef.current === id) {
      activeTaskIdRef.current = null;
      activeTaskTitleRef.current = null;
      setActiveTaskId(null);
      setActiveTaskTitle(null);
    }
  };

  const handleCreateQuiz = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const generated = generateNotesQuiz(notesInput);

    if (generated.error || !generated.questions) {
      setNotesError(generated.error ?? '입력 형식을 확인해 주세요.');
      notesTextareaRef.current?.focus();
      return;
    }

    setNotesError('');
    setFullQuizQuestions(generated.questions);
    setActiveQuizQuestions(generated.questions);
    setIsWrongOnlyMode(false);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setResults([]);
    setIsQuizFinished(false);
    setQuizSourceNote(
      generated.usedDefault
        ? '기본 O/X 3문제로 시작합니다.'
        : `입력한 필기로 O/X ${generated.questions.length}문제를 만들었습니다.`,
    );
  };

  const currentQuestion = activeQuizQuestions[questionIndex];

  const handleChooseAnswer = (choice: 'O' | 'X') => {
    if (selectedAnswer !== null || !currentQuestion) {
      return;
    }
    const isCorrect = choice === currentQuestion.answer;
    setSelectedAnswer(choice);
    setResults((prev) => [...prev, isCorrect]);
  };

  const handleNextQuestion = () => {
    if (questionIndex + 1 < activeQuizQuestions.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setIsQuizFinished(true);
    }
  };

  const handleRestartFullQuiz = () => {
    setActiveQuizQuestions(fullQuizQuestions);
    setIsWrongOnlyMode(false);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setResults([]);
    setIsQuizFinished(false);
  };

  const handleRetryWrongOnly = () => {
    const wrongQuestions = activeQuizQuestions.filter(
      (_, idx) => results[idx] === false,
    );
    if (wrongQuestions.length === 0) {
      return;
    }
    setActiveQuizQuestions(wrongQuestions);
    setIsWrongOnlyMode(true);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setResults([]);
    setIsQuizFinished(false);
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIdx: number,
  ) => {
    let nextIdx: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIdx = (currentIdx + 1) % TAB_OPTIONS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIdx = (currentIdx - 1 + TAB_OPTIONS.length) % TAB_OPTIONS.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = TAB_OPTIONS.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      const nextKey = TAB_OPTIONS[nextIdx].key;
      setActiveTab(nextKey);
      tabButtonRefs.current[nextKey]?.focus();
    }
  };

  const completedTodosCount = todos.filter((item) => item.done).length;
  const totalScore = results.filter(Boolean).length;
  const wrongCount = results.filter((correct) => !correct).length;

  const timerStatusText =
    secondsLeft === 0
      ? '집중 시간이 완료되었습니다.'
      : isRunning
        ? '집중 타이머가 진행 중입니다.'
        : secondsLeft < selectedMinutes * 60
          ? '일시정지 상태입니다.'
          : `${selectedMinutes}분 집중 루틴이 준비되었습니다.`;

  return (
    <div className="mx-auto max-w-[1080px] px-4 min-[768px]:px-8">
      <div className="mb-8 flex flex-col gap-6">
        <h2 className="text-[28px] font-bold leading-[1.4] tracking-tight text-[#111827] dark:text-[#f8fafc]">
          직접 써보기 (체험하기)
        </h2>

        <div
          role="tablist"
          aria-label="A+ PACK 기능 체험 탭"
          className="flex flex-wrap gap-3"
        >
          {TAB_OPTIONS.map((tab, idx) => {
            const isSelected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabButtonRefs.current[tab.key] = el;
                }}
                id={`tab-${tab.key}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.key}`}
                onClick={() => setActiveTab(tab.key)}
                onKeyDown={(event) => handleTabKeyDown(event, idx)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-md px-4 py-2 text-base font-medium transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#2563eb] text-[#ffffff] dark:bg-[#60a5fa] dark:text-[#0f172a]'
                    : 'border border-[#e2e8f0] bg-[#f8fafc] text-[#4b5563] hover:border-[#2563eb] hover:text-[#2563eb] dark:border-[#334155] dark:bg-[#1e293b] dark:text-[#cbd5e1] dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-4 min-[768px]:p-8 dark:border-[#334155] dark:bg-[#1e293b]">
        {activeTab === 'timer' && (
          <div
            id="panel-timer"
            role="tabpanel"
            aria-labelledby="tab-timer"
            className="mx-auto flex max-w-[480px] flex-col items-center text-center"
          >
            <div className="mb-6 flex w-full flex-col items-center gap-2 border-b border-[#e2e8f0] pb-6 dark:border-[#334155]">
              <p className="text-base font-medium tabular-nums text-[#4b5563] dark:text-[#cbd5e1]">
                오늘 집중한 시간: {todayFocusMinutes}분
              </p>
              {activeTaskTitle && (
                <p className="text-base font-semibold text-[#111827] dark:text-[#f8fafc]">
                  지금 집중할 일: {activeTaskTitle}
                </p>
              )}
            </div>

            <div
              role="group"
              aria-label="집중 시간 선택"
              className="grid w-full grid-cols-2 gap-3 min-[601px]:w-auto"
            >
              {TIMER_PRESETS.map((minutes) => {
                const isSelected = selectedMinutes === minutes;
                return (
                  <button
                    key={minutes}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectPreset(minutes)}
                    className={`min-h-[44px] whitespace-nowrap rounded-md px-6 py-2 text-base font-medium tabular-nums transition-colors duration-150 ${
                      isSelected
                        ? 'border border-[#2563eb] bg-[#ffffff] font-semibold text-[#2563eb] dark:border-[#60a5fa] dark:bg-[#0f172a] dark:text-[#60a5fa]'
                        : 'border border-[#e2e8f0] bg-[#ffffff] text-[#4b5563] hover:border-[#2563eb] hover:text-[#2563eb] dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#cbd5e1] dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa]'
                    }`}
                  >
                    {minutes}:00
                  </button>
                );
              })}
            </div>

            {(() => {
              const radius = 98;
              const circumference = 2 * Math.PI * radius;
              const totalSeconds = selectedMinutes * 60;
              const remainingRatio =
                totalSeconds > 0
                  ? Math.max(0, Math.min(1, secondsLeft / totalSeconds))
                  : 0;
              const dashOffset = circumference * (1 - remainingRatio);

              return (
                <div className="relative my-8 flex h-[224px] w-[224px] items-center justify-center min-[768px]:h-[248px] min-[768px]:w-[248px]">
                  <svg
                    viewBox="0 0 220 220"
                    className="h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="110"
                      cy="110"
                      r={radius}
                      fill="none"
                      strokeWidth="8"
                      className="stroke-[#e2e8f0] dark:stroke-[#334155]"
                    />
                    <circle
                      cx="110"
                      cy="110"
                      r={radius}
                      fill="none"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      className="stroke-[#2563eb] transition-[stroke-dashoffset] duration-300 ease-linear motion-reduce:transition-none dark:stroke-[#60a5fa]"
                    />
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
                    <div
                      aria-live="off"
                      className="text-4xl font-bold tracking-tight tabular-nums text-[#111827] min-[768px]:text-5xl dark:text-[#f8fafc]"
                    >
                      {formatTime(secondsLeft)}
                    </div>
                    <span className="mt-2 text-sm font-medium tabular-nums text-[#4b5563] dark:text-[#cbd5e1]">
                      {selectedMinutes}분 집중
                    </span>
                  </div>
                </div>
              );
            })()}

            <div className="mb-6 flex flex-col items-center gap-2">
              <p className="text-base text-[#4b5563] dark:text-[#cbd5e1]" role="status">
                {timerStatusText}
              </p>
              <p className="text-base font-medium tabular-nums text-[#4b5563] dark:text-[#cbd5e1]">
                이탈 {distractionCount}회
              </p>
            </div>

            <div className="grid w-full grid-cols-3 gap-3">
              <button
                type="button"
                onClick={handleStartTimer}
                disabled={isRunning}
                className="min-h-[44px] whitespace-nowrap rounded-md bg-[#2563eb] px-2 py-2 text-sm font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:border disabled:border-[#e2e8f0] disabled:bg-[#ffffff] disabled:text-[#4b5563] min-[601px]:px-4 min-[601px]:text-base dark:bg-[#60a5fa] dark:text-[#0f172a] dark:hover:bg-[#93c5fd] dark:disabled:border-[#334155] dark:disabled:bg-[#0f172a] dark:disabled:text-[#cbd5e1]"
              >
                시작
              </button>
              <button
                type="button"
                onClick={handlePauseTimer}
                disabled={!isRunning}
                className="min-h-[44px] whitespace-nowrap rounded-md border border-[#e2e8f0] bg-[#ffffff] px-2 py-2 text-sm font-medium text-[#111827] transition-colors duration-150 hover:border-[#2563eb] hover:text-[#2563eb] disabled:cursor-not-allowed disabled:text-[#4b5563] min-[601px]:px-4 min-[601px]:text-base dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#f8fafc] dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa] dark:disabled:text-[#cbd5e1]"
              >
                일시정지
              </button>
              <button
                type="button"
                onClick={handleResetTimer}
                className="min-h-[44px] whitespace-nowrap rounded-md border border-[#e2e8f0] bg-[#ffffff] px-2 py-2 text-sm font-medium text-[#4b5563] transition-colors duration-150 hover:border-[#2563eb] hover:text-[#2563eb] min-[601px]:px-4 min-[601px]:text-base dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#cbd5e1] dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa]"
              >
                초기화
              </button>
            </div>

            {sessionResult && (
              <div
                role="status"
                className="mt-6 w-full border-t border-[#e2e8f0] pt-6 text-left dark:border-[#334155]"
              >
                <p className="text-base font-bold tabular-nums text-[#111827] dark:text-[#f8fafc]">
                  집중 점수 {sessionResult.score}점 · 이탈{' '}
                  {sessionResult.distractions}회
                </p>
                <p className="mt-2 text-base leading-[1.6] text-[#4b5563] dark:text-[#cbd5e1]">
                  {sessionResult.completedMinutes}분 집중을 마쳤습니다.
                  {sessionResult.completedTaskTitle
                    ? ` "${sessionResult.completedTaskTitle}" 항목이 완료 처리되었습니다.`
                    : ''}
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'todo' && (
          <div
            id="panel-todo"
            role="tabpanel"
            aria-labelledby="tab-todo"
            className="mx-auto max-w-[680px]"
          >
            <form noValidate onSubmit={handleAddTodo}>
              <label
                htmlFor="todo-text-input"
                className="block text-base font-medium text-[#111827] dark:text-[#f8fafc]"
              >
                오늘의 공부 할 일
              </label>

              <div className="mt-2 flex flex-col gap-3 min-[601px]:flex-row min-[601px]:items-center">
                <input
                  ref={todoInputRef}
                  id="todo-text-input"
                  type="text"
                  value={todoInput}
                  onChange={(event) => {
                    setTodoInput(event.target.value);
                    if (todoError) {
                      setTodoError('');
                    }
                  }}
                  placeholder="예: 경제학원론 3장 요약 정리"
                  aria-invalid={todoError ? 'true' : 'false'}
                  aria-describedby={todoError ? 'todo-input-error' : undefined}
                  className="min-h-[44px] w-full min-w-0 flex-1 rounded-md border border-[#e2e8f0] bg-[#ffffff] px-4 py-2 text-base text-[#111827] placeholder:text-[#4b5563] focus:border-[#2563eb] focus:outline-none dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#f8fafc] dark:placeholder:text-[#cbd5e1] dark:focus:border-[#60a5fa]"
                />
                <button
                  type="submit"
                  className="min-h-[44px] w-full shrink-0 whitespace-nowrap rounded-md bg-[#2563eb] px-6 py-2 text-base font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#1d4ed8] min-[601px]:w-auto dark:bg-[#60a5fa] dark:text-[#0f172a] dark:hover:bg-[#93c5fd]"
                >
                  추가
                </button>
              </div>

              {todoError && (
                <p
                  id="todo-input-error"
                  role="alert"
                  className="mt-4 text-base font-medium text-[#111827] dark:text-[#f8fafc]"
                >
                  안내: {todoError}
                </p>
              )}
            </form>

            <div className="mt-6 flex items-center gap-2 text-sm tabular-nums text-[#4b5563] dark:text-[#cbd5e1]">
              <span>전체 {todos.length}</span>
              <span aria-hidden="true">·</span>
              <span>완료 {completedTodosCount}</span>
            </div>

            {todos.length === 0 ? (
              <p className="mt-4 border-t border-[#e2e8f0] py-8 text-center text-base text-[#4b5563] dark:border-[#334155] dark:text-[#cbd5e1]">
                등록된 할 일이 없습니다. 위 입력 칸에 할 일을 추가해 보세요.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#e2e8f0] border-y border-[#e2e8f0] dark:divide-[#334155] dark:border-[#334155]">
                {todos.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-3 py-4 min-[601px]:flex-row min-[601px]:items-center min-[601px]:justify-between min-[601px]:gap-4"
                  >
                    <label className="flex min-h-[44px] min-w-0 flex-1 cursor-pointer items-center gap-3 py-1">
                      <input
                        type="checkbox"
                        checked={item.done}
                        onChange={() => handleToggleTodo(item.id)}
                        className="h-5 w-5 shrink-0 cursor-pointer accent-[#2563eb] dark:accent-[#60a5fa]"
                      />
                      <span
                        className={`min-w-0 break-words text-base leading-[1.6] ${
                          item.done
                            ? 'text-[#4b5563] line-through dark:text-[#cbd5e1]'
                            : 'text-[#111827] dark:text-[#f8fafc]'
                        }`}
                      >
                        {item.text}
                      </span>
                    </label>

                    <div className="grid grid-cols-2 gap-3 min-[601px]:flex min-[601px]:shrink-0">
                      <button
                        type="button"
                        onClick={() => handleStartFocusForTodo(item)}
                        aria-label={`${item.text} 집중 시작`}
                        className="min-h-[44px] whitespace-nowrap rounded-md border border-[#2563eb] bg-[#ffffff] px-4 text-sm font-medium text-[#2563eb] transition-colors duration-150 hover:bg-[#2563eb] hover:text-[#ffffff] dark:border-[#60a5fa] dark:bg-[#0f172a] dark:text-[#60a5fa] dark:hover:bg-[#60a5fa] dark:hover:text-[#0f172a]"
                      >
                        집중 시작
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTodo(item.id)}
                        aria-label={`${item.text} 삭제`}
                        className="min-h-[44px] whitespace-nowrap rounded-md border border-[#e2e8f0] bg-[#ffffff] px-4 text-sm font-medium text-[#4b5563] transition-colors duration-150 hover:border-[#2563eb] hover:text-[#2563eb] dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#cbd5e1] dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa]"
                      >
                        삭제
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {activeTab === 'quiz' && (
          <div
            id="panel-quiz"
            role="tabpanel"
            aria-labelledby="tab-quiz"
            className="mx-auto max-w-[680px]"
          >
            <form
              noValidate
              onSubmit={handleCreateQuiz}
              className="border-b border-[#e2e8f0] pb-6 dark:border-[#334155]"
            >
              <label
                htmlFor="notes-quiz-input"
                className="block text-base font-medium text-[#111827] dark:text-[#f8fafc]"
              >
                필기 입력 (한 줄에 &quot;용어: 설명&quot; 형식)
              </label>

              <textarea
                ref={notesTextareaRef}
                id="notes-quiz-input"
                rows={4}
                value={notesInput}
                onChange={(event) => {
                  setNotesInput(event.target.value);
                  if (notesError) {
                    setNotesError('');
                  }
                }}
                placeholder={NOTES_PLACEHOLDER}
                aria-invalid={notesError ? 'true' : 'false'}
                aria-describedby={
                  notesError ? 'notes-quiz-error' : 'notes-quiz-hint'
                }
                className="mt-2 min-h-[120px] w-full rounded-md border border-[#e2e8f0] bg-[#ffffff] px-4 py-3 text-base leading-[1.6] text-[#111827] placeholder:text-[#4b5563] focus:border-[#2563eb] focus:outline-none dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#f8fafc] dark:placeholder:text-[#cbd5e1] dark:focus:border-[#60a5fa]"
              />

              <div className="mt-4 flex flex-col gap-3 min-[601px]:flex-row min-[601px]:items-center min-[601px]:justify-between">
                <p
                  id="notes-quiz-hint"
                  className="text-sm text-[#4b5563] dark:text-[#cbd5e1]"
                >
                  {quizSourceNote}
                </p>
                <button
                  type="submit"
                  className="min-h-[44px] w-full shrink-0 whitespace-nowrap rounded-md bg-[#2563eb] px-6 py-2 text-base font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#1d4ed8] min-[601px]:w-auto dark:bg-[#60a5fa] dark:text-[#0f172a] dark:hover:bg-[#93c5fd]"
                >
                  퀴즈 만들기
                </button>
              </div>

              {notesError && (
                <p
                  id="notes-quiz-error"
                  role="alert"
                  className="mt-4 text-base font-medium text-[#111827] dark:text-[#f8fafc]"
                >
                  안내: {notesError}
                </p>
              )}
            </form>

            <div className="pt-6">
              {isQuizFinished ? (
                <div>
                  <p className="text-sm text-[#4b5563] dark:text-[#cbd5e1]">
                    {isWrongOnlyMode ? '틀린 문제 복습 완료' : '퀴즈 완료'}
                  </p>
                  <p className="mt-2 text-3xl font-bold tracking-tight tabular-nums text-[#111827] dark:text-[#f8fafc]">
                    총점 {totalScore} / {activeQuizQuestions.length}
                  </p>

                  <ul className="mt-6 divide-y divide-[#e2e8f0] border-y border-[#e2e8f0] dark:divide-[#334155] dark:border-[#334155]">
                    {activeQuizQuestions.map((question, idx) => (
                      <li
                        key={question.id}
                        className="flex items-center justify-between gap-4 py-4 text-base"
                      >
                        <span className="tabular-nums text-[#4b5563] dark:text-[#cbd5e1]">
                          문제 {idx + 1} (정답: {question.answer})
                        </span>
                        <span
                          className={
                            results[idx]
                              ? 'font-semibold text-[#111827] dark:text-[#f8fafc]'
                              : 'text-[#4b5563] dark:text-[#cbd5e1]'
                          }
                        >
                          {results[idx] ? '정답' : '오답'}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {wrongCount === 0 && (
                    <p className="mt-4 text-base text-[#4b5563] dark:text-[#cbd5e1]">
                      모든 문제를 맞혀 틀린 문제가 없습니다.
                    </p>
                  )}

                  <div className="mt-6 flex flex-col gap-3 min-[601px]:flex-row">
                    <button
                      type="button"
                      onClick={handleRestartFullQuiz}
                      className="min-h-[44px] w-full whitespace-nowrap rounded-md bg-[#2563eb] px-6 py-2 text-base font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#1d4ed8] min-[601px]:w-auto dark:bg-[#60a5fa] dark:text-[#0f172a] dark:hover:bg-[#93c5fd]"
                    >
                      다시 풀기
                    </button>
                    <button
                      type="button"
                      onClick={handleRetryWrongOnly}
                      disabled={wrongCount === 0}
                      className="min-h-[44px] w-full whitespace-nowrap rounded-md border border-[#2563eb] bg-[#ffffff] px-6 py-2 text-base font-medium text-[#2563eb] transition-colors duration-150 hover:bg-[#2563eb] hover:text-[#ffffff] disabled:cursor-not-allowed disabled:border-[#e2e8f0] disabled:bg-[#ffffff] disabled:text-[#4b5563] min-[601px]:w-auto dark:border-[#60a5fa] dark:bg-[#0f172a] dark:text-[#60a5fa] dark:hover:bg-[#60a5fa] dark:hover:text-[#0f172a] dark:disabled:border-[#334155] dark:disabled:bg-[#0f172a] dark:disabled:text-[#cbd5e1]"
                    >
                      틀린 문제만 다시 풀기
                    </button>
                  </div>
                </div>
              ) : (
                currentQuestion && (
                  <div>
                    <div className="flex items-center justify-between gap-4 text-sm tabular-nums text-[#4b5563] dark:text-[#cbd5e1]">
                      <span>
                        문제 {questionIndex + 1} / {activeQuizQuestions.length}
                      </span>
                      <span>
                        {isWrongOnlyMode ? '틀린 문제 복습' : '필기 O/X 퀴즈'}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[20px] font-bold leading-[1.5] text-[#111827] dark:text-[#f8fafc]">
                      {currentQuestion.statement}
                    </h3>

                    <div className="mt-6 grid grid-cols-1 gap-3 min-[601px]:grid-cols-2">
                      {(['O', 'X'] as const).map((choice) => {
                        const isPicked = selectedAnswer === choice;
                        const isLocked = selectedAnswer !== null;
                        return (
                          <button
                            key={choice}
                            type="button"
                            disabled={isLocked}
                            onClick={() => handleChooseAnswer(choice)}
                            className={`min-h-[48px] whitespace-nowrap rounded-md text-lg font-bold transition-colors duration-150 ${
                              isPicked
                                ? 'bg-[#2563eb] text-[#ffffff] dark:bg-[#60a5fa] dark:text-[#0f172a]'
                                : 'border border-[#e2e8f0] bg-[#ffffff] text-[#111827] hover:border-[#2563eb] hover:text-[#2563eb] disabled:cursor-not-allowed disabled:bg-[#ffffff] disabled:text-[#4b5563] dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#f8fafc] dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa] dark:disabled:bg-[#0f172a] dark:disabled:text-[#cbd5e1]'
                            }`}
                          >
                            {choice}
                          </button>
                        );
                      })}
                    </div>

                    {selectedAnswer !== null && (
                      <div
                        role="status"
                        className="mt-6 border-t border-[#e2e8f0] pt-6 dark:border-[#334155]"
                      >
                        <p className="text-base font-bold text-[#111827] dark:text-[#f8fafc]">
                          {selectedAnswer === currentQuestion.answer
                            ? '정답입니다.'
                            : `오답입니다. (정답: ${currentQuestion.answer})`}
                        </p>
                        <p className="mt-2 text-base leading-[1.6] text-[#4b5563] dark:text-[#cbd5e1]">
                          {currentQuestion.explanation}
                        </p>

                        <div className="mt-6">
                          <button
                            type="button"
                            onClick={handleNextQuestion}
                            className="min-h-[44px] w-full whitespace-nowrap rounded-md bg-[#2563eb] px-6 py-2 text-base font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#1d4ed8] min-[601px]:w-auto dark:bg-[#60a5fa] dark:text-[#0f172a] dark:hover:bg-[#93c5fd]"
                          >
                            {questionIndex + 1 < activeQuizQuestions.length
                              ? '다음 문제'
                              : '결과 보기'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
