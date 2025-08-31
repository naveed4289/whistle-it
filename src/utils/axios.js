
import axios from 'axios'
import { ref } from 'vue'


export const isLoading = ref(false)


const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.example.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})


api.interceptors.request.use(
  (config) => {
    isLoading.value = true  

    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    isLoading.value = false
    return Promise.reject(error)
  }
)


api.interceptors.response.use(
  (response) => {
    isLoading.value = false
    return response
  },
  async (error) => {
    isLoading.value = false

    if (!error.response) {
      // Network error
      console.error('Network error or server is down')
      return Promise.reject(error)
    }

    const { status, data } = error.response


    if (status === 401) {

      localStorage.removeItem('authToken')
      window.location.href = '/login'
    }

    if (data?.message) {
      console.error(data.message)
    } else {
      console.error('API Error')
    }

    return Promise.reject(error)
  }
)


export const createCancelToken = () => {
  const controller = new AbortController()
  return controller
}

// ✅ Wrapper functions
export const get = async (url, params = {}, options = {}) => {
  return api.get(url, { params, ...options })
}

export const post = async (url, data = {}, options = {}) => {
  return api.post(url, data, options)
}

export const put = async (url, data = {}, options = {}) => {
  return api.put(url, data, options)
}

export const del = async (url, options = {}) => {
  return api.delete(url, options)
}


export default api
