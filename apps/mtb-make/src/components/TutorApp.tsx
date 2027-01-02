'use client'

import { FormEvent, useEffect, useState, useTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { logoutAction } from '@/app/(frontend)/auth-actions'
import { genreQuizRounds } from '@/data/genreQuizData'
import { quizRounds, type QuizRound } from '@/data/quizData'
import { chartQuestions, chartTopics } from '@/data/chartShowdown'
import ChartShowdown, { ChartLessonCard } from './ChartShowdown'
import type { AppRole } from '@/collections/Users'
import AccountRoleBadge, { type AccountView } from './AccountRoleBadge'
import CombiningModesLesson, { CombiningModesProgress } from './CombiningModesLesson'
import { combiningModesSteps, combiningModesTitle } from '@/data/combiningModes'

const correctAnswerSound = '/audio/correct-answer.mp3'
const gameCompleteSound = '/audio/game-complete.mp3'
const gameStartSound = '/audio/game-start.mp3'
const wrongAnswerSound = '/audio/wrong-answer.mp3'

type QuizPack = 'foundations' | 'genres'

type IconName =
  | 'arrow'
  | 'book'
  | 'bolt'
  | 'brain'
  | 'calendar'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'home'
  | 'info'
  | 'logout'
  | 'mic'
  | 'profile'
  | 'send'
  | 'sparkles'
  | 'target'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9" /><path d="M9 20v-6h6v6" /></>,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></>,
    logout: <><path d="M10 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h5" /><path d="m15 8 4 4-4 4m4-4H9" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5Z" /><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5Z" /></>,
    brain: <><path d="M9.5 4.5A3 3 0 0 0 4.3 7a3.5 3.5 0 0 0 .2 6.5A3.5 3.5 0 0 0 9 19.7" /><path d="M14.5 4.5A3 3 0 0 1 19.7 7a3.5 3.5 0 0 1-.2 6.5 3.5 3.5 0 0 1-4.5 6.2" /><path d="M12 4v16M8 8.5c1.5.2 2.5 1 4 2.5m4-2.5c-1.5.2-2.5 1-4 2.5M8 15c1-.2 2.7.2 4 1.5m4-1.5c-1-.2-2.7.2-4 1.5" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    sparkles: <><path d="m12 3 1.2 3.3L16.5 7.5l-3.3 1.2L12 12l-1.2-3.3-3.3-1.2 3.3-1.2Z" /><path d="m18.5 13 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7ZM6 14l1 2.5 2.5 1L7 18.5 6 21l-1-2.5-2.5-1 2.5-1Z" /></>,
    bolt: <path d="m13 2-8 12h7l-1 8 8-12h-7Z" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="m15 9 6-6m-1 0h1v1" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 3v4m8-4v4M3 10h18" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    arrow: <path d="m5 12 5 5L20 7" />,
    check: <path d="m5 12 4 4L19 6" />,
    mic: <><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0m-7 7v3" /></>,
    send: <><path d="m21 3-7 18-4-7-7-4Z" /><path d="m10 14 4-4" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const lessons = [
  { title: 'Five modes of communication', subject: 'Multimodality', time: '12 min', progress: 72, color: '#6759e8', icon: '✦' },
  { title: 'The design thinking process', subject: 'Design thinking', time: '8 min', progress: 35, color: '#12a88a', icon: '◇' },
  { title: 'Understanding your audience', subject: 'Rhetorical situation', time: '15 min', progress: 0, color: '#ef8e4b', icon: '●' },
]

type HomeAccountControls = { name: string; role: AccountView; openProfile: () => void; onLogout: () => void; isLoggingOut: boolean }

function Header({ name, role, openProfile, onLogout, isLoggingOut }: HomeAccountControls) {
  const [localNow, setLocalNow] = useState<Date | null>(null)

  useEffect(() => {
    let timer: number
    function updateClock() {
      window.clearTimeout(timer)
      const now = new Date()
      setLocalNow(now)
      timer = window.setTimeout(updateClock, 60_000 - (now.getTime() % 60_000))
    }
    function handleVisibility() {
      if (document.visibilityState === 'visible') updateClock()
    }

    updateClock()
    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener('focus', updateClock)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('focus', updateClock)
    }
  }, [])

  const hour = localNow?.getHours()
  const greeting = hour === undefined ? 'Welcome' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <header className="px-5 pt-5">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="min-w-0 space-y-1">
          <p className="text-sm font-extrabold leading-tight text-indigo-800">Multimodal Tutor Buddy</p>
          <AccountRoleBadge role={role} />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button type="button" onClick={openProfile} className="relative grid h-11 w-11 shrink-0 place-items-center rounded-[16px] bg-white shadow-sm ring-1 ring-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700" aria-label="Open profile">
            <span className="text-lg">👨🏽‍🎓</span>
            <span className="absolute right-0 top-0 h-3 w-3 rounded-full border-2 border-[#f7f8fc] bg-[#ff7b66]" />
          </button>
          {role !== 'guest' && <button type="button" onClick={onLogout} disabled={isLoggingOut} aria-busy={isLoggingOut} className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-[16px] bg-[#242138] px-3 text-sm font-extrabold text-white hover:bg-[#3c3657] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 disabled:cursor-wait">
            <Icon name="logout" size={17} />{isLoggingOut ? 'Logging out…' : 'Log out'}
          </button>}
        </div>
      </div>
      <h1 className="mt-3 wrap-break-word text-[27px] font-extrabold tracking-[-0.04em] text-slate-900">{greeting}, {name}</h1>
      <p className="mt-0.5 min-h-5 text-sm font-semibold text-slate-600">
        {localNow && <time dateTime={localNow.toISOString()}>
          {localNow.toLocaleDateString(undefined, { dateStyle: 'full' })}{' · '}
          <span className="inline-block">{localNow.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' })}</span>
        </time>}
      </p>
    </header>
  )
}

function InstructorResourcesLink() {
  return <a href="/instructor" className="flex min-h-11 items-center justify-between gap-3 rounded-xl bg-[#eeecff] px-4 py-3 text-sm font-extrabold text-[#302a72] hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"><span className="flex items-center gap-2"><Icon name="book" /> Instructor Resources</span><Icon name="chevron" /></a>
}

function StudentResourcesLink() {
  return (
    <Link href="/student-resources" className="flex min-h-11 items-center justify-between gap-3 rounded-xl bg-[#eeecff] px-4 py-3 text-sm font-extrabold text-[#302a72] hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700">
      <span className="flex items-center gap-2"><Icon name="book" /> Student Resources</span>
      <Icon name="chevron" />
    </Link>
  )
}

function HomeScreen({ name, role, openLearn, openTutor, openCharts, openProfile, onLogout, isLoggingOut, openLesson, lessonProgress }: HomeAccountControls & { openLearn: () => void; openTutor: () => void; openCharts: () => void; openLesson: () => void; lessonProgress: number | null }) {
  return (
    <div className="pb-28">
      <Header name={name} role={role} openProfile={openProfile} onLogout={onLogout} isLoggingOut={isLoggingOut} />
      <main className="mt-7 space-y-7 px-5">
        {role === 'instructor' && <section className="rounded-[26px] bg-white p-5 shadow-sm ring-1 ring-indigo-100">
          <p className="text-sm font-extrabold text-[#134e48]">Instructor workspace</p>
          <h2 className="mt-1 text-xl font-extrabold text-[#242138]">Plan your next class</h2>
          <p className="mb-4 mt-2 text-sm leading-6 text-slate-700">Find teaching guides, rubrics, classroom assessments, and answer keys that students can’t access.</p>
          <InstructorResourcesLink />
        </section>}
        <section className="overflow-hidden rounded-[28px] bg-[#242138] p-5 text-white shadow-[0_18px_40px_rgba(36,33,56,0.18)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#bcb5ff]">Up next</p>
              <h2 className="mt-2 text-[22px] font-bold tracking-[-0.03em]">{combiningModesTitle}</h2>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-[#d8d4ff]"><Icon name="sparkles" size={24} /></div>
          </div>
          <div className="mt-5">
            {role === 'guest' ? <p className="text-sm text-[#e8e3ff]">Sign in to play and save your progress.</p>
              : lessonProgress === null ? <p className="text-sm text-[#e8e3ff]">We couldn’t load your saved progress.</p>
              : <CombiningModesProgress completed={lessonProgress} />}
          </div>
          <button type="button" onClick={openLesson} className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-white py-3.5 text-sm font-extrabold text-[#242138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            {role === 'guest' ? 'Open lesson' : lessonProgress === null ? 'Retry loading progress' : lessonProgress === 0 ? 'Start lesson' : lessonProgress === combiningModesSteps.length ? 'Review lesson' : 'Continue lesson'} <Icon name="chevron" size={17} />
          </button>
        </section>

        <ChartLessonCard onOpen={openCharts} />

        {role !== 'guest' && <StudentResourcesLink />}

        <section className="overflow-hidden rounded-[26px] bg-[#153f5c] p-5 text-white shadow-[0_16px_35px_rgba(21,63,92,.16)]">
          <div className="flex items-start justify-between gap-4">
            <div><p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8ce5dc]">New in version 1.1</p><h2 className="mt-2 text-xl font-extrabold tracking-tight">Meet the Genre Challenge</h2></div>
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[15px] bg-white/10 text-[#8ce5dc]"><Icon name="target" size={22} /></div>
          </div>
          <p className="mt-3 text-xs font-semibold leading-5 text-white/65">Practice newsletters, photo essays, podcasts, video essays, digital posters, infographics, comic sketches, and zines—then take on the Genre Showdown.</p>
          <div className="mt-4 flex gap-2"><span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-extrabold">9 rounds</span><span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-extrabold">72 questions</span><span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-extrabold">Sound feedback</span></div>
          <button onClick={openLearn} className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#8ce5dc] py-3.5 text-sm font-extrabold text-[#153f5c] transition active:scale-[.98]">Explore the new games <Icon name="chevron" size={17} /></button>
        </section>

        <section>
          <div className="mb-4 flex items-end justify-between">
            <div><p className="eyebrow">Your momentum</p><h2 className="section-title">This week</h2></div>
            <button className="text-xs font-bold text-[#6759e8]">View insights</button>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <Stat icon="bolt" value="7" label="day streak" tint="bg-[#fff2e8] text-[#e67831]" />
            <Stat icon="clock" value="3.8h" label="focused" tint="bg-[#edebff] text-[#6759e8]" />
            <Stat icon="target" value="86%" label="accuracy" tint="bg-[#e6f7f3] text-[#09957a]" />
          </div>
        </section>

        <section>
          <div className="mb-4"><p className="eyebrow">Personalized for you</p><h2 className="section-title">Quick practice</h2></div>
          <button onClick={openTutor} className="group flex w-full items-center gap-4 rounded-[22px] bg-[#ebe8ff] p-4 text-left transition active:scale-[.98]">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-[18px] bg-[#6759e8] text-white shadow-[0_8px_20px_rgba(103,89,232,.28)]"><Icon name="brain" size={27} /></div>
            <div className="min-w-0 flex-1">
              <h3 className="font-extrabold text-[#292541]">Work with MTBuddy</h3>
              <p className="mt-1 truncate text-xs font-medium text-[#6d668e]">Rethink your work for a new mode</p>
            </div>
            <span className="text-[#6759e8] transition group-hover:translate-x-0.5"><Icon name="chevron" /></span>
          </button>
        </section>

        <section>
          <div className="mb-4 flex items-end justify-between">
            <div><p className="eyebrow">Keep going</p><h2 className="section-title">Recent lessons</h2></div>
            <button className="text-xs font-bold text-[#6759e8]">See all</button>
          </div>
          <div className="space-y-3">
            {lessons.slice(0, 2).map((lesson) => <Lesson key={lesson.title} {...lesson} />)}
          </div>
        </section>
      </main>
    </div>
  )
}

function Stat({ icon, value, label, tint }: { icon: IconName; value: string; label: string; tint: string }) {
  return <div className="rounded-[20px] bg-white p-3.5 shadow-sm ring-1 ring-slate-100"><div className={`grid h-8 w-8 place-items-center rounded-xl ${tint}`}><Icon name={icon} size={17} /></div><p className="mt-3 text-lg font-extrabold tracking-tight text-slate-900">{value}</p><p className="text-[10px] font-bold text-slate-400">{label}</p></div>
}

function Lesson({ title, subject, time, progress, color, icon }: typeof lessons[number]) {
  return (
    <button className="flex w-full items-center gap-4 rounded-[20px] bg-white p-3.5 text-left shadow-sm ring-1 ring-slate-100 transition active:scale-[.98]">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-xl font-bold text-white" style={{ background: color }}>{icon}</div>
      <div className="min-w-0 flex-1"><h3 className="truncate text-sm font-extrabold text-slate-800">{title}</h3><p className="mt-1 text-[11px] font-semibold text-slate-400">{subject} · {time}</p></div>
      <div className="relative grid h-10 w-10 place-items-center rounded-full" style={{ background: `conic-gradient(${color} ${progress}%, #eef0f5 0)` }}><div className="grid h-8 w-8 place-items-center rounded-full bg-white text-[9px] font-extrabold text-slate-500">{progress ? `${progress}%` : <Icon name="chevron" size={14} />}</div></div>
    </button>
  )
}

function LearnScreen({ startQuiz, openCharts, role }: { startQuiz: (pack: QuizPack) => void; openCharts: () => void; role: AccountView }) {
  const [filter, setFilter] = useState('All')
  return <div className="px-5 pb-28 pt-7">
    <div className="flex flex-wrap items-center gap-2"><p className="eyebrow">Your learning space</p><AccountRoleBadge role={role} /></div><h1 className="text-[30px] font-extrabold tracking-[-0.04em] text-slate-900">Explore lessons</h1>
    {role === 'instructor' && <div className="mt-4"><InstructorResourcesLink /></div>}
    {role !== 'guest' && <div className="mt-4"><StudentResourcesLink /></div>}
    <div className="mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-none">{['All', 'Modes', 'Design', 'Rhetoric', 'Writing'].map(x => <button key={x} onClick={() => setFilter(x)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${filter === x ? 'bg-[#242138] text-white' : 'bg-white text-slate-500 ring-1 ring-slate-100'}`}>{x}</button>)}</div>
    {(filter === 'All' || filter === 'Design') && <div className="mt-4"><ChartLessonCard onOpen={openCharts} /></div>}
    <section className="mt-5 rounded-[26px] bg-gradient-to-br from-[#6d5eea] to-[#8476ef] p-5 text-white"><div className="flex items-start justify-between"><div><p className="text-[11px] font-bold uppercase tracking-widest text-white/60">Foundation Games</p><h2 className="mt-2 text-xl font-extrabold">Test your core knowledge</h2><p className="mt-1 text-xs font-medium text-white/70">5 rounds · 40 questions</p></div><div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15"><Icon name="target" size={25} /></div></div><button onClick={() => startQuiz('foundations')} className="mt-5 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#5f52d1] transition active:scale-95">Choose a round</button></section>
    <section className="mt-3 overflow-hidden rounded-[26px] bg-[#153f5c] p-5 text-white shadow-[0_16px_35px_rgba(21,63,92,.16)]">
      <div className="flex items-start justify-between gap-4">
        <div><p className="text-[11px] font-bold uppercase tracking-widest text-[#8ce5dc]">Kahoot-style games</p><h2 className="mt-2 text-xl font-extrabold">Genre Challenge</h2><p className="mt-1 text-xs font-medium leading-relaxed text-white/65">Newsletter, photo essay, podcast, video essay, digital poster, infographic, comic sketch, zine & showdown</p></div>
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#8ce5dc]"><Icon name="sparkles" size={24} /></div>
      </div>
      <div className="mt-4 flex items-center justify-between"><p className="text-xs font-bold text-white/55">9 rounds · 72 questions</p><button onClick={() => startQuiz('genres')} className="rounded-xl bg-[#8ce5dc] px-4 py-2.5 text-xs font-extrabold text-[#153f5c] transition active:scale-95">Play genre games</button></div>
    </section>
    <section className="mt-4 rounded-[22px] bg-white p-4 shadow-sm ring-1 ring-slate-100">
      <div className="flex gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[14px] bg-[#e6f7f3] text-[#09957a]"><Icon name="check" size={20} /></div>
        <div><p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-[#09957a]">Foundation &amp; genre games</p><h2 className="mt-1 text-base font-extrabold text-[#242138]">Know the goals before you play</h2><p className="mt-1.5 text-[11px] font-semibold leading-5 text-slate-500">Every foundation game and all eight genre lessons begin with five readable objectives. Review what you’ll practice, then start when you’re ready.</p></div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2"><div className="rounded-2xl bg-[#f7f8fc] p-3"><p className="text-lg font-extrabold text-[#242138]">13</p><p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Guided rounds</p></div><div className="rounded-2xl bg-[#f7f8fc] p-3"><p className="text-lg font-extrabold text-[#242138]">65</p><p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Lesson objectives</p></div></div>
      <p className="mt-3 text-[10px] font-semibold leading-4 text-slate-400">Genre Showdown remains a direct final review across all eight genres.</p>
    </section>
    <div className="mt-7 flex items-center justify-between"><h2 className="section-title">Continue learning</h2><span className="text-xs font-bold text-slate-400">3 lessons</span></div>
    <div className="mt-4 space-y-3">{lessons.map(lesson => <Lesson key={lesson.title} {...lesson} />)}</div>
  </div>
}

function QuizScreen({ exit, rounds, title }: { exit: () => void; rounds: QuizRound[]; title: string }) {
  const [roundIndex, setRoundIndex] = useState<number | null>(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [showObjectives, setShowObjectives] = useState(false)
  const colors = ['#e84b4b', '#3779d7', '#e5a51a', '#17a779']
  const shapes = ['▲', '◆', '●', '■']
  const questionTotal = rounds.reduce((total, round) => total + round.questions.length, 0)

  function playGameStart() {
    const audio = new Audio(gameStartSound)
    audio.volume = 0.7
    void audio.play().catch(() => {
      // Browsers may block playback when system audio permissions are disabled.
    })
  }

  function startRound(index: number) {
    setQuestionIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
    setRoundIndex(index)
    const hasObjectives = Boolean(rounds[index].objectives?.length)
    setShowObjectives(hasObjectives)
    if (!hasObjectives) playGameStart()
  }

  if (roundIndex === null) {
    return <div className="min-h-dvh bg-[#f7f8fc] px-5 pb-8 pt-5">
      <div className="flex items-center justify-between">
        <button onClick={exit} className="grid h-10 w-10 place-items-center rounded-full bg-white text-xl text-slate-600 shadow-sm ring-1 ring-slate-100" aria-label="Exit quiz">×</button>
        <span className="rounded-full bg-[#eeecff] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#6759e8]">{questionTotal} questions</span>
      </div>
      <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#6759e8]">{title}</p>
      <h1 className="mt-2 text-[30px] font-extrabold leading-tight tracking-[-0.045em] text-[#242138]">Choose your<br />challenge</h1>
      <p className="mt-3 text-xs font-semibold leading-relaxed text-slate-400">{rounds.length} quick rounds. Eight questions each.<br />Pick a topic and test what you know.</p>
      <div className="mt-7 space-y-3">
        {rounds.map((round, index) => <button key={round.title} onClick={() => startRound(index)} className="group flex w-full items-center gap-4 rounded-[22px] bg-white p-3.5 text-left shadow-sm ring-1 ring-slate-100 transition active:scale-[.98]">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-[18px] text-xl font-bold text-white" style={{ background: round.color }}>{round.icon}</div>
          <div className="min-w-0 flex-1"><p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">Round {index + 1}</p><h2 className="mt-0.5 truncate text-sm font-extrabold text-slate-800">{round.title}</h2><p className="mt-1 truncate text-[10px] font-semibold text-slate-400">{round.subtitle}</p></div>
          <span className="text-slate-300 transition group-hover:translate-x-0.5"><Icon name="chevron" size={19} /></span>
        </button>)}
      </div>
    </div>
  }

  const round = rounds[roundIndex]

  if (showObjectives && round.objectives?.length) {
    return <div className="flex min-h-dvh flex-col bg-[#f7f8fc] px-5 pb-8 pt-5">
      <div className="flex items-center justify-between">
        <button onClick={() => { setShowObjectives(false); setRoundIndex(null) }} className="grid h-10 w-10 place-items-center rounded-full bg-white text-2xl text-slate-600 shadow-sm ring-1 ring-slate-100" aria-label="Back to rounds">‹</button>
        <span className="rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white" style={{ background: round.color }}>Before you play</span>
      </div>
      <div className="mt-7 flex items-center gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-[20px] text-2xl font-extrabold text-white shadow-[0_12px_28px_rgba(36,33,56,.14)]" style={{ background: round.color }}>{round.icon}</div>
        <div><p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">Lesson objectives</p><h1 className="mt-1 text-[26px] font-extrabold leading-tight tracking-[-0.04em] text-[#242138]">{round.title}</h1><p className="mt-1 text-xs font-semibold text-slate-400">{round.subtitle}</p></div>
      </div>
      <section className="mt-6 rounded-[26px] bg-white p-5 shadow-sm ring-1 ring-slate-100">
        <h2 className="text-sm font-extrabold text-slate-800">By the end of this lesson, you will be able to:</h2>
        <ol className="mt-4 space-y-3">
          {round.objectives.map((objective, index) => <li key={objective} className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#eeecff] text-[10px] font-extrabold text-[#6759e8]">{index + 1}</span><span className="pt-0.5 text-xs font-semibold leading-5 text-slate-600">{objective}</span></li>)}
        </ol>
      </section>
      <div className="mt-auto pt-6">
        <p className="mb-3 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">8 questions · sound feedback on</p>
        <button onClick={() => { setShowObjectives(false); playGameStart() }} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#242138] py-4 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(36,33,56,.18)] transition active:scale-[.98]">I’m ready — start round <Icon name="chevron" size={17} /></button>
      </div>
    </div>
  }

  const question = round.questions[questionIndex]

  function choose(answer: number) {
    if (selected !== null) return
    setSelected(answer)
    if (answer === question.correct) {
      setScore((current) => current + 1000)
      const audio = new Audio(correctAnswerSound)
      audio.volume = 0.7
      void audio.play().catch(() => {
        // Browsers may block playback when system audio permissions are disabled.
      })
    } else {
      const audio = new Audio(wrongAnswerSound)
      audio.volume = 0.7
      void audio.play().catch(() => {
        // Browsers may block playback when system audio permissions are disabled.
      })
    }
  }

  function next() {
    if (questionIndex === round.questions.length - 1) {
      setFinished(true)
      const audio = new Audio(gameCompleteSound)
      audio.volume = 0.7
      void audio.play().catch(() => {
        // Browsers may block playback when system audio permissions are disabled.
      })
      return
    }
    setQuestionIndex((current) => current + 1)
    setSelected(null)
  }

  if (finished) {
    const correct = score / 1000
    return <div className="flex min-h-dvh flex-col bg-[#302a72] px-6 pb-8 pt-6 text-white">
      <button onClick={exit} className="self-end rounded-full bg-white/10 px-4 py-2 text-xs font-bold">Done</button>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="grid h-24 w-24 place-items-center rounded-[30px] bg-[#ffcf3d] text-5xl shadow-[0_16px_40px_rgba(0,0,0,.2)]">🏆</div>
        <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.2em] text-[#b9b2ff]">Challenge complete</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-[-0.05em]">Brilliant work!</h1>
        <p className="mt-3 max-w-[260px] text-sm font-semibold leading-relaxed text-white/60">You’re building serious momentum. Keep showing up.</p>
        <div className="mt-9 grid w-full grid-cols-2 gap-3">
          <div className="rounded-[22px] bg-white/10 p-5"><p className="text-2xl font-extrabold">{correct}/{round.questions.length}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/50">Correct</p></div>
          <div className="rounded-[22px] bg-white/10 p-5"><p className="text-2xl font-extrabold">{score.toLocaleString()}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/50">Points</p></div>
        </div>
      </div>
      <div className="flex gap-3"><button onClick={() => { setQuestionIndex(0); setSelected(null); setScore(0); setFinished(false); const hasObjectives = Boolean(round.objectives?.length); setShowObjectives(hasObjectives); if (!hasObjectives) playGameStart() }} className="flex-1 rounded-2xl bg-white py-4 text-sm font-extrabold text-[#302a72]">Play again</button><button onClick={() => { setRoundIndex(null); setQuestionIndex(0); setSelected(null); setScore(0); setFinished(false); setShowObjectives(false) }} className="rounded-2xl bg-white/10 px-5 text-sm font-extrabold text-white">Rounds</button></div>
    </div>
  }

  return <div className="flex min-h-dvh flex-col bg-[#f3f1fb]">
    <header className="px-5 pb-5 pt-4 text-white" style={{ background: round.color }}>
      <div className="flex items-center justify-between">
        <button onClick={() => { setShowObjectives(false); setRoundIndex(null) }} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-lg" aria-label="Back to rounds">‹</button>
        <span className="rounded-full bg-black/15 px-3 py-1.5 text-[11px] font-extrabold">Question {questionIndex + 1} of {round.questions.length}</span>
        <span className="min-w-9 text-right text-xs font-extrabold">{score}</span>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-black/15"><div className="h-full rounded-full bg-white transition-all duration-500" style={{ width: `${((questionIndex + 1) / round.questions.length) * 100}%` }} /></div>
    </header>
    <main className="flex flex-1 flex-col px-4 pb-6 pt-6">
      <div className="flex min-h-[170px] flex-col items-center justify-center rounded-[24px] bg-white px-6 text-center shadow-sm">
        <div className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-[#eeeaff] text-xs font-extrabold text-[#5f52d1]">{question.time}</div>
        <h1 className="text-[22px] font-extrabold leading-tight tracking-[-0.035em] text-[#242138]">{question.question}</h1>
      </div>
      <div className="mt-4 grid flex-1 grid-cols-2 gap-3">
        {question.answers.map((answer, index) => {
          const isCorrect = index === question.correct
          const dimmed = selected !== null && !isCorrect && index !== selected
          return <button key={answer} onClick={() => choose(index)} className={`relative min-h-[108px] rounded-[20px] p-4 text-left text-white shadow-[0_5px_0_rgba(0,0,0,.12)] transition active:translate-y-1 active:shadow-none ${dimmed ? 'opacity-40' : ''}`} style={{ background: colors[index] }}>
            <span className="text-xl text-white/80">{shapes[index]}</span>
            <span className="mt-3 block text-sm font-extrabold leading-snug">{answer}</span>
            {selected !== null && isCorrect && <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white text-emerald-600"><Icon name="check" size={16} /></span>}
            {selected === index && !isCorrect && <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white text-red-500">×</span>}
          </button>
        })}
      </div>
      {selected !== null && <div className="mt-4 rounded-[20px] bg-white p-4 shadow-sm">
        <div className="flex items-start gap-3"><div className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${selected === question.correct ? 'bg-emerald-100' : 'bg-amber-100'}`}><span className="text-lg" aria-hidden="true">{selected === question.correct ? '😎' : '🫣'}</span></div><div className="flex-1"><p className="text-sm font-extrabold text-slate-800">{selected === question.correct ? 'Correct! +1,000' : 'Not quite — keep going!'}</p><p className="mt-1 text-[11px] font-semibold leading-relaxed text-slate-500">{question.explanation}</p></div></div>
        <button onClick={next} className="mt-4 w-full rounded-xl bg-[#242138] py-3 text-xs font-extrabold text-white">{questionIndex === round.questions.length - 1 ? 'See results' : 'Next question'}</button>
      </div>}
    </main>
  </div>
}

function TutorScreen({ name }: { name: string }) {
  const [messages, setMessages] = useState([{ from: 'mtbuddy', text: `Hi ${name}! I’m MTBuddy. Tell me what you’re reconceiving and which mode you want to use.` }])
  const [value, setValue] = useState('')
  function send(e: FormEvent) {
    e.preventDefault()
    if (!value.trim()) return
    const question = value.trim()
    setMessages(m => [...m, { from: 'you', text: question }, { from: 'mtbuddy', text: "Let’s focus on one design move. What is the core message you need to preserve, and what can your target mode express better than the original?" }])
    setValue('')
  }
  return <div className="flex min-h-[calc(100dvh-82px)] flex-col pb-24">
    <header className="flex items-center gap-3 border-b border-slate-100 bg-white/80 px-5 py-4 backdrop-blur-xl"><div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-[#6759e8] text-white"><Icon name="sparkles" size={23} /><span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-amber-400" /></div><div><h1 className="font-extrabold text-slate-900">MTBuddy</h1><p className="text-[11px] font-bold text-amber-600">Multimodal remediation tutor · Preview</p></div></header>
    <div className="flex-1 space-y-4 overflow-y-auto px-5 py-6">
      <div className="mx-auto mb-5 max-w-[280px] text-center"><p className="text-xs font-semibold leading-relaxed text-slate-400">MTBuddy helps you decide what meaning to keep, lose, and gain as you move between modes.</p></div>
      {messages.map((m, i) => <div key={i} className={`flex ${m.from === 'you' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[82%] rounded-[20px] px-4 py-3 text-[13px] font-medium leading-relaxed ${m.from === 'you' ? 'rounded-br-md bg-[#6759e8] text-white' : 'rounded-bl-md bg-white text-slate-700 shadow-sm ring-1 ring-slate-100'}`}>{m.text}</div></div>)}
      {messages.length === 1 && <div className="grid grid-cols-2 gap-2 pt-3">{['Clarify my core message', 'Review my transduction plan', 'Explain a design choice', 'Give draft feedback'].map(x => <button key={x} onClick={() => setValue(x)} className="rounded-2xl bg-white px-3 py-3 text-left text-[11px] font-bold text-slate-600 shadow-sm ring-1 ring-slate-100">{x}<span className="float-right text-[#6759e8]">+</span></button>)}</div>}
    </div>
    <form onSubmit={send} className="fixed bottom-[86px] left-1/2 flex w-full max-w-[430px] -translate-x-1/2 gap-2 px-4"><div className="flex flex-1 items-center rounded-[20px] bg-white px-4 shadow-[0_8px_30px_rgba(36,33,56,.12)] ring-1 ring-slate-100"><input value={value} onChange={e => setValue(e.target.value)} className="min-w-0 flex-1 bg-transparent py-3.5 text-sm font-medium outline-none placeholder:text-slate-400" placeholder="Ask MTBuddy about your project..." /><button type="button" className="text-slate-400" aria-label="Use microphone"><Icon name="mic" size={20} /></button></div><button className="grid h-12 w-12 place-items-center self-center rounded-2xl bg-[#242138] text-white shadow-lg" aria-label="Send message"><Icon name="send" size={18} /></button></form>
  </div>
}

function GuestGate({ feature, onBack, onSignUp }: { feature: 'MTBuddy' | 'knowledge checks' | 'this lesson'; onBack: () => void; onSignUp: () => void }) {
  const isTutor = feature === 'MTBuddy'
  return <div className="flex min-h-[calc(100dvh-82px)] flex-col px-6 pb-28 pt-7">
    <button onClick={onBack} className="grid h-10 w-10 place-items-center rounded-full bg-white text-2xl text-slate-600 shadow-sm ring-1 ring-slate-100" aria-label="Go back">‹</button>
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <div className={`grid h-20 w-20 place-items-center rounded-[26px] text-white shadow-[0_16px_36px_rgba(36,33,56,.18)] ${isTutor ? 'bg-[#6759e8]' : 'bg-[#17a779]'}`}><Icon name={isTutor ? 'brain' : 'target'} size={36} /></div>
      <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#6759e8]">Members only</p>
      <h1 className="mt-2 text-[30px] font-extrabold tracking-[-0.045em] text-[#242138]">Unlock {feature}</h1>
      <p className="mt-3 max-w-[300px] text-sm font-medium leading-6 text-slate-600">{isTutor ? 'Create a free account to work with MTBuddy on your multimodal ideas and drafts.' : feature === 'this lesson' ? 'Create a free account to play Combining modes to make meaning and pick up where you left off.' : 'Create a free account to test your knowledge across all five quiz rounds and track your results.'}</p>
      <button onClick={onSignUp} className="mt-7 w-full max-w-[300px] rounded-2xl bg-[#242138] py-4 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(36,33,56,.18)] transition active:scale-[.98]">Sign up to continue</button>
      <button onClick={onBack} className="mt-4 text-xs font-extrabold text-[#6759e8]">Keep exploring as a guest</button>
    </div>
  </div>
}

function GuestProfile({ onExitGuest, onSignUp }: { onExitGuest: () => void; onSignUp: () => void }) {
  return <div className="px-5 pb-28 pt-7">
    <p className="eyebrow">Guest access</p><h1 className="text-[30px] font-extrabold tracking-[-0.04em] text-slate-900">Explore before you join</h1>
    <section className="mt-6 rounded-[26px] bg-[#242138] p-5 text-white"><div className="flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-[20px] bg-white/10"><Icon name="profile" size={28} /></div><div><h2 className="text-lg font-extrabold">Guest learner</h2><p className="mt-1 text-xs font-semibold text-white/50">Your activity is not saved</p></div></div></section>
    <section className="mt-6 rounded-[24px] bg-[#ebe8ff] p-5"><div className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#6759e8] text-white"><Icon name="sparkles" size={20} /></div><h2 className="mt-4 text-lg font-extrabold text-[#292541]">Save your learning journey</h2><p className="mt-2 text-xs font-semibold leading-5 text-[#6d668e]">Sign up to use MTBuddy, take knowledge checks, and keep your lesson progress in one place.</p><button onClick={onSignUp} className="mt-5 w-full rounded-2xl bg-[#6759e8] py-3.5 text-sm font-extrabold text-white">Create a free account</button></section>
    <button onClick={onExitGuest} className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 text-sm font-extrabold text-slate-600 shadow-sm ring-1 ring-slate-100"><Icon name="logout" size={18} />Back to welcome</button>
  </div>
}

function ProfileScreen({ name, onLogout, pending, username, role }: { name: string; onLogout: () => void; pending: boolean; username: string; role: AppRole }) {
  return <div className="px-5 pb-28 pt-7"><p className="eyebrow">Learning profile</p><h1 className="text-[30px] font-extrabold tracking-[-0.04em] text-slate-900">Your progress</h1>
    <section className="mt-6 rounded-[26px] bg-[#242138] p-5 text-white"><div className="flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-[20px] bg-white/10 text-2xl">👨🏽‍🎓</div><div className="min-w-0"><h2 className="truncate text-lg font-extrabold">{name}</h2><p className="mt-1 truncate text-xs font-semibold text-white/50">@{username}</p></div></div><div className="mt-6 flex items-center gap-3"><div className="h-2 flex-1 rounded-full bg-white/10"><div className="h-full w-[74%] rounded-full bg-[#8f82ff]" /></div><span className="text-[10px] font-bold text-white/50">740 / 1000 XP</span></div></section>
    <section aria-labelledby="account-access" className="mt-4 rounded-[22px] bg-white p-4 ring-1 ring-indigo-100">
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 id="account-access" className="font-extrabold text-[#242138]">Account access</h2><AccountRoleBadge role={role} /></div>
      <p className="mt-2 text-sm leading-6 text-slate-700">{role === 'instructor' ? 'Your account includes the teaching workspace as well as the regular learning tools.' : 'Your account includes lessons and practice games. If you teach, ask your app administrator to enable Instructor access, then refresh the app.'}</p>
      {role === 'instructor' && <div className="mt-3"><InstructorResourcesLink /></div>}
    </section>
    <div className="mt-6 grid grid-cols-2 gap-3"><Stat icon="bolt" value="7 days" label="current streak" tint="bg-[#fff2e8] text-[#e67831]" /><Stat icon="check" value="42" label="lessons finished" tint="bg-[#e6f7f3] text-[#09957a]" /></div>
    <section className="mt-7"><h2 className="section-title">Weekly activity</h2><div className="mt-4 flex h-40 items-end justify-between rounded-[24px] bg-white p-5 shadow-sm ring-1 ring-slate-100">{[38,62,48,83,55,92,68].map((h, i) => <div key={i} className="flex h-full flex-col items-center justify-end gap-2"><div className={`w-5 rounded-full ${i === 5 ? 'bg-[#6759e8]' : 'bg-[#e8e6fb]'}`} style={{ height: `${h}%` }} /><span className="text-[9px] font-bold text-slate-400">{['M','T','W','T','F','S','S'][i]}</span></div>)}</div></section>
    <section className="mt-7"><h2 className="section-title">Achievements</h2><div className="mt-4 flex gap-3">{['🔥','🎯','🧠'].map((x,i) => <div key={x} className="grid h-16 flex-1 place-items-center rounded-[20px] bg-white text-2xl shadow-sm ring-1 ring-slate-100" title={['On fire','Sharp shooter','Deep thinker'][i]}>{x}</div>)}</div></section>
    <button onClick={onLogout} disabled={pending} className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 text-sm font-extrabold text-red-500 shadow-sm ring-1 ring-slate-100 transition active:scale-[.98] disabled:cursor-wait disabled:opacity-60"><Icon name="logout" size={18} />{pending ? 'Logging out…' : 'Log out'}</button>
  </div>
}

function AboutScreen() {
  const modes = [
    { name: 'Linguistic', detail: 'Words and language', symbol: 'Aa', color: '#6759e8' },
    { name: 'Visual', detail: 'Images and color', symbol: '◆', color: '#df4770' },
    { name: 'Aural', detail: 'Sound and voice', symbol: '◖', color: '#e28a24' },
    { name: 'Spatial', detail: 'Layout and space', symbol: '▦', color: '#158b85' },
    { name: 'Gestural', detail: 'Movement and expression', symbol: '↗', color: '#3474c8' },
  ]
  const genres = ['Newsletter', 'Photo Essay', 'Podcast', 'Video Essay', 'Digital Poster', 'Infographic', 'Comic Sketch', 'Zine', 'Genre Showdown']
  return <div className="pb-28">
    <header className="relative overflow-hidden bg-[#242138] px-6 pb-10 pt-7 text-white">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#6759e8]/30 blur-2xl" />
      <div className="relative flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-[15px] bg-[#6759e8]"><Icon name="sparkles" size={21} /></div><div><p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#aaa2ff]">About</p><p className="text-sm font-extrabold">Multimodal Tutor Buddy</p></div></div>
      <div className="relative mt-7 overflow-hidden rounded-[24px] bg-[#173e61] shadow-[0_18px_45px_rgba(0,0,0,.25)] ring-1 ring-white/10">
        <Image src="/images/multimodal-tutor-buddy-logo.jpg" alt="Multimodal Tutor Buddy logo" width={1408} height={768} unoptimized sizes="382px" className="h-auto w-full" />
      </div>
      <h1 className="relative mt-8 text-[32px] font-extrabold leading-[1.1] tracking-[-0.045em]">Learning is more<br />than words alone.</h1>
      <p className="relative mt-4 max-w-[340px] text-sm font-medium leading-relaxed text-white/55">We help learners understand how words, images, sound, space, and movement work together to create meaning.</p>
    </header>
    <main className="space-y-8 px-5 pt-8">
      <section>
        <p className="eyebrow">Our purpose</p>
        <h2 className="section-title">Build confident communicators</h2>
        <p className="mt-3 text-[13px] font-medium leading-6 text-slate-500">Multimodal Tutor Buddy turns foundational communication concepts into focused lessons, guided support, and playful knowledge checks. It is designed to make complex ideas feel clear, practical, and approachable.</p>
      </section>
      <section>
        <p className="eyebrow">The five modes</p>
        <h2 className="section-title">Every way we make meaning</h2>
        <div className="mt-4 space-y-2.5">
          {modes.map((mode) => <div key={mode.name} className="flex items-center gap-3 rounded-[18px] bg-white p-3 shadow-sm ring-1 ring-slate-100">
            <div className="grid h-11 w-11 place-items-center rounded-[14px] text-sm font-extrabold text-white" style={{ background: mode.color }}>{mode.symbol}</div>
            <div><h3 className="text-sm font-extrabold text-slate-800">{mode.name}</h3><p className="mt-0.5 text-[10px] font-semibold text-slate-400">{mode.detail}</p></div>
          </div>)}
        </div>
      </section>
      <section>
        <p className="eyebrow">New in the Learn space</p>
        <h2 className="section-title">Practice across real genres</h2>
        <p className="mt-3 text-[13px] font-medium leading-6 text-slate-500">The Genre Challenge adds nine Kahoot-style rounds built around the structures and design elements of eight multimodal genres, followed by a mixed Genre Showdown.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {genres.map((genre) => <span key={genre} className="rounded-full bg-white px-3 py-2 text-[10px] font-extrabold text-slate-600 shadow-sm ring-1 ring-slate-100">{genre}</span>)}
        </div>
      </section>
      <section className="rounded-[24px] bg-[#ebe8ff] p-5">
        <div className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#6759e8] text-white"><Icon name="brain" size={21} /></div>
        <h2 className="mt-4 text-lg font-extrabold tracking-tight text-[#292541]">Learn by doing</h2>
        <p className="mt-2 text-xs font-semibold leading-5 text-[#6d668e]">Choose between foundation and genre game packs, answer 112 classroom-ready questions with sound feedback, and use MTBuddy to talk through your multimodal design choices.</p>
        <div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-white/60 p-3"><p className="text-xl font-extrabold text-[#6759e8]">14</p><p className="text-[9px] font-bold uppercase tracking-wider text-[#6d668e]">Game rounds</p></div><div className="rounded-2xl bg-white/60 p-3"><p className="text-xl font-extrabold text-[#6759e8]">112</p><p className="text-[9px] font-bold uppercase tracking-wider text-[#6d668e]">Questions</p></div></div>
        <p className="mt-4 text-sm leading-6 text-[#4b4369]"><strong>Also in Learn:</strong> Chart Showdown adds a separate data visualization lesson with {chartQuestions.length} practice questions across {chartTopics.length} topics.</p>
      </section>
      <section className="space-y-2 pb-2 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-300">Multimodal Tutor Buddy · Version 1.1</p>
        <p className="text-[10px] font-semibold leading-relaxed text-slate-400">Copyright © 2026 The Multimodal Tutor Buddy. All Rights Reserved</p>
      </section>
    </main>
  </div>
}

export default function TutorApp({ isGuest = false, onExitGuest, onSignUp, user, initialLessonProgress = null }: { isGuest?: boolean; onExitGuest?: () => void; onSignUp?: () => void; user: { name: string; username: string; role?: AppRole }; initialLessonProgress?: number | null }) {
  const [tab, setTab] = useState('Home')
  const [savedLessonProgress, setSavedLessonProgress] = useState<number | null>(null)
  const lessonProgress = savedLessonProgress === null ? initialLessonProgress : Math.max(savedLessonProgress, initialLessonProgress ?? 0)
  const [quizPack, setQuizPack] = useState<QuizPack>('foundations')
  const [isLoggingOut, startLogout] = useTransition()
  const router = useRouter()
  const firstName = user.name.trim().split(/\s+/)[0] || 'Learner'
  const accountRole: AppRole = user.role ?? 'student'
  const accountView: AccountView = isGuest ? 'guest' : accountRole
  const showSignUp = onSignUp ?? (() => {})
  const exitGuest = onExitGuest ?? (() => {})
  const openQuiz = (pack: QuizPack) => {
    setQuizPack(pack)
    setTab('Quiz')
  }
  const activeRounds = quizPack === 'genres' ? genreQuizRounds : quizRounds
  const handleLogout = () => {
    startLogout(async () => {
      await logoutAction()
      router.refresh()
    })
  }
  const screens: Record<string, React.ReactNode> = {
    Home: <HomeScreen name={firstName} role={accountView} openLearn={() => setTab('Learn')} openTutor={() => setTab('Tutor')} openCharts={() => setTab('Charts')} openProfile={() => setTab('Progress')} onLogout={handleLogout} isLoggingOut={isLoggingOut} lessonProgress={lessonProgress} openLesson={() => {
      if (!isGuest && lessonProgress === null) router.refresh()
      else setTab('ModesLesson')
    }} />,
    ModesLesson: isGuest ? <GuestGate feature="this lesson" onBack={() => setTab('Home')} onSignUp={showSignUp} /> : lessonProgress !== null && <CombiningModesLesson completed={lessonProgress} onProgress={setSavedLessonProgress} onBack={() => setTab('Home')} />,
    Learn: <LearnScreen startQuiz={openQuiz} openCharts={() => setTab('Charts')} role={accountView} />,
    Charts: <ChartShowdown exit={() => setTab('Learn')} isGuest={isGuest} signUp={showSignUp} />,
    Tutor: isGuest ? <GuestGate feature="MTBuddy" onBack={() => setTab('Home')} onSignUp={showSignUp} /> : <TutorScreen name={firstName} />,
    Progress: isGuest ? <GuestProfile onExitGuest={exitGuest} onSignUp={showSignUp} /> : <ProfileScreen name={user.name} onLogout={handleLogout} pending={isLoggingOut} username={user.username} role={accountRole} />,
    About: <AboutScreen />,
    Quiz: isGuest ? <GuestGate feature="knowledge checks" onBack={() => setTab('Learn')} onSignUp={showSignUp} /> : <QuizScreen exit={() => setTab('Learn')} rounds={activeRounds} title={quizPack === 'genres' ? 'Multimodal Genre Challenge' : 'Multimodal Tutor Buddy Games'} />,
  }
  const nav: { label: string; icon: IconName }[] = [{ label: 'Home', icon: 'home' }, { label: 'Learn', icon: 'book' }, { label: 'Tutor', icon: 'brain' }, { label: 'Progress', icon: 'profile' }, { label: 'About', icon: 'info' }]
  return <div className="min-h-dvh bg-[#ececf3]"><div className="relative mx-auto min-h-dvh max-w-[430px] overflow-hidden bg-[#f7f8fc] shadow-[0_0_60px_rgba(36,33,56,.12)]">{screens[tab]}{!['Quiz', 'Charts', 'ModesLesson'].includes(tab) && <nav className="fixed bottom-0 left-1/2 z-20 flex w-full max-w-[430px] -translate-x-1/2 items-center justify-around border-t border-slate-100 bg-white/95 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl">{nav.map(item => <button key={item.label} onClick={() => setTab(item.label)} className={`relative flex min-w-[68px] flex-col items-center gap-1 rounded-2xl py-1.5 text-[10px] font-bold transition ${tab === item.label ? 'text-[#6759e8]' : 'text-slate-400'}`}><span className={`grid h-7 w-10 place-items-center rounded-xl transition ${tab === item.label ? 'bg-[#eeecff]' : ''}`}><Icon name={item.icon} size={19} /></span>{item.label}</button>)}</nav>}</div></div>
}
