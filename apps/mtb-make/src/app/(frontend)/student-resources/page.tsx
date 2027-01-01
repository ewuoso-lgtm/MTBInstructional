import config from '@payload-config'
import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import type { StudentResource } from '@/payload-types'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Student Resources | Multimodal Tutor Buddy',
  robots: { index: false, follow: false },
}

function ResourceCard({ resource, initiallyOpen }: { resource: StudentResource; initiallyOpen: boolean }) {
  const charts = resource.chartChoices ?? []
  const checklist = resource.checklist ?? []

  return (
    <details open={initiallyOpen} className="group rounded-[22px] bg-white ring-1 ring-indigo-100">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-[22px] p-4 text-[#242138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block text-sm font-bold text-indigo-800">Student handout</span>
          <span className="mt-0.5 block wrap-break-word text-lg font-extrabold">{resource.title}</span>
        </span>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5 shrink-0 text-indigo-800 group-open:rotate-180"><path d="m6 9 6 6 6-6" /></svg>
      </summary>
      <div className="space-y-5 border-t border-indigo-100 p-4 text-sm leading-6 text-slate-700">
        <p className="whitespace-pre-line wrap-break-word">{resource.summary}</p>
        {charts.length > 0 && <section aria-labelledby={`charts-${resource.id}`}>
          <h2 id={`charts-${resource.id}`} className="text-base font-extrabold text-[#242138]">Match the chart to your question</h2>
          <ul className="mt-3 space-y-2">
            {charts.map((choice, index) => (
              <li key={choice.id ?? index} className="rounded-2xl bg-[#f7f8fc] p-3 ring-1 ring-indigo-100">
                <h3 className="wrap-break-word text-base font-extrabold text-[#302a72]">{choice.chart}</h3>
                <dl className="mt-1 space-y-1 wrap-break-word">
                  <div><dt className="inline font-bold text-[#242138]">Show: </dt><dd className="inline">{choice.purpose}</dd></div>
                  <div><dt className="inline font-bold text-[#242138]">Best when: </dt><dd className="inline">{choice.bestWhen}</dd></div>
                  <div><dt className="inline font-bold text-[#242138]">Watch out for: </dt><dd className="inline">{choice.watchOut}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
        </section>}
        {checklist.length > 0 && <section aria-labelledby={`checklist-${resource.id}`} className="rounded-2xl bg-[#eeecff] p-4">
          <h2 id={`checklist-${resource.id}`} className="text-base font-extrabold text-[#302a72]">Before you share your chart</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {checklist.map((item, index) => <li key={item.id ?? index} className="wrap-break-word"><strong>{item.label}:</strong> {item.question}</li>)}
          </ul>
        </section>}
        {resource.reference && <section aria-labelledby={`reference-${resource.id}`}>
          <h2 id={`reference-${resource.id}`} className="text-base font-extrabold text-[#242138]">Reference</h2>
          <p className="mt-1 whitespace-pre-line wrap-break-word">{resource.reference}</p>
        </section>}
      </div>
    </details>
  )
}

export default async function StudentResourcesPage() {
  const user = await appAuth.currentUser()
  if (!user) redirect('/')

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'student-resources',
    user,
    overrideAccess: false,
    depth: 0,
    pagination: false,
    sort: 'title',
  })

  return (
    <main className="min-h-dvh bg-[#ececf3]">
      <div className="mx-auto min-h-dvh max-w-[430px] space-y-5 bg-[#f7f8fc] px-5 py-6 shadow-[0_0_60px_rgba(36,33,56,.12)]">
        <Link href="/" className="inline-flex min-h-11 items-center rounded-xl bg-white px-4 text-sm font-extrabold text-[#302a72] ring-1 ring-indigo-100 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700">‹ Back to the app</Link>
        <header className="rounded-[26px] bg-[#302a72] p-5 text-white">
          <p className="text-sm font-extrabold text-[#d5ceff]">Learning toolkit</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Student Resources</h1>
          <p className="mt-3 text-sm leading-6 text-[#e8e3ff]">Keep these handouts nearby while you practice or work on a class project.</p>
        </header>
        <section aria-labelledby="student-handouts" className="space-y-3">
          <h2 id="student-handouts" className="text-lg font-extrabold text-[#242138]">Handouts</h2>
          {docs.length === 0 && <p className="rounded-2xl bg-white p-4 text-sm leading-6 text-slate-700 ring-1 ring-indigo-100">No student handouts have been added yet.</p>}
          {docs.map((resource, index) => <ResourceCard resource={resource} initiallyOpen={index === 0} key={resource.id} />)}
        </section>
      </div>
    </main>
  )
}
