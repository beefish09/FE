import { useEffect, useState } from 'react'

import { systemService } from '@/features/home/services/system.service'
import type { HealthStatus } from '@/features/home/types/system'

type HealthCheckState = {
  data: HealthStatus | null
  isLoading: boolean
  error: string | null
}

const initialState: HealthCheckState = {
  data: null,
  isLoading: true,
  error: null,
}

export function useHealthCheck() {
  const [state, setState] = useState<HealthCheckState>(initialState)

  useEffect(() => {
    let isMounted = true

    async function loadHealthStatus() {
      try {
        const data = await systemService.getHealthStatus()

        if (!isMounted) {
          return
        }

        setState({
          data,
          isLoading: false,
          error: null,
        })
      } catch (error) {
        if (!isMounted) {
          return
        }

        const message =
          error instanceof Error
            ? error.message
            : 'An unexpected error occurred while checking the API.'

        setState({
          data: null,
          isLoading: false,
          error: message,
        })
      }
    }

    loadHealthStatus()

    return () => {
      isMounted = false
    }
  }, [])

  return state
}
