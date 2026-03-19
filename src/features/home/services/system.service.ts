import { apiClient } from '@/services/api-client'
import type { HealthStatus } from '@/features/home/types/system'

async function getHealthStatus(): Promise<HealthStatus> {
  const baseURL = import.meta.env.VITE_API_BASE_URL

  if (!baseURL) {
    return {
      message: 'Set VITE_API_BASE_URL to enable backend requests.',
      source: 'frontend',
    }
  }

  const response = await apiClient.get<HealthStatus>('/health')
  return response.data
}

export const systemService = {
  getHealthStatus,
}
