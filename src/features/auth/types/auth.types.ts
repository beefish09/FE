export type AuthCredentials = {
  email: string
  password: string
}

export type RegisterPayload = AuthCredentials & {
  confirmPassword: string
}

export type ForgotPasswordPayload = {
  email: string
}

export type AuthUser = {
  email: string
}

export type AuthResponse = {
  message: string
  user?: AuthUser
}
