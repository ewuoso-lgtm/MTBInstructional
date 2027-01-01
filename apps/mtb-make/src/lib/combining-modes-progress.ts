import 'server-only'
import config from '@payload-config'
import { getPayload } from 'payload'
import { combiningModesSteps } from '@/data/combiningModes'
import type { appAuth } from '@/lib/app-auth'

type Learner = NonNullable<Awaited<ReturnType<typeof appAuth.currentUser>>>

export async function readCombiningModesProgress(user: Learner) {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'lesson-checkpoints',
    user,
    overrideAccess: false,
    where: { learner: { equals: user.id } },
    depth: 0,
    limit: combiningModesSteps.length,
  })
  const saved = new Set(docs.map(doc => doc.checkpoint))
  const next = combiningModesSteps.findIndex(({ id }) => !saved.has(id))
  return next === -1 ? combiningModesSteps.length : next
}
