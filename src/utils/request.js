import axios from 'axios'
const request = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000
})

// 请求拦截器携带token
request.interceptors.request.use(config=>{
  config.headers.Authorization = localStorage.getItem('token')
  return config
})

export default request