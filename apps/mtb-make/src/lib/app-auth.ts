import 'server-only'

import config from '@payload-config'
import { cookies } from 'next/headers'
import { getPayload, JWTAuthentication } from 'payload'
import type { AppRole } from '@/collections/Users'

const SESSION_COOKIE = 'app-session'
const SESSION_SECONDS = 60 * 60 * 24 * 7

function accountRole(role: unknown): AppRole {
  return role === 'instructor' ? 'instructor' : 'student'
}

function createAppAuth(appUserCollection: 'users') {
  async function setSession(token: string, exp?: number) {
    const cookieStore = await cookies()
    const now = Math.floor(Date.now() / 1000)
    const isEmbeddedMakePreview = process.env.FIGMA === '1' && process.env.NODE_ENV !== 'production'

    cookieStore.set(SESSION_COOKIE, token, {
      httpOnly: true,
      maxAge: exp ? Math.max(0, exp - now) : SESSION_SECONDS,
      partitioned: isEmbeddedMakePreview,
      path: '/',
      // The Make preview is embedded cross-site, so Lax cookies are not returned there.
      sameSite: isEmbeddedMakePreview ? 'none' : 'lax',
      secure: isEmbeddedMakePreview || process.env.NODE_ENV === 'production',
    })
  }

  return {
    async currentUser() {
      const token = (await cookies()).get(SESSION_COOKIE)?.value
      if (!token) return null

      const payload = await getPayload({ config })
      if (!payload.authStrategies.some((strategy) => strategy.name === 'users-jwt')) {
        payload.authStrategies.push({
          name: 'users-jwt',
          authenticate: JWTAuthentication,
        })
      }
      const authHeaders = new Headers({ Authorization: `JWT ${token}` })
      const { user } = await payload.auth({ headers: authHeaders })

      if (!user || user.collection !== appUserCollection) return null

      return {
        ...user,
        name: typeof user.name === 'string' ? user.name : 'Learner',
        username: typeof user.username === 'string' ? user.username : '',
        role: accountRole(user.role),
      }
    },

    async login(username: string, password: string, selectedRole?: AppRole) {
      const payload = await getPayload({ config })
      const result = await payload.login({
        collection: appUserCollection,
        data: { password, username },
        overrideAccess: false,
      })

      if (!result.token || !result.user) throw new Error('Authentication failed')
      const role = accountRole(result.user.role)
      if (selectedRole && selectedRole !== role) return { success: false, role } as const
      await setSession(result.token, result.exp)
      return { success: true } as const
    },

    async logout() {
      const cookieStore = await cookies()
      cookieStore.delete(SESSION_COOKIE)
    },

    async signUp(name: string, username: string, password: string) {
      const payload = await getPayload({ config })
      await payload.create({
        collection: appUserCollection,
        data: { name, password, username },
        overrideAccess: false,
      })
      await this.login(username, password)
    },
  }
}

export const appAuth = createAppAuth('users')
