import axios from 'axios'

import { v4 as uuidv4 } from 'uuid'

import { getAccessToken } from './auth'

const client = axios.create({
  baseURL: '/api'
})

client.interceptors.request.use(
  config => {
    if (!config.headers['X-Request-Id']) {
      config.headers['X-Request-Id'] = uuidv4()
    }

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
