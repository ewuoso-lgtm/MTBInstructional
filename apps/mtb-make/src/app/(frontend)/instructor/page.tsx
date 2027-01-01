import config from '@payload-config'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Instructor Resources | Multimodal Tutor Buddy',
  robots: { index: false, follow: false },
}

const kinds = [
  { value: 'guide', label: 'Facilitation guide' },
  { value: 'rubric', label: 'Rubric' },
  { value: 'assessment', label: 'Classroom assessment' },
  { value: 'key', label: 'Answer key' },
] as const

export default async function InstructorResourcesPage() {
  const user = await appAuth.currentUser()
  if (!user) redirect('/')
  if (user.role !== 'instructor') notFound()

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'instructor-resources',
    overrideAccess: false,
    user,
    depth: 0,
    pagination: false,
    sort: 'title',
  })
  const resources = kinds.flatMap(kind =>
    docs.filter(doc => doc.kind === kind.value).map(resource => ({ resource, label: kind.label })),
  )

  return <main className="min-h-dvh bg-[#ececf3]">
    <div className="mx-auto min-h-dvh max-w-[430px] space-y-5 bg-[#f7f8fc] px-5 py-6 shadow-[0_0_60px_rgba(36,33,56,.12)]">
      <Link href="/" className="inline-flex min-h-11 items-center rounded-xl bg-white px-4 text-sm font-extrabold text-[#302a72] ring-1 ring-indigo-100 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700">‹ Back to the app</Link>
      <header className="rounded-[26px] bg-[#302a72] p-5 text-white">
        <p className="text-sm font-extrabold text-[#d5ceff]">Teaching workspace</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Instructor Resources</h1>
        <p className="mt-3 text-sm leading-6 text-[#e8e3ff]">Plan a lesson, evaluate chart choices, and use a separate classroom assessment without changing the student practice games.</p>
      </header>
      <section aria-labelledby="toolkit">
        <h2 id="toolkit" className="mb-3 text-lg font-extrabold text-[#242138]">Teaching toolkit</h2>
        {resources.length === 0 && <p className="rounded-2xl bg-white p-4 text-sm leading-6 text-slate-700 ring-1 ring-indigo-100">No teaching resources have been added yet.</p>}
        <div className="space-y-3">
          {resources.map(({ resource, label }, index) =>
            <details key={resource.id} className="rounded-[22px] bg-white ring-1 ring-indigo-100">
              <summary className="flex min-h-11 cursor-pointer list-none items-start gap-3 rounded-[22px] p-4 text-[#242138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 [&::-webkit-details-marker]:hidden">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eeecff] text-sm font-extrabold text-[#302a72]">{String(index + 1).padStart(2, '0')}</span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-indigo-800">{label}</span><span className="mt-0.5 block break-words text-base font-extrabold">{resource.title}</span></span>
                <span aria-hidden="true" className="text-lg font-bold text-indigo-800">⌄</span>
              </summary>
              <div className="space-y-4 border-t border-indigo-100 px-4 pb-5 pt-4 text-sm leading-6 text-slate-700">
                <p>{resource.summary}</p>
                {resource.sections.map((section, index) => <section key={section.id ?? index}>
                  <h3 className="font-extrabold text-[#242138]">{section.heading}</h3>
                  <p className="mt-1 whitespace-pre-line break-words">{section.body}</p>
                </section>)}
              </div>
            </details>
          )}
        </div>
      </section>
    </div>
  </main>
}
