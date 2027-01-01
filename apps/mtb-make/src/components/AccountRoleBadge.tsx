import type { AppRole } from '@/collections/Users'

export type AccountView = AppRole | 'guest'

const roles = {
  student: { label: 'Student', color: 'bg-[#eeecff] text-[#302a72]' },
  instructor: { label: 'Instructor', color: 'bg-[#d9f5ef] text-[#134e48]' },
  guest: { label: 'Guest', color: 'bg-slate-100 text-slate-700' },
} satisfies Record<AccountView, { label: string; color: string }>

export default function AccountRoleBadge({ role }: { role: AccountView }) {
  const { label, color } = roles[role]
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-extrabold ${color}`}>{label}</span>
}
