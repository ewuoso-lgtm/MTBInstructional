import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { chartQuestions, chartTopics } from '@/data/chartShowdown'

const primary = 'min-h-11 rounded-xl bg-[#302a72] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#242138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700'
const secondary = 'min-h-11 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-[#302a72] ring-1 ring-indigo-100 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700'
const limit = 20_000
const tiles = ['bg-[#a91e3e]', 'bg-[#2059a4]', 'bg-[#795200]', 'bg-[#167052]']
const shapes = ['▲', '◆', '●', '■']
const sounds = {
  start: '/audio/game-start.mp3',
  correct: '/audio/correct-answer.mp3',
  wrong: '/audio/wrong-answer.mp3',
  complete: '/audio/game-complete.mp3',
}

function playSound(cue: keyof typeof sounds) {
  const audio = new Audio(sounds[cue])
  audio.volume = 0.7
  void audio.play().catch(() => {})
}

function shuffle<T>(values: readonly T[]): T[] {
  const copy = [...values]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function ChartLessonCard({ onOpen }: { onOpen: () => void }) {
  return <section className="overflow-hidden rounded-[26px] bg-[#302a72] p-5 text-white shadow-[0_16px_35px_rgba(48,42,114,.16)]">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm font-extrabold text-[#d5ceff]">New · Visual design lesson</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight">Chart Showdown</h2>
      </div>
      <svg aria-hidden="true" viewBox="0 0 64 58" className="h-14 w-16 shrink-0 rounded-2xl bg-white/10">
        <path d="M12 9v38h42" fill="none" stroke="#d5ceff" strokeWidth="2" strokeLinecap="round" />
        <path d="M17 44V33h8v11m5 0V24h8v20m5 0V14h8v30" fill="#8ce5dc" />
        <path d="m18 27 14-10 8 1 11-11" fill="none" stroke="#ffcf76" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
    <p className="mt-2 text-sm leading-6 text-[#e8e3ff]">Learn to choose a chart that tells the right story, then practice with {chartQuestions.length} questions across {chartTopics.length} topics.</p>
    <button type="button" onClick={onOpen} className="mt-4 min-h-11 rounded-xl bg-[#8ce5dc] px-4 text-sm font-extrabold text-[#153f5c] hover:bg-[#abf0e9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Open Chart Showdown <span aria-hidden="true">→</span></button>
  </section>
}

type Run = {
  questions: { question: typeof chartQuestions[number]; options: { text: string; correct: boolean }[] }[]
  timed: boolean
}

export default function ChartShowdown({ exit, isGuest, signUp }: { exit: () => void; isGuest: boolean; signUp: () => void }) {
  const [topic, setTopic] = useState<number | 'all'>('all')
  const [timed, setTimed] = useState(true)
  const [run, setRun] = useState<Run | null>(null)
  const [attempt, setAttempt] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const questions = chartQuestions.filter(([index]) => topic === 'all' || topic === index)

  useEffect(() => {
    if (!run) heading.current?.focus()
  }, [run])

  function start() {
    if (isGuest) return
    playSound('start')
    setRun({ timed, questions: shuffle(questions).map(question => ({
      question,
      options: shuffle(question[2].map((text, index) => ({ text, correct: index === 0 }))),
    })) })
    setAttempt(value => value + 1)
  }

  if (run && !isGuest) return <ChartRound key={attempt} run={run} retry={start} back={() => setRun(null)} />

  return <div className="min-h-dvh space-y-5 px-5 pb-10 pt-5">
    <button type="button" className={secondary} onClick={exit}>‹ Back to Learn</button>
    <header className="rounded-[26px] bg-[#302a72] p-5 text-white">
      <p className="text-sm font-extrabold text-[#d5ceff]">Visual design · Data visualization</p>
      <h1 ref={heading} tabIndex={-1} className="mt-2 text-3xl font-extrabold tracking-tight">Chart Showdown</h1>
      <p className="mt-3 text-sm leading-6 text-[#e8e3ff]">A chart makes an argument about what matters. Learn to match the visual form to the data and the question your audience needs answered.</p>
    </header>
    <section aria-labelledby="chart-objectives" className="rounded-[24px] bg-white p-5 ring-1 ring-indigo-100">
      <h2 id="chart-objectives" className="text-lg font-extrabold text-[#242138]">By the end of this lesson</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700 marker:font-extrabold marker:text-indigo-700">
        {chartTopics.map(item => <li key={item.title}>{item.objective}</li>)}
      </ol>
    </section>
    <section aria-labelledby="chart-guide">
      <h2 id="chart-guide" className="mb-3 text-lg font-extrabold text-[#242138]">Which chart should I use?</h2>
      <div className="space-y-2">
        {chartTopics.map(item => <details key={item.title} className="rounded-2xl bg-white ring-1 ring-indigo-100">
          <summary className="min-h-11 cursor-pointer rounded-2xl px-4 py-3 text-sm font-extrabold text-[#302a72] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700">{item.title}</summary>
          <div className="space-y-2 px-4 pb-4 text-sm leading-6 text-slate-700">
            <p>{item.guide}</p>
            <p><strong className="text-[#302a72]">Example:</strong> {item.example}</p>
          </div>
        </details>)}
      </div>
    </section>
    <section aria-labelledby="chart-play" className="rounded-[24px] bg-[#eeecff] p-5">
      <h2 id="chart-play" className="text-lg font-extrabold text-[#242138]">Practice what you learned</h2>
      {isGuest ? <>
        <p className="mt-2 text-sm leading-6 text-slate-700">You can read the full lesson as a guest. Create an account to play the {chartQuestions.length}-question challenge.</p>
        <button type="button" className={`${primary} mt-4 w-full`} onClick={signUp}>Sign up to play</button>
      </> : <>
        <p className="mt-2 text-sm leading-6 text-slate-700">Play all topics or focus on one. Questions and answers are shuffled, and each answer comes with an explanation.</p>
        <label htmlFor="chart-topic" className="mt-4 block text-sm font-extrabold text-[#242138]">Topic</label>
        <select id="chart-topic" value={topic} onChange={event => setTopic(event.target.value === 'all' ? 'all' : Number(event.target.value))} className="mt-1 min-h-11 w-full rounded-xl bg-white px-3 py-2 text-sm text-[#242138] focus-visible:outline-2 focus-visible:outline-indigo-700">
          <option value="all">All topics ({chartQuestions.length})</option>
          {chartTopics.map((item, index) => <option key={item.title} value={index}>{item.title} ({chartQuestions.filter(question => question[0] === index).length})</option>)}
        </select>
        <label className="mt-2 flex min-h-11 items-center gap-3 text-sm font-extrabold text-[#242138]">
          <input type="checkbox" checked={timed} onChange={event => setTimed(event.target.checked)} className="size-5 accent-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700" />
          Timed mode (20 seconds per question)
        </label>
        <p className="mt-1 text-sm leading-6 text-slate-700">{timed ? 'Faster correct answers earn more points. Build a streak for a bonus.' : 'Take as long as you need. Correct answers and streaks still earn points.'}</p>
        <button type="button" className={`${primary} mt-4 w-full`} onClick={start}>Start challenge · {questions.length} questions</button>
      </>}
    </section>
  </div>
}

type Answer = { selected: number; correct: boolean; points: number }

function ChartRound({ run, retry, back }: { run: Run; retry: () => void; back: () => void }) {
  const [answers, setAnswers] = useState<Answer[]>([])
  const [index, setIndex] = useState(0)
  const score = answers.reduce((sum, answer) => sum + answer.points, 0)
  const streaks = answers.reduce((acc, answer) => {
    const current = answer.correct ? acc.current + 1 : 0
    return { current, best: Math.max(acc.best, current) }
  }, { current: 0, best: 0 })
  const resultsHeading = useRef<HTMLHeadingElement>(null)
  const finished = index === run.questions.length
  useEffect(() => {
    if (finished) resultsHeading.current?.focus()
  }, [finished])

  if (finished) {
    const correct = answers.filter(answer => answer.correct).length
    const pct = Math.round(correct / answers.length * 100)
    const rank = pct >= 80 ? 'Chart Master' : pct >= 60 ? 'Data Detective' : 'Rising Analyst'
    return <div className="min-h-dvh space-y-5 px-5 pb-10 pt-5">
      <section className="rounded-[26px] bg-[#302a72] p-5 text-white">
        <p className="text-sm font-extrabold text-[#d5ceff]">Chart Showdown · Results</p>
        <h1 ref={resultsHeading} tabIndex={-1} className="mt-2 text-3xl font-extrabold">{rank}</h1>
        <p className="mt-3 text-xl font-extrabold">{score.toLocaleString()} points</p>
        <p className="mt-1 text-sm text-[#e8e3ff]">{correct} of {answers.length} correct ({pct}%) · Best streak: {streaks.best}</p>
      </section>
      <section className="rounded-[24px] bg-white p-5 ring-1 ring-indigo-100">
        <h2 className="text-lg font-extrabold text-[#242138]">Results by topic</h2>
        <dl className="mt-2 divide-y divide-indigo-100 text-sm text-slate-700">
          {chartTopics.map((topic, topicIndex) => {
            const group = answers.filter((_, i) => run.questions[i].question[0] === topicIndex)
            return group.length > 0 && <div key={topic.title} className="flex justify-between gap-3 py-2"><dt>{topic.title}</dt><dd className="shrink-0 font-extrabold">{group.filter(item => item.correct).length} of {group.length}</dd></div>
          })}
        </dl>
      </section>
      <p className="text-sm text-slate-700">Scores are for this playthrough and aren’t saved.</p>
      <div className="flex flex-wrap gap-2"><button type="button" className={primary} onClick={retry}>Play again</button><button type="button" className={secondary} onClick={back}>Back to lesson</button></div>
    </div>
  }

  const current = run.questions[index]
  return <ChartQuestion key={index} current={current} index={index} total={run.questions.length} timed={run.timed} score={score} streak={streaks.current} answer={answers[index]} onAnswer={answer => setAnswers(previous => previous.length === index ? [...previous, answer] : previous)} back={back} next={() => {
    if (index === run.questions.length - 1) playSound('complete')
    setIndex(index + 1)
  }} />
}

function ChartQuestion({ current, index, total, timed, score, streak, answer, onAnswer, back, next }: {
  current: Run['questions'][number]; index: number; total: number; timed: boolean; score: number; streak: number
  answer?: Answer; onAnswer: (answer: Answer) => void; back: () => void; next: () => void
}) {
  const [remaining, setRemaining] = useState(limit)
  const started = useRef(0)
  const locked = useRef(false)
  const prompt = useRef<HTMLHeadingElement>(null)
  const nextButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    started.current = performance.now()
    prompt.current?.focus()
  }, [])

  useEffect(() => {
    if (answer) nextButton.current?.focus()
  }, [answer])

  function choose(selected: number) {
    if (locked.current) return
    locked.current = true
    const elapsed = performance.now() - started.current
    const accepted = timed && elapsed >= limit ? -1 : selected
    const correct = current.options[accepted]?.correct ?? false
    const points = correct ? (timed ? Math.round(1000 * (1 - elapsed / limit / 2)) : 1000) + Math.min(streak, 5) * 100 : 0
    if (accepted === -1) setRemaining(0)
    playSound(correct ? 'correct' : 'wrong')
    onAnswer({ selected: accepted, correct, points })
  }

  const expire = useEffectEvent(() => choose(-1))
  useEffect(() => {
    if (!timed || answer) return
    const tick = () => {
      const left = Math.max(0, limit - (performance.now() - started.current))
      setRemaining(left)
      if (!left) expire()
    }
    const timer = window.setInterval(tick, 100)
    return () => window.clearInterval(timer)
  }, [timed, answer])

  return <section aria-label="Chart Showdown challenge" className="min-h-dvh space-y-4 bg-[#f3f1fb] px-4 pb-8 pt-4" onKeyDown={event => {
    if (!answer && !event.altKey && !event.ctrlKey && !event.metaKey && ['1', '2', '3', '4'].includes(event.key)) {
      event.preventDefault()
      choose(Number(event.key) - 1)
    }
  }}>
    <header className="rounded-[22px] bg-[#302a72] p-4 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" className="min-h-11 rounded-xl bg-white/10 px-3 text-sm font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" onClick={back}>‹ Lesson</button>
        <p className="text-sm font-extrabold">Question {index + 1} of {total}</p>
      </div>
      <div className="mt-3 flex flex-wrap justify-between gap-x-3 gap-y-1 text-sm font-bold text-[#e8e3ff]"><span>{score.toLocaleString()} pts</span><span>Streak: {streak}</span>{timed && <span>{Math.ceil(remaining / 1000)}s left</span>}</div>
      {timed && <progress aria-hidden="true" value={remaining} max={limit} className="mt-3 block h-2 w-full overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-white/20 [&::-webkit-progress-value]:bg-[#8ce5dc] [&::-moz-progress-bar]:bg-[#8ce5dc]" />}
    </header>
    <div className="rounded-[22px] bg-white p-5 ring-1 ring-indigo-100">
      <p className="text-sm font-extrabold text-indigo-800">{chartTopics[current.question[0]].title}</p>
      <h1 ref={prompt} tabIndex={-1} className="mt-2 text-xl font-extrabold leading-snug text-[#242138]">{current.question[1]}</h1>
    </div>
    <div className="grid grid-cols-1 gap-2 min-[390px]:grid-cols-2">
      {current.options.map((option, i) => <button key={option.text} type="button" disabled={Boolean(answer)} onClick={() => choose(i)} aria-keyshortcuts={`${i + 1}`} className={`min-h-14 rounded-2xl p-3 text-left text-sm font-extrabold leading-snug text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-950 ${tiles[i]} ${answer && option.correct ? 'ring-2 ring-indigo-950 ring-offset-2' : ''}`}>
        <span className="mb-1 block" aria-hidden="true">{shapes[i]} {i + 1}</span>{option.text}
        {answer && (option.correct || answer.selected === i) && <span className="mt-1 block text-sm">{option.correct ? '✓ Correct answer' : 'Your answer'}</span>}
      </button>)}
    </div>
    {!answer && <p className="text-sm text-slate-700">Keyboard: press 1–4 while the challenge has focus.</p>}
    <div aria-live="polite">
      {answer && <div className="rounded-[22px] bg-white p-4 text-slate-700 ring-1 ring-indigo-100">
        <h2 className={`font-extrabold ${answer.correct ? 'text-emerald-800' : 'text-[#a91e3e]'}`}>{answer.correct ? `Correct! +${answer.points.toLocaleString()} points` : answer.selected === -1 ? 'Time’s up!' : 'Not quite.'}</h2>
        <p className="mt-1 text-sm leading-6">{current.question[3]}</p>
        <button type="button" ref={nextButton} className={`${primary} mt-3 w-full`} onClick={next}>{index + 1 === total ? 'See results' : 'Next question'}</button>
      </div>}
    </div>
  </section>
}
