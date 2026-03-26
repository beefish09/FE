/* eslint-disable react-refresh/only-export-components */
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { RegisterPage } from '@/features/auth/pages/RegisterPage'
import { AboutPage } from '@/features/homepage/about-page'
import { ContactPage } from '@/features/homepage/contact-page'
import { InstructorsPage } from '@/features/homepage/feature-page'
import { HomePage } from '@/features/homepage/home-page'

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/features', element: <InstructorsPage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/forgot-password', element: <ForgotPasswordPage /> },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
