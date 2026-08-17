import { request } from '@/utils/request'

//1.获得banner列表
export const getBannerApi = () => {
  return request.get('/banner')
}

//2.推荐歌单
export const getDaylyRecommendPlaylistApi = () => {
  return request.get('/recommend/resource')
}

//3.热门播客
export const getHotPodcastsApi = () => {
  return request.get('/personalized/djprogram')
}

//4.听见好书
export const getBooksApi = () => {
  return request.get('/dj/recommend/type?type=10001')
}

//5.独家放送
export const getExclusiveApi = () => {
  return request.get('/personalized/privatecontent')
}

//6.新歌
export const getNewSongsApi = () => {
  return request.get('/personalized/newsong?limit=24')
}

//7.主题
export const getTopicApi = () => {
  return request.get('/dj/hot', {
    params: {
      limit: 6
    }
  })
}

//8.MV
export const getMvApi = () => {
  return request.get('/personalized/mv')
}
