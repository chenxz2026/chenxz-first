import { request } from '@/utils/request'

//退出登录
export const logoutApi = () => {
  return request({
    url: '/logout',
    method: 'post'
  })
}
//1.生成二维码key
export const createQRKeyApi = () => {
  return request({
    url: '/login/qr/key',
    method: 'post'
  })
}
//2.生成登录二维码
export const createQRCodeApi = (key: string) => {
  return request({
    url: '/login/qr/create',
    method: 'post',
    data: {
      key
    }
  })
}
//3.检查二维码状态
export const checkQRCodeStatusApi = (key: string) => {
  return request({
    url: '/login/qr/check',
    method: 'post',
    data: {
      key
    }
  })
}

//4.登录成功
export const getLoginStatusApi = (cookie: string) => {
  return request({
    url: '/login/status',
    method: 'post',
    data: {
      cookie
    }
  })
}
