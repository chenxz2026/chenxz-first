<script setup>
import { formatCount, formatDayTime } from '@/utils/index'
import {
  getVideoUrlApi,
  getVideoDetailApi,
  getMvUrlApi,
  getMvDetailApi
} from '@/api/mv'
import SvgIcon from '@/components/SvgIcon/svgIcon.vue'
import { useRouter, useRoute } from 'vue-router'
import { ref } from 'vue'

const router = useRouter()
const route = useRoute()

const videoRef = ref(null)
const videoUrl = ref('')

//1.返回
const handleBack = () => {
  if (window.history.state && window.history.state.back) {
    router.back()
  } else {
    router.push('/mv')
  }
}

//2.获取video/mv Url
const getVideoUrl = async () => {
  if (!route.query.type) {
    getVideoUrlApi(String(route.query.id)).then((res) => {
      videoUrl.value = res.data.urls[0].url
    })
  } else {
    getMvUrlApi(Number(route.query.id)).then((res) => {
      videoUrl.value = res.data.data.url
    })
  }
}
getVideoUrl()

//3.获取video/mv info
const videoInfo = ref([])
const getVideoDetail = async () => {
  if (!route.query.type) {
    getVideoDetailApi(String(route.query.id)).then((res) => {
      videoInfo.value = res.data
    })
  } else {
    getMvDetailApi(Number(route.query.id)).then((res) => {
      videoInfo.value = res.data.data
      console.log(videoInfo.value)
    })
  }
}
getVideoDetail()

//4.likeVideo subscribeVideo
const likeVideo = () => {}
const subscribeVideo = () => {}

//5.热评
</script>

<template>
  <div class="mv-detail">
    <div class="play-info">
      <div @click="handleBack" class="title">
        <SvgIcon name="left"></SvgIcon>
        {{ route.query.type ? 'MV' : '视频' }}详情
      </div>

      <video
        :src="videoUrl"
        width="620px"
        height="352px"
        ref="videoRef"
        autoplay
        controls
      ></video>

      <div class="artist">
        <img :src="videoInfo?.cover" />
        <a href="">{{ videoInfo.artistName || videoInfo.creator?.nickname }}</a>
        <span
          style="
            color: rgb(236, 65, 65);
            background-color: rgb(52, 44, 43);
            font-size: 14px;
            display: flex;
            align-items: center;
          "
          class="follow"
          ><svg-icon style="font-size: 24px" name="plus"></svg-icon>关注
        </span>
      </div>

      <div class="info">
        <h2>{{ videoInfo.name || videoInfo.title }}</h2>
        <div class="timer">
          <span class="publish">
            发布: {{ formatDayTime(videoInfo.publishTime) }}
          </span>
          <span class="playcount"
            >播放: {{ formatCount(videoInfo.playCount) }}</span
          >
        </div>
      </div>

      <section class="action-btns flex mt-15px items-center">
        <div
          @click="likeVideo"
          style="border: 1px solid rgb(75, 75, 75); font-size: 14px"
          class="cursor-pointer flex items-center px-20px py-6px rounded-2xl mr-10px"
        >
          <svg-icon class="mr-3px" name="dianzan"></svg-icon> 赞({{
            videoInfo.praisedCount || 0
          }})
        </div>
        <div
          @click="subscribeVideo"
          style="border: 1px solid rgb(75, 75, 75); font-size: 14px"
          class="cursor-pointer flex items-center px-20px py-6px rounded-2xl mr-10px"
        >
          <svg-icon class="mr-3px" name="collect"></svg-icon>收藏({{
            videoInfo.subscribeCount || videoInfo.subCount
          }})
        </div>
        <div
          style="border: 1px solid rgb(75, 75, 75); font-size: 14px"
          class="cursor-pointer flex items-center px-20px py-6px rounded-2xl mr-10px"
        >
          <svg-icon class="mr-3px" name="share"></svg-icon>分享({{
            videoInfo.shareCount
          }})
        </div>
      </section>

      <!-- 
      评论
       1.点赞, 订阅
       2.翻页 slot  emit等操作
      -->
    </div>
  </div>
</template>

<style scoped lang="scss">
.mv-detail {
  padding: 0px 25px;
  .play-info {
    width: 620px;
    .title {
      display: flex;
      align-items: center;
      gap: 3px;
      font-weight: 400;
      cursor: pointer;
      font-size: 1rem;
      line-height: 40px;
      height: 40px;
      margin-bottom: 15px;
    }
    .artist {
      margin-top: 15px;
      display: flex;
      align-items: center;
      margin-bottom: 15px;
      img {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        margin-right: 10px;
      }
      a {
        flex: 1;
        font-size: 16px;
        font-weight: 500;
        color: var(--v-m-text-color);
        text-decoration: none;
      }
      span {
        padding: 3px 15px;
        border-radius: 1rem;
      }
    }
    .info {
      margin-top: 20px;
      h2 {
        padding: 0;
        margin-bottom: 10px;
      }
      .timer {
        color: var(--v-m-text-dark-color);
        font-size: 14px;
        margin-bottom: 10px;
        .publish {
          margin-right: 30px;
        }
      }
    }
  }
}
</style>
