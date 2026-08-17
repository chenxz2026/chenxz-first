import { request } from '@/utils/request'

//电台详情
export const getDjDetailApi = (rid: number) => {
  return request({
    url: '/dj/detail',
    method: 'get',
    params: { rid }
  })
}

//当前电台节目
/* 
说明 : 登录后调用此接口 , 传入rid, 
可查看对应电台的电台节目以及对应的 id, 需要 注意的是这个接口返回的 mp3Url 已经无效 ,
都为 null, 但是通过调用 /song/url 这 个接口 , 
传入节目 mainTrackId 仍然能获取到节目音频 , 
如 /song/url?id=478446370 获取代 码时间的一个节目的音频
*/
interface GetDjCurrentProgramApiType {
  rid: number
  limit?: number
  offset?: number
  asc?: boolean
}
export const getDjCurrentProgramApi = (params: GetDjCurrentProgramApiType) => {
  return request({
    url: '/dj/program',
    method: 'get',
    params
  })
}

//电台分类
export const getDjCategoryApi = () => {
  return request({
    url: '/dj/catelist',
    method: 'get'
  })
}

//推荐节目
export const getDjRecommendProgramApi = () => {
  return request({
    url: '/program/recommend',
    method: 'get'
  })
}

//获取类别热门电台
interface GetCategoryLististDjType {
  offset?: number
  limit?: number
  cateId: number
}
export const getCategoryDjListApi = (params: GetCategoryLististDjType) => {
  return request({
    url: '/dj/radio/hot',
    method: 'get',
    params,
    _fullLoading: true
  })
}
// 电台分类推荐
export function getDjCateRecommendApi(type: number) {
  return request({
    url: '/dj/recommend/type',
    method: 'get',
    params: {
      type
    }
  })
}
