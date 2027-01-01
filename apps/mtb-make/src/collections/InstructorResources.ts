import type { Access, CollectionConfig } from 'payload'

const isSiteAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const InstructorResources: CollectionConfig = {
  slug: 'instructor-resources',
  admin: {
    group: 'Teaching',
    useAsTitle: 'title',
    defaultColumns: ['title', 'kind', 'updatedAt'],
  },
  access: {
    create: isSiteAdmin,
    update: isSiteAdmin,
    delete: isSiteAdmin,
    read: ({ req }) => req.user?.collection === 'admins' ||
      (req.user?.collection === 'users' && 'role' in req.user && req.user.role === 'instructor'),
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'kind',
      type: 'select',
      required: true,
      options: [
        { label: 'Facilitation guide', value: 'guide' },
        { label: 'Rubric', value: 'rubric' },
        { label: 'Assessment', value: 'assessment' },
        { label: 'Answer key', value: 'key' },
      ],
    },
    { name: 'summary', type: 'textarea', required: true },
    {
      name: 'sections',
      type: 'array',
      minRows: 1,
      required: true,
      fields: [
        { name: 'heading', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
  ],
}
