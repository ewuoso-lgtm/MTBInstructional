'use client'

import Image from 'next/image'
import { useActionState, useEffect, useRef, useState } from 'react'
import {
  loginAction,
  signupAction,
  type AuthState,
} from '@/app/(frontend)/auth-actions'
import TutorApp from '@/components/TutorApp'

const loginOptions = [
  { view: 'login-student', role: 'student', label: 'Student', description: 'Explore lessons and play practice games.', color: 'text-[#e8e3ff]' },
  { view: 'login-instructor', role: 'instructor', label: 'Instructor', description: 'Use the learning tools and access private teaching resources.', color: 'text-[#a9f0e3]' },
] as const

type LoginView = typeof loginOptions[number]['view']
type AuthView = 'welcome' | 'guest' | 'signup' | LoginView
const initialAuthState: AuthState = { success: false }

function Mark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 3 1.2 3.3L16.5 7.5l-3.3 1.2L12 12l-1.2-3.3-3.3-1.2 3.3-1.2Z" />
      <path d="m18.5 13 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z" />
      <path d="m6 14 1 2.5 2.5 1L7 18.5 6 21l-1-2.5-2.5-1 2.5-1Z" />
    </svg>
  )
}

function AuthForm({ view, setView }: { view: 'signup' | LoginView; setView: (view: AuthView) => void }) {
  const isSignup = view === 'signup'
  const login = loginOptions.find(option => option.view === view)
  const alternate = loginOptions.find(option => option.view !== view)
  const action = isSignup ? signupAction : loginAction
  const [state, formAction, pending] = useActionState<AuthState, FormData>(action, initialAuthState)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { heading.current?.focus() }, [])

  const inputClass = 'w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-800 outline-none transition placeholder:text-slate-300 focus:border-[#6759e8] focus:ring-4 focus:ring-[#6759e8]/10'

  return (
    <div className="flex min-h-dvh flex-col bg-[#f7f8fc] px-6 pb-8 pt-6">
      <button type="button" onClick={() => setView('welcome')} disabled={pending} className="grid h-11 w-11 place-items-center rounded-full bg-white text-2xl text-slate-600 shadow-sm ring-1 ring-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700" aria-label="Back">‹</button>
      <div className="mt-10">
        <div className="grid h-12 w-12 place-items-center rounded-[16px] bg-[#6759e8] text-white shadow-[0_10px_25px_rgba(103,89,232,.25)]"><Mark /></div>
        <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#6759e8]">Multimodal Tutor Buddy</p>
        <h1 ref={heading} tabIndex={-1} className="mt-2 text-[32px] font-extrabold tracking-[-0.045em] text-[#242138]">{login ? `${login.label} login` : 'Create your account'}</h1>
        <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{login?.role === 'instructor' ? 'Use your existing username and password. An app administrator must enable Instructor access for your account.' : login ? 'Use your username and password to open your learning space.' : 'New accounts start as Students. If you teach, ask your app administrator to enable Instructor access after you sign up.'}</p>
      </div>
      <form action={formAction} className="mt-8 flex flex-1 flex-col">
        {login && <input type="hidden" name="loginRole" value={login.role} />}
        <div className="space-y-4">
          {isSignup && <label className="block"><span className="mb-2 block text-[11px] font-extrabold text-slate-600">Your name</span><input name="name" required maxLength={80} autoComplete="name" className={inputClass} placeholder="Alex Morgan" />{state.errors?.name && <span className="mt-1.5 block text-[11px] font-semibold text-red-500">{state.errors.name}</span>}</label>}
          <label className="block"><span className="mb-2 block text-[11px] font-extrabold text-slate-600">Username</span><input name="username" required minLength={3} maxLength={24} autoCapitalize="none" autoComplete="username" pattern="[A-Za-z0-9_]+" className={inputClass} placeholder="alex_morgan" />{state.errors?.username && <span className="mt-1.5 block text-[11px] font-semibold text-red-500">{state.errors.username}</span>}</label>
          <label className="block"><span className="mb-2 block text-[11px] font-extrabold text-slate-600">Password</span><input name="password" required type="password" minLength={isSignup ? 8 : undefined} maxLength={128} autoComplete={isSignup ? 'new-password' : 'current-password'} className={inputClass} placeholder={isSignup ? 'At least 8 characters' : 'Enter your password'} />{state.errors?.password && <span className="mt-1.5 block text-[11px] font-semibold text-red-500">{state.errors.password}</span>}</label>
          {state.message && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2.5 text-[11px] font-semibold text-red-600">{state.message}</p>}
        </div>
        <div className="mt-auto pt-8">
          <button disabled={pending} className="w-full rounded-2xl bg-[#242138] py-4 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(36,33,56,.2)] transition active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 disabled:cursor-wait disabled:opacity-60">{pending ? 'Please wait…' : login ? `Log in as ${login.label}` : 'Create account'}</button>
          {login && alternate && <button type="button" disabled={pending} onClick={() => setView(alternate.view)} className="mt-3 min-h-11 w-full rounded-xl text-sm font-extrabold text-indigo-800 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-indigo-700">Switch to {alternate.label} login</button>}
          <p className="mt-2 text-center text-sm font-semibold text-slate-600">{isSignup ? 'Already have an account?' : 'New to Tutor Buddy?'} <button type="button" disabled={pending} onClick={() => setView(isSignup ? 'welcome' : 'signup')} className="min-h-11 rounded-lg px-1 font-extrabold text-indigo-800 focus-visible:outline-2 focus-visible:outline-indigo-700">{isSignup ? 'Choose a login' : 'Sign up'}</button></p>
        </div>
      </form>
    </div>
  )
}

