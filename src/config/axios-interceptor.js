import axios from 'axios'
import Toast from './alert/alert'

window.Aos = axios
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL
console.log('API_v1', axios.defaults.baseURL, import.meta.env)

axios.interceptors.request.use(
  function (config) {
    const token = localStorage.getItem('access_token')
    config.headers['x-api-key'] = 'anE4ser6h1vIc2pM22weB02t02A2ipA8'
    config.headers['Access-Control-Allow-Origin'] = '*'
    config.headers['accept-language'] = localStorage.getItem('selectedLang')
      ? localStorage.getItem('selectedLang').toLocaleLowerCase()
      : 'ko'
    if (token) {
      // config.headers.token = `${token}`;
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  function (err) {
    return Promise.reject(err)
  }
)

// Token expire redirection
axios.interceptors.response.use(
  (response) => {
    return response
  },
  async function (error) {
    if (error.response.status === 403) {
      const originalRequest = error.config
      Toast.fire({ title: 'Session Expired' })
      window.location.href = '/login'
      localStorage.clear()
      return axios(originalRequest)
    }
    return Promise.reject(error)
  }
)

// API Version V2 용
const baseUrl2 = import.meta.env.VITE_API_V2_BASE_URL
console.log('API_v2: ', baseUrl2, import.meta.env)
export const axiosV2 = axios.create({
  baseURL: baseUrl2
  //withCredentials: true
})
// 인터셉터 설정 (no reponse)
export const axios_v2 = () => {
  axiosV2.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token')
    config.headers['x-api-key'] = 'anE4ser6h1vIc2pM22weB02t02A2ipA8'
    config.headers['Access-Control-Allow-Origin'] = '*'
    config.headers['accept-language'] = localStorage.getItem('selectedLang')
      ? localStorage.getItem('selectedLang').toLocaleLowerCase()
      : 'ko'
    if (token) {
      // config.headers.token = `${token}`;
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })
}
