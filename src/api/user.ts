import { request } from '@/utils/request'

//1.获取用户歌单

//2.获取用户动态
export function getUserEventApi(uid: number) {
  return request({
    url: '/user/event',
    method: 'get',
    params: {
      uid
    }
  })
}

//3.获取用户关注
export function getUserFollowsApi(uid: number) {
  return request({
    url: '/user/follows',
    method: 'get',
    params: {
      uid
    }
  })
}

//4.获取用户粉丝
export function getUserFansApi(uid: number) {
  return request({
    url: '/user/followeds',
    method: 'get',
    params: {
      uid
    }
  })
}

//5.登录状态
export const loginStatusApi = () => {
  return request({
    url: '/login/status',
    method: 'get'
  })
}

// 用户详情
export function getUserDetailApi(uid: number) {
  return request({
    url: '/user/detail',
    method: 'get',
    params: {
      uid
    }
  })
}
