import type { Access, CollectionConfig, PayloadRequest } from 'payload'

export type AppRole = 'student' | 'instructor'

const isSiteAdmin = ({ req }: { req: PayloadRequest }) => req.user?.collection === 'admins'

const isAppUser: Access = ({ req }) => {
  if (req.user?.collection !== 'users') return false
  return { id: { equals: req.user.id } }
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    loginWithUsername: {
      allowEmailLogin: false,
      requireEmail: false,
      requireUsername: true,
    },
    tokenExpiration: 60 * 60 * 24 * 7,
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    admin: () => false,
    create: () => true,
    delete: isAppUser,
    read: (args) => isSiteAdmin(args) || isAppUser(args),
    update: (args) => isSiteAdmin(args) || isAppUser(args),
  },
  admin: {
    group: 'Teaching',
    defaultColumns: ['username', 'name', 'role'],
    useAsTitle: 'username',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      maxLength: 80,
    },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'student',
      options: [
        { label: 'Student', value: 'student' },
        { label: 'Instructor', value: 'instructor' },
      ],
      access: {
        create: isSiteAdmin,
        update: isSiteAdmin,
      },
      admin: {
        position: 'sidebar',
        description: 'Assign Instructor only after verifying the account owner. An unset role is treated as Student.',
      },
    },
  ],
  versions: false,
}
