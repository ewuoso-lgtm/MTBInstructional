'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { answerCombiningModes } from '@/app/(frontend)/lesson-actions'
import { combiningModesSteps, combiningModesTitle } from '@/data/combiningModes'

export function CombiningModesProgress({ completed }: { completed: number }) {
  return <div className="flex items-center gap-3">
    <progress aria-label="Combining modes lesson progress" value={completed} max={combiningModesSteps.length} className="h-2 min-w-0 flex-1 appearance-none overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-white/20 [&::-webkit-progress-value]:bg-[#bcb5ff] [&::-moz-progress-bar]:bg-[#bcb5ff]" />
    <span className="shrink-0 text-sm font-bold">{completed} of {combiningModesSteps.length} complete</span>
  </div>
}

const button = 'min-h-11 rounded-xl px-4 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 disabled:cursor-not-allowed disabled:opacity-60'

export default function CombiningModesLesson({ completed, onProgress, onBack }: {
  completed: number
  onProgress: (value: number) => void
  onBack: () => void
}) {
  const [choice, setChoice] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<{ message: string; status: 'retry' | 'saved' | 'error' } | null>(null)
  const [stepIndex, setStepIndex] = useState(completed)
  const [pending, startTransition] = useTransition()
  const title = useRef<HTMLHeadingElement>(null)
  const router = useRouter()
  const step = combiningModesSteps[stepIndex]

  useEffect(() => { title.current?.focus() }, [stepIndex])

  function checkAnswer() {
    if (!step || choice === null || pending) return
    setFeedback(null)
    startTransition(async () => {
      try {
        const result = await answerCombiningModes(step.id, choice)
        if (result.status === 'saved') {
          onProgress(result.completed)
          setFeedback({ status: 'saved', message: step.takeaway })
          router.refresh()
        } else {
          setFeedback({ status: result.status, message: result.message })
        }
      } catch {
        setFeedback({ status: 'error', message: 'We couldn’t confirm the save. Try again before leaving.' })
      }
    })
  }

  return <div className="space-y-5 px-5 pb-10 pt-5">
    <button type="button" disabled={pending} onClick={onBack} className={`${button} bg-white text-indigo-900 ring-1 ring-indigo-100`}>← Home</button>
    <header className="space-y-4 rounded-[26px] bg-[#242138] p-5 text-white">
      <div>
        <p className="text-sm font-bold text-[#d8d4ff]">Multimodality lesson</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight">{combiningModesTitle}</h1>
      </div>
      <CombiningModesProgress completed={completed} />
    </header>
    {step ? <section className="space-y-4 rounded-[24px] bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <div>
        <p className="text-sm font-bold text-indigo-800">Step {stepIndex + 1} of {combiningModesSteps.length}</p>
        <h2 ref={title} tabIndex={-1} className="mt-1 text-xl font-extrabold text-[#242138]">{step.title}</h2>
      </div>
      <p className="rounded-xl bg-[#eeecff] p-4 text-sm leading-6 text-[#302a72]">{step.example}</p>
      <fieldset disabled={pending || feedback?.status === 'saved'} className="min-w-0 space-y-2">
        <legend className="mb-3 text-base font-bold text-[#242138]">{step.prompt}</legend>
        {step.choices.map((label, index) => <label key={label} className={`flex min-h-11 items-center gap-3 rounded-xl border px-3 py-2.5 text-sm leading-5 text-[#242138] ${choice === index ? 'border-indigo-700 bg-indigo-50' : 'border-slate-300'}`}>
          <input type="radio" name="combining-modes-choice" checked={choice === index} onChange={() => { setChoice(index); setFeedback(null) }} className="size-4 shrink-0 accent-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700" />
          {label}
        </label>)}
      </fieldset>
      <div role="status" aria-live="polite">
        {feedback && <p className={`rounded-xl p-3 text-sm leading-6 ${feedback.status === 'saved' ? 'bg-emerald-50 text-emerald-950' : 'bg-amber-50 text-amber-950'}`}><strong>{feedback.status === 'saved' ? 'Correct — progress saved. ' : feedback.status === 'retry' ? 'Try again. ' : ''}</strong>{feedback.message}</p>}
      </div>
      {feedback?.status === 'saved'
        ? <button type="button" onClick={() => { setStepIndex(completed); setChoice(null); setFeedback(null) }} className={`${button} w-full bg-[#242138] text-white`}>{completed === combiningModesSteps.length ? 'See lesson recap' : 'Next step'}</button>
        : <button type="button" disabled={choice === null || pending} onClick={checkAnswer} className={`${button} w-full bg-[#242138] text-white`}>{pending ? 'Checking…' : 'Check answer'}</button>}
    </section> : <section className="space-y-4 rounded-[24px] bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <h2 ref={title} tabIndex={-1} className="text-xl font-extrabold text-[#242138]">Lesson complete</h2>
      <p className="text-sm leading-6 text-slate-700">All three checkpoints are saved to your account. Here’s what to remember next time you combine modes:</p>
      <ul className="list-disc space-y-3 pl-5 text-sm leading-6 text-slate-800">{combiningModesSteps.map(({ id, takeaway }) => <li key={id}>{takeaway}</li>)}</ul>
      <button type="button" onClick={onBack} className={`${button} w-full bg-[#242138] text-white`}>Back to Home</button>
    </section>}
  </div>
}
