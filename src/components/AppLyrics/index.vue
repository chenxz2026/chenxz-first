<script setup>
import { formatAr } from '@/utils/index'
import { minToSecond } from '@/utils/timeFormat'
import { getMusicLyricsApi, getMusicDetailApi } from '@/api/music'
import { ref, watch } from 'vue'
import { useGlobalStore } from '@/stores/modules/global'

const globalStore = useGlobalStore()
const props = defineProps({
  id: {
    type: Number,
    default: 0
  }
})

//1.获取歌词
const lyrics = ref([])
const getMusicLyrics = async () => {
  const res = await getMusicLyricsApi(Number(props.id))
  const arr = res.data.lrc.lyric.split('\n')
  arr.pop()
  const regex = /\[\d{2}:\d{2}\.\d{2,3}\]/g
  arr.forEach((item) => {
    const matches = item.match(regex)
    if (item.replace(regex, '').trim()) {
      const minStr = matches
        ? matches[0].replace(/^\[|\]$/g, '').replace(/[:.]\d+$/, '')
        : '00:00'
      lyrics.value.push({
        time: minToSecond(minStr),
        text: item.replace(regex, '').trim()
      })
    }
  })
  lyrics.value.forEach((item, index) => {
    item.index = index
  })
  /* index: 34
text: "才知道什么要割舍"
time: 222 */
  console.log(lyrics.value)
}
getMusicLyrics()

//2. 歌曲信息
const musicDetail = ref({})
const getMusicDetail = async () => {
  const res = await getMusicDetailApi(Number(props.id))
  musicDetail.value = res.data.songs[0]
}
getMusicDetail()

//3.歌词跳动
const currentIndex = ref(0)
const currentTime = ref(0)
const lyricsRef = ref()
const timer = ref()

globalStore.$subscribe(() => {
  if (globalStore.curMusicId === props.id) {
    clearInterval(timer.value)
    if (globalStore.isPlay) {
      timer.value = setInterval(() => {
        currentTime.value = Number(globalStore.appAudio.currentTime.toFixed(0))
      }, 1000)
    }
  }
})

watch(currentTime, (newTime) => {
  for (let i = 0; i < lyrics.value.length; i++) {
    if (newTime === lyrics.value[i].time) {
      currentIndex.value = i
    }
  }

  lyricsRef.value.style.transform = `translateY(${100 - 44 * currentIndex.value}px)`
})
</script>

<template>
  <div class="app-lyrics" v-if="Object.keys(musicDetail).length > 0">
    <h2>{{ musicDetail?.name }}</h2>
    <div class="info">
      <p>专辑: {{ musicDetail?.al?.name }}</p>
      <p>歌手: {{ formatAr(musicDetail?.ar) }}</p>
    </div>

    <div class="lyrics">
      <ul ref="lyricsRef">
        <li
          v-for="(lyric, index) in lyrics"
          :key="index"
          :class="{ 'active-lyric': currentIndex === index }"
        >
          {{ lyric.text }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.app-lyrics {
  .info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    line-height: 13px;
    p {
      width: 45%;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      margin: 0;
      color: #a9a9a9;
    }
  }

  .lyrics {
    margin-top: 20px;
    height: 400px;
    overflow: auto;
    ul {
      li {
        --un-text-opacity: 1;
        color: rgba(96, 96, 96, var(--un-text-opacity));
        line-height: 24px;
        font-size: 14px;
        padding: 10px 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;

        &.active-lyric {
          color: var(--v-m-text-color) !important;
          font-weight: 600 !important;
        }
      }
    }
  }
}
</style>
