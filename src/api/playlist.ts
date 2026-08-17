import { request } from '@/utils/request'

// 获取歌单所有歌曲
interface GetPlaylistMusic {
  id: number | string
  limit?: number
  offset?: number
}
export const getPlaylistMusicApi = (params: GetPlaylistMusic) => {
  return request({
    url: '/playlist/track/all',
    method: 'get',
    params
  })
}

// 歌单详情
export const getPlaylistDetailApi = (id) => {
  return request({
    url: '/playlist/detail',
    method: 'get',
    params: {
      id
    }
  })
}

//精品歌单
export const getQualityPlaylistApi = (limit: number, before?: number) => {
  return request({
    url: '/top/playlist/highquality',
    method: 'get',
    params: {
      limit,
      before
    },
    _fullLoading: true
  })
}

//完整歌单分类
export const getPlaylistCategoryApi = () => {
  return request({
    url: '/playlist/catlist',
    method: 'get'
  })
}

//歌单热门分类
export const getHotPlaylistCategoryApi = () => {
  return request({
    url: '/playlist/hot',
    method: 'get'
  })
}

//获取歌单
// order?: 'new' | 'hot'
// cat?: string
// limit?: number
// offset?: number
export const getPlaylistApi = (params: any) => {
  return request({
    url: '/top/playlist',
    method: 'get',
    params
  })
}

//获取歌单订阅者  id: string | number offset: number limit: number
export const getPlaylistLoverApi = (params) => {
  return request({
    url: '/playlist/subscribers',
    method: 'get',
    params
  })
}

export const getMusicRanksApi = () => {
  return request({
    url: '/toplist',
    method: 'get',
    _fullLoading: true
  })
}

// 新碟上架
export type AlbumArea = 'ALL' | 'ZH' | 'EA' | 'KR' | 'JP'
interface GetNewAlbumType {
  type: 'new' | 'hot'
  area: AlbumArea
  offset: number
  limit: number
}
export const getNewAlbumApi = (params: GetNewAlbumType) => {
  return request({
    url: '/top/album',
    method: 'get',
    params,
    _fullLoading: true
  })
}

// 用户歌单
interface GetUserPlaylist {
  uid: number
  limit?: number
  offset?: number
}
export function getUserPlaylistApi(params: GetUserPlaylist) {
  return request({
    url: '/user/playlist',
    method: 'get',
    params,
    _fullLoading: true
  })
}
