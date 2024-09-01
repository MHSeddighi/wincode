import { useEffect, useState } from 'react'

function getParams() {
  const url = new URL(window.location.href)

  return Object.fromEntries(url.searchParams.entries())
}

function setParams(params) {
  const url = new URL(window.location.href)

  url.search = new URLSearchParams(params)
  window.history.replaceState(null, '', url.toString())
}

export default function useQueryParams(defaults) {
  const [params, setParamsS] = useState({ ...defaults, ...getParams() })

  useEffect(() => {
    setParams(params)
  }, [params])

  return [params, setParamsS]
}
