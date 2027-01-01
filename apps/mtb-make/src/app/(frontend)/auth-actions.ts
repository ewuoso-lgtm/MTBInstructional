'use server'

import { appAuth } from '@/lib/app-auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export type AuthState = {
  errors?: {
    name?: string
    password?: string
    username?: string
  }
  message?: string
  success: boolean
}

function field(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

function normalizeUsername(username: string) {
  return username.toLowerCase()
}

function validUsername(username: string) {
  return /^[a-z0-9_]{3,24}$/.test(username)
}

export async function loginAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const username = normalizeUsername(field(formData, 'username'))
  const password = field(formData, 'password')
  const role = field(formData, 'loginRole')
  if (role !== 'student' && role !== 'instructor') {
    return { message: 'Choose Student or Instructor to log in.', success: false }
  }
  const errors: NonNullable<AuthState['errors']> = {}

  if (!validUsername(username)) errors.username = 'Enter your username.'
  if (!password) errors.password = 'Enter your password.'
  if (Object.keys(errors).length) return { errors, success: false }

  try {
    const result = await appAuth.login(username, password, role)
    if (!result.success) {
      return { message: result.role === 'instructor'
        ? 'This account has Instructor access. Choose Instructor to log in.'
        : 'This account has Student access. Choose Student to log in, or ask your administrator to enable Instructor access.',
      success: false }
    }
  } catch {
    return { message: 'Username or password is incorrect.', success: false }
  }

  const cookieStore = await cookies()
  cookieStore.set('app-welcome', '1', {
    httpOnly: true,
    maxAge: 120,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  })

  return { success: true }
}

export async function dismissLoginWelcomeAction() {
  const cookieStore = await cookies()
  cookieStore.delete('app-welcome')
  return { success: true }
}

export async function signupAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const name = field(formData, 'name')
  const username = normalizeUsername(field(formData, 'username'))
  const password = field(formData, 'password')
  const errors: NonNullable<AuthState['errors']> = {}

  if (name.length < 2 || name.length > 80) errors.name = 'Enter your name.'
  if (!validUsername(username)) errors.username = 'Use 3–24 letters, numbers, or underscores.'
  if (password.length < 8 || password.length > 128) errors.password = 'Use 8–128 characters.'
  if (Object.keys(errors).length) return { errors, success: false }

  try {
    await appAuth.signUp(name, username, password)
  } catch {
    return { message: 'Unable to create this account. The username may already be in use.', success: false }
  }

  redirect('/')
}

export async function logoutAction() {
  await appAuth.logout()
  return { success: true }
}
