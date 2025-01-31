import { useEffect, useState } from 'react'

function getParams() {
  if (typeof window !== 'undefined') {
    const url = new URL(window.location.href)

    return Object.fromEntries(url.searchParams.entries())
  }

  return {}
}

function setParams(params) {
  if (typeof window !== 'undefined') {
    const url = new URL(window.location.href)

    url.search = new URLSearchParams(params)
    window.history.replaceState(null, '', url.toString())
  }
}

export default function useQueryParams(defaults) {
  const [params, setParamsS] = useState({ ...defaults, ...getParams() })

  useEffect(() => {
    setParams(params)
  }, [params])

  return [params, setParamsS]
}
