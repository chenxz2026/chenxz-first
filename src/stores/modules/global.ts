import { defineStore } from 'pinia'
import { getPlaylistMusicApi } from '@/api/playlist'
import { getMusicUrlApi } from '@/api/music'
import { ref } from 'vue'
import { getRandomInt } from '@/utils'
import { ElMessage } from 'element-plus'

export const useGlobalStore = defineStore(
  'global',
  () => {
    //Audio实例, play pause src volume duration currentTime loop muted
    const appAudio = new Audio()
    const isPlay = ref(false)

    //播放完成后干什么 以及暂停和播放
    appAudio.onended = () => {
      nextPlay()
    }
    const audioPlay = () => {
      isPlay.value = true
      appAudio.play()
    }
    const audioPause = () => {
      isPlay.value = false
      appAudio.pause()
    }

    //1.播放音乐相关
    const curMusicId = ref()
    const curMusicUrl = ref('')
    const curMusicLevel = ref('standard')
    const setAudioUrlAndId = (url: string, id) => {
      //主要是这里需要赋值一下url
      appAudio.src = url
      curMusicUrl.value = url
      curMusicId.value = id
    }

    //2.播放列表相关
    const curPlaylistId = ref()
    const curPlaylist = ref([])
    const curPlaylistOrder = ref('order') //播放状态
    const setCurPlaylist = async (val) => {
      if (Array.isArray(val)) {
        curPlaylist.value = val
      } else if (typeof val === 'string' || typeof val === 'number') {
        curPlaylistId.value = val
        curPlaylist.value = await getCurrentPlaylist()
        const url = await getCurrentMusicUrl(curPlaylist.value[0].id)
        setAudioUrlAndId(url, curPlaylist.value[0].id)
        audioPlay()
      }
    }

    //3.播放上一首
    const prevPlay = async () => {
      if (curPlaylistOrder.value === 'list') {
        const index = curPlaylist.value.findIndex(
          (item) => item.id === curMusicId.value
        )
        const cIndex = index === 0 ? curPlaylist.value.length - 1 : index - 1
        const musicId = curPlaylist.value[cIndex].id
        const url = await getCurrentMusicUrl(musicId)
        setAudioUrlAndId(url, musicId)
        audioPlay()
      } else if (curPlaylistOrder.value === 'single') {
        const url = await getCurrentMusicUrl(curMusicId.value)
        setAudioUrlAndId(url, curMusicId.value)
        audioPlay()
      } else if (curPlaylistOrder.value === 'order') {
        const index = curPlaylist.value.findIndex((item) => {
          return item.id === curMusicId.value
        })
        let cIndex
        if (index !== 0) {
          cIndex = index - 1
          const musicId = curPlaylist.value[cIndex].id
          const url = await getCurrentMusicUrl(curPlaylist.value[cIndex].id)
          setAudioUrlAndId(url, musicId)
          audioPlay()
        } else {
          audioPause()
        }
      } else if (curPlaylistOrder.value === 'random') {
        const cIndex = getRandomInt(0, curPlaylist.value.length - 1)
        const musicId = curPlaylist.value[cIndex].id
        const url = await getCurrentMusicUrl(musicId)
        setAudioUrlAndId(url, musicId)
        audioPlay()
      }
    }

    //4.播放下一首
    const nextPlay = async () => {
      if (curPlaylistOrder.value === 'list') {
        const index = curPlaylist.value.findIndex(
          (item) => item.id === curMusicId.value
        )
        const cIndex = index < curPlaylist.value.length - 1 ? index + 1 : 0
        const musicId = curPlaylist.value[cIndex].id
        const url = await getCurrentMusicUrl(musicId)
        setAudioUrlAndId(url, musicId)
        audioPlay()
      } else if (curPlaylistOrder.value === 'single') {
        const url = await getCurrentMusicUrl(curMusicId.value)
        setAudioUrlAndId(url, curMusicId.value)
        audioPlay()
      } else if (curPlaylistOrder.value === 'order') {
        const index = curPlaylist.value.findIndex((item) => {
          return item.id === curMusicId.value
        })
        let cIndex
        if (index < curPlaylist.value.length - 1) {
          cIndex = index + 1
          const musicId = curPlaylist.value[cIndex].id
          const url = await getCurrentMusicUrl(curPlaylist.value[cIndex].id)
          setAudioUrlAndId(url, musicId)
          audioPlay()
        } else {
          audioPause()
        }
      } else if (curPlaylistOrder.value === 'random') {
        const cIndex = getRandomInt(0, curPlaylist.value.length - 1)
        const musicId = curPlaylist.value[cIndex].id
        const url = await getCurrentMusicUrl(musicId)
        setAudioUrlAndId(url, musicId)
        audioPlay()
      }
    }

    return {
      appAudio,
      isPlay,
      curMusicId,
      curMusicUrl,
      curMusicLevel,
      curPlaylistId,
      curPlaylist,
      curPlaylistOrder,
      audioPlay,
      audioPause,
      setAudioUrlAndId,
      setCurPlaylist,
      prevPlay,
      nextPlay
    }
  },
  {
    persist: true
  }
)

// 获取当前播放列表
async function getCurrentPlaylist() {
  const data = await getPlaylistMusicApi({
    id: useGlobalStore().curPlaylistId
  }).catch(() => {
    ElMessage.error('出错啦!')
  })
  const res = data?.data.songs
  return res
}
// 获取当前播放音乐的url
async function getCurrentMusicUrl(id: number) {
  const data = await getMusicUrlApi({
    id,
    level: useGlobalStore().curMusicLevel
  }).catch(() => {
    ElMessage.error('出错啦!')
  })
  const res = data?.data.data[0].url
  return res
}
