import type { Access, CollectionConfig } from 'payload'

const isSiteAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const StudentResources: CollectionConfig = {
  slug: 'student-resources',
  admin: {
    group: 'Teaching',
    useAsTitle: 'title',
    defaultColumns: ['title', 'updatedAt'],
  },
  access: {
    create: isSiteAdmin,
    update: isSiteAdmin,
    delete: isSiteAdmin,
    read: ({ req }) => req.user?.collection === 'admins' || req.user?.collection === 'users',
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'summary', type: 'textarea', required: true },
    {
      name: 'chartChoices',
      type: 'array',
      fields: [
        { name: 'chart', type: 'text', required: true },
        { name: 'purpose', type: 'text', required: true },
        { name: 'bestWhen', type: 'textarea', required: true },
        { name: 'watchOut', type: 'textarea', required: true },
      ],
    },
    {
      name: 'checklist',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'question', type: 'textarea', required: true },
      ],
    },
    { name: 'reference', type: 'textarea' },
  ],
}
