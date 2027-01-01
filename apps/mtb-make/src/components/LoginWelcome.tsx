'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { dismissLoginWelcomeAction } from '@/app/(frontend)/auth-actions'
import type { AppRole } from '@/collections/Users'
import AccountRoleBadge from './AccountRoleBadge'

function SoundMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6.5 9H3v6h3.5L11 19Z" />
      <path d="M15 9a4 4 0 0 1 0 6M17.8 6.5a7.5 7.5 0 0 1 0 11" />
    </svg>
  )
}

export default function LoginWelcome({ name, role }: { name: string; role: AppRole }) {
  const [pending, startTransition] = useTransition()
  const router = useRouter()

  function enterWithMusic() {
    const audio = document.querySelector<HTMLAudioElement>('#opening-music')
    if (audio) {
      audio.currentTime = 0
      audio.muted = false
      audio.volume = 0.7
      void audio.play().catch(() => {
        // Continue into the app if device-level audio is disabled.
      })
    }

    startTransition(async () => {
      const result = await dismissLoginWelcomeAction()
      if (result.success) router.refresh()
    })
  }

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#242138] px-6 text-center text-white">
      <div className="absolute -right-24 -top-20 h-64 w-64 rounded-full bg-[#6759e8]/30 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-60 w-60 rounded-full bg-[#17a779]/20 blur-3xl" />
      <div className="relative grid h-16 w-16 place-items-center rounded-[20px] bg-[#6759e8] text-white shadow-[0_14px_35px_rgba(103,89,232,.4)]">
        <SoundMark />
      </div>
      <div className="relative mt-8"><AccountRoleBadge role={role} /></div>
      <h1 className="relative mt-2 text-[34px] font-extrabold tracking-[-0.045em]">Welcome back, {name}</h1>
      <p className="relative mt-3 max-w-[330px] text-sm font-medium leading-relaxed text-[#e8e3ff]">{role === 'instructor' ? 'Your teaching workspace is ready. Find private guides, rubrics, and assessments on Home and in Learn.' : 'Your learning space is ready. Explore lessons and sharpen your skills with practice games.'}</p>
      <button
        onClick={enterWithMusic}
        disabled={pending}
        className="relative mt-9 w-full max-w-[330px] rounded-2xl bg-white py-4 text-sm font-extrabold text-[#242138] shadow-[0_14px_30px_rgba(0,0,0,.22)] transition active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? 'Opening Tutor Buddy…' : 'Experience the App'}
      </button>
    </div>
  )
}
