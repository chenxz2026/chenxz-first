import { request } from '@/utils/request'

// 0: 歌曲 1: mv  2: 歌单 3: 专辑 4: 电台 5: 视频 6: 动态
// export type CType = 0 | 1 | 2 | 3 | 4 | 5 | 6
// 必选
// id : 资源 id, 如歌曲 id,mv id
// type: 数字 , 资源类型 , 对应歌曲 , mv, 专辑 , 歌单 , 电台, 视频对应以下类型
// 可选
// pageNo:分页参数,第 N 页,默认为 1
// pageSize:分页参数,每页多少条数据,默认 20
// sortType: 排序方式, 1:按推荐排序, 2:按热度排序, 3:按时间排序
// cursor: 当sortType为 3 时且页数不是第一页时需传入,值为上一条数据的 time
// }

//1.获取评论
export function getCommentApi(data: any) {
  return request({
    url: '/comment/new',
    method: 'post',
    data
  })
}

//2.获取热门评论
// id : 资源 id
// type: 数字 , 资源类型 , 对应歌曲 , mv, 专辑 , 歌单 , 电台, 视频对应以下类型
// 可选参数 :
// limit: 取出评论数量 , 默认为 2
// offset: 偏移数量 , 用于分页 , 如 :( 评论页数 -1)*20, 其中 20 为 limit 的值
// before: 分页参数,取上一页最后一项的 time 获取下一页数据(获取超过 5000 条评论的时候需要用到)
export function getHotCommentApi(data: any) {
  return request({
    url: '/comment/hot',
    method: 'post',
    data
  })
}

// 0: 歌曲 1: mv  2: 歌单 3: 专辑 4: 电台 5: 视频 6: 动态
export type CType = 0 | 1 | 2 | 3 | 4 | 5 | 6
interface CommentType {
  // 1 发送, 2 回复
  t: 1 | 2
  type: CType
  id: number | string
  content: string
  commentId?: number | string
}
export function submitCommentApi(data: CommentType) {
  return request({
    url: '/comment',
    method: 'post',
    data
  })
}

// 歌曲评论
interface GetMusicCommentParams {
  id: number
  limit?: number
  offset?: number
  before?: number
}
export function getMusicCommentApi(params: GetMusicCommentParams) {
  return request({
    url: '/comment/music',
    method: 'get',
    params
  })
}

// 评论点赞
interface likeCommentType {
  id: number | string
  cid: number
  // 1点赞 0取消点赞
  t: 1 | 0
  type: CType
}
export function likeCommentApi(data: likeCommentType) {
  return request({
    url: '/comment/like',
    method: 'post',
    data
  })
}

// 歌单评论
// 收藏者
interface GetPlaylist {
  id: string | number
  offset: number
  limit: number
}
export function getPlaylistCommentsApi(params: GetPlaylist) {
  return request({
    url: '/comment/playlist',
    method: 'get',
    params
  })
}
