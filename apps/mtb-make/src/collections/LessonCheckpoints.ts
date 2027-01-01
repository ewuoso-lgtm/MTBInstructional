import type { CollectionConfig } from 'payload'
import { combiningModesSteps } from '@/data/combiningModes'

export const LessonCheckpoints: CollectionConfig = {
  slug: 'lesson-checkpoints',
  admin: { hidden: true },
  access: {
    admin: () => false,
    read: ({ req }) => req.user?.collection === 'users' && { learner: { equals: req.user.id } },
    create: ({ req }) => req.user?.collection === 'users' && req.context?.verifiedLessonAnswer === true,
    update: () => false,
    delete: () => false,
  },
  indexes: [{ fields: ['learner', 'checkpoint'], unique: true }],
  hooks: {
    beforeValidate: [({ data, req }) => ({
      ...data,
      learner: req.user?.collection === 'users' ? req.user.id : undefined,
    })],
  },
  fields: [
    { name: 'learner', type: 'relationship', relationTo: 'users', required: true, index: true },
    {
      name: 'checkpoint',
      type: 'select',
      required: true,
      options: combiningModesSteps.map(({ id, title }) => ({ value: id, label: title })),
    },
  ],
}
