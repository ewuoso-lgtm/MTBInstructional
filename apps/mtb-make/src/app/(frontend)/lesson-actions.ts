'use server'

import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { readCombiningModesProgress } from '@/lib/combining-modes-progress'
import { combiningModesSteps } from '@/data/combiningModes'

const correctChoices = { notice: 1, arrange: 2, adapt: 0 } as const

export async function answerCombiningModes(stepId: string, choice: number) {
  const index = combiningModesSteps.findIndex(step => step.id === stepId)
  const step = combiningModesSteps[index]
  if (!step || !Number.isInteger(choice) || choice < 0 || choice >= step.choices.length) {
    return { status: 'error', message: 'Choose one of the listed answers.' } as const
  }

  try {
    const user = await appAuth.currentUser()
    if (!user) return { status: 'error', message: 'Your session ended. Sign in again to resume from your last saved step.' } as const

    const completed = await readCombiningModesProgress(user)
    if (index < completed) return { status: 'saved', completed } as const
    if (index !== completed) return { status: 'error', message: 'Complete the previous step first.' } as const
    if (choice !== correctChoices[step.id]) return { status: 'retry', message: step.hint } as const

    const payload = await getPayload({ config })
    try {
      await payload.create({
        collection: 'lesson-checkpoints',
        user,
        overrideAccess: false,
        depth: 0,
        context: { verifiedLessonAnswer: true },
        data: { learner: user.id, checkpoint: step.id },
      })
      return { status: 'saved', completed: index + 1 } as const
    } catch {
      // A second tab may already have saved this checkpoint.
      const latest = await readCombiningModesProgress(user)
      if (latest > index) return { status: 'saved', completed: latest } as const
    }
  } catch {
    // Leave progress unchanged so the learner can retry.
  }

  return { status: 'error', message: 'We couldn’t save this step. Try again before leaving the lesson.' } as const
}