export default function AuthScreen() {
  const [view, setView] = useState<AuthView>('welcome')
  const [artworkFailed, setArtworkFailed] = useState(false)

  if (view === 'guest') {
    return (
      <TutorApp
        isGuest
        onExitGuest={() => setView('welcome')}
        onSignUp={() => setView('signup')}
        user={{ name: 'Guest', username: 'guest' }}
      />
    )
  }

  if (view !== 'welcome') return <AuthForm key={view} view={view} setView={setView} />

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-[#242138] px-6 pb-8 pt-7 text-white">
      <div className="absolute -right-28 -top-24 h-72 w-72 rounded-full bg-[#6759e8]/30 blur-2xl" />
      <div className="absolute -bottom-28 -left-24 h-64 w-64 rounded-full bg-[#17a779]/20 blur-3xl" />
      <div className="relative flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-[15px] bg-[#6759e8] shadow-[0_10px_25px_rgba(103,89,232,.35)]"><Mark size={22} /></div><div><p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#aaa2ff]">Multimodal</p><p className="text-sm font-extrabold">Tutor Buddy</p></div></div>
      <div className="relative flex flex-1 flex-col justify-center">
        <div className="mx-auto mb-6 mt-6 grid aspect-[16/15] w-full max-w-64 place-items-center overflow-hidden rounded-[28px] bg-[#173e61] shadow-[0_22px_55px_rgba(0,0,0,.28)] ring-1 ring-white/10">
          {artworkFailed ? (
            <div className="grid justify-items-center gap-2 px-4 text-center text-sm font-bold">
              <Mark size={32} />
              <span>Instructional Activities and Games</span>
            </div>
          ) : (
            <Image
              src="/images/mtb-instructional-and-games.webp"
              alt="Multimodal Tutor Buddy — Instructional Activities and Games"
              width={768}
              height={720}
              fetchPriority="high"
              loading="eager"
              unoptimized
              className="h-auto w-full"
              onError={() => setArtworkFailed(true)}
            />
          )}
        </div>
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#aaa2ff]">Learn in every mode</p>
        <h1 className="mt-3 text-[38px] font-extrabold leading-[1.08] tracking-[-0.055em]">Think. Create.<br />Communicate.</h1>
        <p className="mt-4 max-w-[330px] text-sm font-medium leading-relaxed text-white/50">Build confidence with a tutor that helps you explore ideas through words, visuals, sound, space, and movement.</p>
        <section aria-label="Choose a login" className="my-5 grid grid-cols-2 gap-3">
          {loginOptions.map(option => <button key={option.role} type="button" aria-labelledby={`choose-${option.role}`} aria-describedby={`about-${option.role}`} onClick={() => setView(option.view)} className="flex min-h-11 flex-col items-start justify-between gap-3 rounded-[20px] bg-white/10 p-3.5 text-left ring-1 ring-white/20 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            <span><span className={`block text-sm font-extrabold ${option.color}`}>{option.label}</span><span id={`about-${option.role}`} className="mt-1 block text-sm leading-5 text-white">{option.description}</span></span>
            <span id={`choose-${option.role}`} className={`text-sm font-extrabold ${option.color}`}>Log in as {option.label} <span aria-hidden="true">→</span></span>
          </button>)}
        </section>
      </div>
      <div className="relative space-y-3"><button type="button" onClick={() => setView('signup')} className="w-full rounded-2xl bg-white py-4 text-sm font-extrabold text-[#242138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Sign up</button><button type="button" onClick={() => setView('guest')} className="min-h-11 w-full rounded-xl py-2 text-sm font-bold text-[#e8e3ff] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Continue as guest</button></div>
    </div>
  )
}
