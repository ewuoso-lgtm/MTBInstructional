import AuthScreen from '@/components/AuthScreen'
import LoginWelcome from '@/components/LoginWelcome'
import TutorApp from '@/components/TutorApp'
import { appAuth } from '@/lib/app-auth'
import { readCombiningModesProgress } from '@/lib/combining-modes-progress'
import { cookies } from 'next/headers'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const user = await appAuth.currentUser()
  const showLoginWelcome = Boolean(user && (await cookies()).get('app-welcome')?.value === '1')
  const completed = user && !showLoginWelcome
    ? await readCombiningModesProgress(user).catch(() => null)
    : null

  return (
    <main className="min-h-dvh bg-[#ececf3]">
      <audio id="opening-music" src="/audio/opening-music.mp3" preload="auto" className="hidden" aria-hidden="true" />
      <div className="mx-auto min-h-dvh max-w-[430px] overflow-hidden shadow-[0_0_60px_rgba(36,33,56,.12)]">
        {user
          ? showLoginWelcome
            ? <LoginWelcome name={user.name} role={user.role} />
            : <TutorApp key={user.id} initialLessonProgress={completed} user={{ name: user.name, username: user.username, role: user.role }} />
          : <AuthScreen />}
      </div>
    </main>
  )
}
