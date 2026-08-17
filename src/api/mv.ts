import { request } from '@/utils/request'

// 1.最新mv
interface GetNewMvParams {
  limit: number
  area?: string
}
export const getNewMvApi = (params: GetNewMvParams) => {
  return request({
    url: '/mv/first',
    method: 'GET',
    params
  })
}

// 2.分类mv
interface GetMvByOrderData {
  offset?: number
  limit?: number
  order: string
  area?: string
  type?: string
}
export function getMvByOrderApi(params: GetMvByOrderData) {
  return request({
    url: '/mv/all',
    method: 'get',
    params
  })
}

//3.网易出品mv
export const getOfficialMvApi = () => {
  return request({
    url: '/mv/exclusive/rcmd',
    method: 'get',
    params: {
      limit: 6
    }
  })
}

//4.获取视频url
export const getVideoUrlApi = (id: string) => {
  return request({
    url: '/video/url',
    method: 'get',
    params: {
      id
    }
  })
}

//5.获取视频详情
export const getVideoDetailApi = (id: string) => {
  return request({
    url: '/video/detail',
    method: 'get',
    params: {
      id
    }
  })
}

//6.获取mv url
export const getMvUrlApi = (id: number) => {
  return request({
    url: '/mv/url',
    method: 'get',
    params: {
      id
    }
  })
}

//7.获取mv 详情
export const getMvDetailApi = (mvid: number | string) => {
  return request({
    url: '/mv/detail',
    method: 'get',
    params: {
      mvid
    }
  })
}

//8.rank mv
interface GetMvByRankParams {
  limit: number
  area?: string
  offset?: number
}
export const getMvByRankApi = (params: GetMvByRankParams) => {
  return request({
    url: '/top/mv',
    method: 'get',
    params,
    _fullLoading: true
  })
}
