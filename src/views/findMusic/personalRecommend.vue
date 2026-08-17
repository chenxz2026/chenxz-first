<script setup>
import Mv from './personalRecommend/mv.vue'
import Topic from './personalRecommend/topic.vue'
import NewSongs from './personalRecommend/newSongs.vue'
import Exclusive from './personalRecommend/exclusive.vue'
import Books from './personalRecommend/books.vue'
import HotPodcasts from '@/views/findMusic/personalRecommend/hotPodcasts.vue'
import SongList from '@/views/findMusic/personalRecommend/songList.vue'
import SubTitle from '@/components/SubTitle/subTitle.vue'
import {
  getMvApi,
  getTopicApi,
  getNewSongsApi,
  getExclusiveApi,
  getBooksApi,
  getHotPodcastsApi,
  getDaylyRecommendPlaylistApi,
  getBannerApi
} from '@/api/personalRecommend'
import { ref } from 'vue'

// 1.banner图
const banner = ref([])
const getBanner = async () => {
  const res = await getBannerApi()
  banner.value = res.data.banners
}
getBanner()

//2.推荐歌单
const dailyRecommendPlaylist = ref([])
const getDaylyRecommendPlaylist = async () => {
  const res = await getDaylyRecommendPlaylistApi()
  dailyRecommendPlaylist.value = res.data.recommend.map((item) => ({
    ...item,
    path: '/playlist-detail'
  }))
}
getDaylyRecommendPlaylist()

//3.热门播客
const hotPodcasts = ref([])
const getHotPodcasts = async () => {
  const res = await getHotPodcastsApi()
  hotPodcasts.value = res.data.result
}
getHotPodcasts()

//4.听见好书
const books = ref([])
const getBooks = async () => {
  const res = await getBooksApi()
  books.value = res.data.djRadios
}

//5.独家派送
const exclusive = ref([])
getBooks()
const getExclusive = async () => {
  const res = await getExclusiveApi()
  exclusive.value = res.data.result
}
getExclusive()

//6.最新音乐
const newSongs = ref([])
const getNewSongs = async () => {
  const res = await getNewSongsApi()
  newSongs.value = res.data.result
}
getNewSongs()

//7.主题
const topic = ref([])
const getTopic = async () => {
  const res = await getTopicApi()
  topic.value = res.data.djRadios
}
getTopic()

//8.推荐MV
const mv = ref([])
const getMv = async () => {
  const res = await getMvApi()
  mv.value = res.data.result
}
getMv()
</script>

<template>
  <div class="personal-recommend">
    <!-- 1.轮播图 -->
    <div class="banner">
      <el-carousel :interval="4000" type="card" height="200px">
        <el-carousel-item v-for="item in banner" :key="item.targetId">
          <img :src="item.imageUrl" alt="" />
        </el-carousel-item>
      </el-carousel>
    </div>

    <!-- 2.推荐歌单 -->
    <SubTitle title="推荐歌单"></SubTitle>
    <SongList :songList="dailyRecommendPlaylist"></SongList>

    <!-- 3.热门播客 hotPodcasts -->
    <SubTitle title="热门播客"></SubTitle>
    <HotPodcasts :hotPodcasts="hotPodcasts"></HotPodcasts>

    <!-- 4.听见好书 -->
    <Books :books="books"></Books>

    <!-- 5.独家放送 -->
    <SubTitle title="独家放送"></SubTitle>
    <Exclusive :exclusive="exclusive"></Exclusive>

    <!-- 6.最新音乐 -->
    <SubTitle title="最新音乐"></SubTitle>
    <NewSongs :newSongs="newSongs"></NewSongs>

    <!-- 7.主题播客-->
    <SubTitle title="主题播客"></SubTitle>
    <Topic :topic="topic"></Topic>

    <!-- 8.推荐MV -->
    <SubTitle title="推荐MV"></SubTitle>
    <Mv :mv="mv"></Mv>
  </div>
</template>

<style scoped lang="scss">
.personal-recommend {
  padding: 25px;
  max-width: 1098px;
  min-width: 765px;
  width: 75vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0 auto;

  .banner {
    width: 100%;
    height: 200px;

    :deep(.el-carousel__item) {
      /* 移除背景色，或者设置为 transparent */
      background-color: transparent;
      border: none;
      border-radius: 0.5em; /* 圆角直接加在容器上 */
      overflow: hidden; /* 裁切超出圆角的内容 */

      img {
        display: block;
        width: 100%;
        height: 100%;
        border-radius: 0.5em;
        object-fit: cover;
        /* 解决部分浏览器缩放卡片时图片边缘锯齿/微小缝隙 */
        outline: 1px solid transparent;
      }
    }

    :deep(.el-carousel__button) {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }
  }
}
</style>
