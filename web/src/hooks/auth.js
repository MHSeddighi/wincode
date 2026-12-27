import { useCallback } from 'react'

import { useQuery } from '@tanstack/react-query'

import client from '@/libs/api'

export function useProfile() {
  const profileQuery = useQuery({
    // enabled: false,
    queryKey: ['profile'],
    queryFn: async () => {
      const res = await client.get('/auth/profile')

      return res.data
    }
  })

  const can = useCallback(
    (action, object) => {
      const permissions = profileQuery.data?.permissions ?? []

      return permissions.includes(`${action}_${object}`)
    },
    [profileQuery.data?.permissions]
  )

  return {
    user: profileQuery.data,
    can
  }
}


