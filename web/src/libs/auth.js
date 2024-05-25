import Cookies from 'universal-cookie'

const cookies = new Cookies()

export function storeToken({ access, refresh }) {
  cookies.set('access', access, { path: '/' })
  cookies.set('refresh', refresh, { path: '/' })
}

export function getAccessToken() {
  return cookies.get('access')
}

export function getRefreshToken() {
  return cookies.get('refresh')
}

export function removeToken() {
  cookies.remove('access')
  cookies.remove('refresh')
}
