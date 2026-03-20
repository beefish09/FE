import type {
  AuthCredentials,
  AuthResponse,
  ForgotPasswordPayload,
  RegisterPayload,
} from '@/features/auth/types/auth.types'

const NETWORK_DELAY_MS = 600

function wait(delay: number) {
  return new Promise((resolve) => window.setTimeout(resolve, delay))
}

export async function login(
  credentials: AuthCredentials,
): Promise<AuthResponse> {
  await wait(NETWORK_DELAY_MS)

  return {
    message: 'Login request completed.',
    user: {
      email: credentials.email,
    },
  }
}

export async function register(
  payload: RegisterPayload,
): Promise<AuthResponse> {
  await wait(NETWORK_DELAY_MS)

  return {
    message: `Registration placeholder created for ${payload.email}.`,
    user: {
      email: payload.email,
    },
  }
}

export async function forgotPassword(
  payload: ForgotPasswordPayload,
): Promise<AuthResponse> {
  await wait(NETWORK_DELAY_MS)

  return {
    message: `Password reset instructions would be sent to ${payload.email}.`,
  }
}
