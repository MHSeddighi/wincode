import axios from 'axios'

import { getAccessToken } from './auth'

const client = axios.create({
  baseURL: '/api'
})

client.interceptors.request.use(
  config => {
    const token = getAccessToken()

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  error => {
    return Promise.reject(error)
  }
)

export default client
