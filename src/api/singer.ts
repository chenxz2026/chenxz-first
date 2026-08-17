import { request } from '@/utils/request'

interface GetSingerListType {
  limit: number
  offset?: number
  type: string
  area: string
  initial: string
}
export const getSingerListApi = (params: GetSingerListType) => {
  return request({
    url: '/artist/list',
    method: 'get',
    params,
    _fullLoading: true
  })
}
