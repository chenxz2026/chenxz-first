import axios from 'axios'
import { FullLoading } from './loading'
import { ElMessage } from 'element-plus'

// 扩展 AxiosRequestConfig 类型定义，支持 _fullLoading 自定义配置
declare module 'axios' {
  export interface AxiosRequestConfig {
    _fullLoading?: boolean
  }
}

const fullLoading = new FullLoading()

function createInstance() {
  // 1. 将基础配置直接写入 axios.create
  const instance = axios.create({
    baseURL: '/api', // 统一的基础前缀，无论是 request() 还是 request.get() 都能吃到
    timeout: 15000,
    withCredentials: true, // 允许携带 cookie
    headers: {}
  })

  // 2. 请求拦截器
  instance.interceptors.request.use(
    (config) => {
      // 如果配置了 _fullLoading，开启全局加载动画
      if (config._fullLoading) {
        fullLoading.startLoading()
      }

      // 给 POST 请求自动拼上时间戳防缓存
      if (config.method?.toLowerCase() === 'post') {
        const nowStamp = new Date().getTime()
        config.url = config.url
          ? `${config.url}?t=${nowStamp}`
          : `?t=${nowStamp}`
      }
      return config
    },
    (error) => {
      return Promise.reject(error)
    }
  )

  // 3. 响应拦截器
  instance.interceptors.response.use(
    (response) => {
      // 请求成功后关闭 loading
      if (response.config?._fullLoading) {
        fullLoading.endLoading()
      }
      return response
    },
    (error) => {
      // 请求失败后关闭 loading
      if (error.config?._fullLoading) {
        fullLoading.endLoading()
      }
      // 提示报错信息
      const errorMsg =
        error.response?.data?.msg || error.message || '网络请求失败'
      ElMessage.info(errorMsg)

      return Promise.reject(error)
    }
  )

  return instance
}

// 4. 导出 request 实例，断言为 any 彻底屏蔽 TS 对 Axios 方法重载的类型报错
export const request = createInstance() as any
