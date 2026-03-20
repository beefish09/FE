import { useState } from 'react'

import {
  forgotPassword as forgotPasswordRequest,
  login as loginRequest,
  register as registerRequest,
} from '@/features/auth/services/auth.api'
import type {
  AuthCredentials,
  AuthResponse,
  AuthUser,
  ForgotPasswordPayload,
  RegisterPayload,
} from '@/features/auth/types/auth.types'

type AuthState = {
  user: AuthUser | null
  isLoading: boolean
  error: string | null
}

type UseAuthReturn = AuthState & {
  login: (credentials: AuthCredentials) => Promise<AuthResponse>
  register: (payload: RegisterPayload) => Promise<AuthResponse>
  forgotPassword: (payload: ForgotPasswordPayload) => Promise<AuthResponse>
  logout: () => void
}

const initialState: AuthState = {
  user: null,
  isLoading: false,
  error: null,
}

export function useAuth(): UseAuthReturn {
  const [state, setState] = useState<AuthState>(initialState)

  async function login(credentials: AuthCredentials) {
    setState((current) => ({
      ...current,
      isLoading: true,
      error: null,
    }))

    try {
      const response = await loginRequest(credentials)

      setState({
        user: response.user ?? null,
        isLoading: false,
        error: null,
      })

      return response
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to complete login.'

      setState((current) => ({
        ...current,
        isLoading: false,
        error: message,
      }))

      throw error
    }
  }

  async function register(payload: RegisterPayload) {
    setState((current) => ({
      ...current,
      isLoading: true,
      error: null,
    }))

    try {
      const response = await registerRequest(payload)

      setState({
        user: response.user ?? null,
        isLoading: false,
        error: null,
      })

      return response
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to complete registration.'

      setState((current) => ({
        ...current,
        isLoading: false,
        error: message,
      }))

      throw error
    }
  }

  async function forgotPassword(payload: ForgotPasswordPayload) {
    setState((current) => ({
      ...current,
      isLoading: true,
      error: null,
    }))

    try {
      const response = await forgotPasswordRequest(payload)

      setState((current) => ({
        ...current,
        isLoading: false,
        error: null,
      }))

      return response
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to request a password reset.'

      setState((current) => ({
        ...current,
        isLoading: false,
        error: message,
      }))

      throw error
    }
  }

  function logout() {
    setState({
      user: null,
      isLoading: false,
      error: null,
    })
  }

  return {
    ...state,
    login,
    register,
    forgotPassword,
    logout,
  }
}
