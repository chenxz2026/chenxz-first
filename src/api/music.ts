import { request } from '@/utils/request'

// 获取音乐url
interface GetMusicUrl {
  id: string | number
  level?: any
}
export const getMusicUrlApi = (params: GetMusicUrl) => {
  return request({
    url: '/song/url/v1',
    method: 'get',
    params
  })
}
export const getMusicUrlOldApi = (params: GetMusicUrl) => {
  return request({
    url: '/song/url',
    method: 'get',
    params
  })
}

// 获取歌曲详情
export function getMusicDetailApi(ids: string | number) {
  return request({
    url: '/song/detail',
    method: 'get',
    params: {
      ids
    }
  })
}

// 新歌速递
export const getNewMusicsApi = (type) => {
  return request({
    url: '/top/song',
    method: 'get',
    params: {
      type
    },
    _fullLoading: true
  })
}

// 私人FM
export const getPrivateFmAPi = () => {
  return request({
    url: '/personal_fm',
    method: 'get',
    _fullLoading: true
  })
}

// 歌词
export const getMusicLyricsApi = (id: number) => {
  return request({
    url: '/lyric',
    method: 'get',
    params: {
      id
    },
    _fullLoading: true
  })
}
