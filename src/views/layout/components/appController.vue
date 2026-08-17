<script setup>
import { getMusicDetailApi } from '@/api/music'
import { stampToMin } from '@/utils/timeFormat'
import { ref, computed } from 'vue'
import { useGlobalStore } from '@/stores/modules/global'
import SvgIcon from '@/components/SvgIcon/svgIcon.vue'

const globalStore = useGlobalStore()

const timerRef = ref()
const timer = ref()
const currentTime = ref()
const curMusicInfo = ref({
  info: ''
})

const formatAr = (arr) => {
  if (!arr) return ''
  let res = ''
  arr.forEach((item, index) => {
    const l = index === arr.length - 1 ? '' : '/'
    res += item.name + l
  })
  return res
}

//1.全局监视 globalStore
globalStore.$subscribe(() => {
  clearInterval(timer.value)
  getMusicDetailApi(globalStore.curMusicId).then((res) => {
    curMusicInfo.value.info = res.data.songs[0]
    //这里是实现导航条移动 通过currentTime
    timer.value = setInterval(() => {
      currentTime.value =
        Number(globalStore.appAudio.currentTime.toFixed(0)) * 1000
      const w =
        ((currentTime.value / curMusicInfo.value.info.dt) * 100).toFixed(2) +
        '%'
      timerRef.value.style.width = w
    }, 1000)
  })
})

//2.播放或者暂停
const play = () => {
  if (globalStore.curMusicUrl) {
    if (!globalStore.appAudio.paused) {
      globalStore.setAudioUrlAndId(
        globalStore.curMusicUrl,
        globalStore.curMusicId
      )
    }
    globalStore.audioPlay()
  }
}
const pause = () => {
  if (globalStore.curMusicUrl) {
    globalStore.audioPause()
  }
}

//3. 调整音质
// 调整音质
const musicQuality = ref([
  {
    label: '标准音质',
    value: 'standard'
  },
  {
    label: '较高音质',
    value: 'higher'
  },
  {
    label: '极高音质',
    value: 'exhigh'
  },
  {
    label: '无损音质',
    value: 'lossless'
  },
  {
    label: 'Hi-Res音质',
    value: 'hires'
  },
  {
    label: '沉浸环绕声音质',
    value: 'sky'
  },
  {
    label: '高清环绕声音质',
    value: 'jyeffect'
  },
  {
    label: '超清母带音质',
    value: 'jymaster'
  }
])
//当前显示
const musicLevel = computed(() => {
  const level = musicQuality.value.find((item) => {
    return item.value === globalStore.curMusicLevel
  })
  return level
})
//切换逻辑
const shiftMusicQuality = (level) => {
  globalStore.curMusicLevel = level
  if (globalStore.curMusicUrl) {
    globalStore.setAudioUrlAndId(
      globalStore.curMusicUrl,
      globalStore.curMusicId
    )
    globalStore.audioPlay()
  }
}
const popoverRef = ref()
const changePopover = (value) => {
  shiftMusicQuality(value)
  // 🎯 手动关闭 popover
  popoverRef.value?.hide()
}
</script>

<template>
  <div class="app-controller">
    <div class="cover">
      <img
        :src="
          curMusicInfo?.info.al?.picUrl ||
          'https://img1.baidu.com/it/u=950943067,1138707327&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500'
        "
      />
      <div class="music-info">
        <div
          style="font-size: 14px; display: flex; align-items: center"
          class="w-168px svg"
        >
          <span
            class="overflow-hidden whitespace-nowrap text-ellipsis mr-5px"
            >{{ curMusicInfo.info.name || '' }}</span
          >
          <svg-icon
            v-if="curMusicInfo.info.name"
            style="
              font-size: 16px;
              cursor: pointer;
              position: relative;
              /* top: 4px; */
            "
            name="like_outline"
          ></svg-icon>
        </div>
        <div
          class="whitespace-nowrap overflow-hidden text-ellipsis"
          style="font-size: 13px; color: var(--v-m-text-dark-color)"
        >
          {{ formatAr(curMusicInfo.info.ar) }}
        </div>
      </div>
    </div>

    <div class="main">
      <div class="controll-wrapper">
        <!-- 1.播放方式 点击切换下一个-->
        <div class="controll-item">
          <svg-icon
            @click="globalStore.curPlaylistOrder = 'single'"
            v-if="globalStore.curPlaylistOrder === 'order'"
            class="svg"
            style="font-size: 16px"
            name="play_order"
          ></svg-icon>
          <svg-icon
            @click="globalStore.curPlaylistOrder = 'random'"
            v-if="globalStore.curPlaylistOrder === 'single'"
            class="svg"
            style="font-size: 16px"
            name="play_single"
          ></svg-icon>
          <svg-icon
            @click="globalStore.curPlaylistOrder = 'list'"
            v-if="globalStore.curPlaylistOrder === 'random'"
            class="svg"
            style="font-size: 16px"
            name="play_random"
          ></svg-icon>
          <svg-icon
            @click="globalStore.curPlaylistOrder = 'order'"
            v-if="globalStore.curPlaylistOrder === 'list'"
            class="svg"
            style="font-size: 16px"
            name="play_list"
          ></svg-icon>
        </div>

        <!-- 2.上一首 播放/暂停 下一首 以及是否显示歌词 -->
        <div class="controll-item">
          <svg-icon
            @click="globalStore.prevPlay"
            class="svg"
            style="font-size: 16px"
            name="prefix"
          ></svg-icon>
        </div>
        <div class="controll-item play">
          <svg-icon
            @click="pause"
            v-if="globalStore.isPlay"
            class="svg"
            style="font-size: 22px"
            name="pause"
          ></svg-icon>
          <svg-icon
            @click="play"
            v-else
            class="svg"
            style="font-size: 22px"
            name="play"
          ></svg-icon>
        </div>
        <div class="controll-item">
          <svg-icon
            @click="globalStore.nextPlay"
            class="svg"
            style="font-size: 16px"
            name="suffix"
          ></svg-icon>
        </div>
        <div class="controll-item">
          <svg-icon class="svg" style="font-size: 16px" name="lyric">
          </svg-icon>
        </div>
      </div>

      <!-- 3.时间条 -->
      <div class="time">
        <span class="current-time">{{ stampToMin(currentTime) }}</span>
        <div class="controll-time" ref="controllTimeRef">
          <div ref="timerRef" class="timer"></div>
        </div>
        <span class="end-time">{{ stampToMin(curMusicInfo.info.dt) }} </span>
      </div>
    </div>

    <div class="setting">
      <div class="setting-item quality">
        <el-popover
          placement="top"
          :show-arrow="false"
          :width="180"
          trigger="click"
          ref="popoverRef"
        >
          <ul>
            <li
              @click="changePopover(item.value)"
              class="my-10px cursor-pointer text-#fefefe flex items-center"
              v-for="(item, index) in musicQuality"
              :key="index"
            >
              <svg-icon
                :style="{
                  opacity: globalStore.curMusicLevel === item.value ? '1' : '0'
                }"
                class="mr-3px"
                name="correct"
              ></svg-icon>
              <span
                :style="{
                  color:
                    globalStore.curMusicLevel === item.value ? 'red' : '#fefefe'
                }"
              >
                {{ item.label }}
              </span>
            </li>
          </ul>
          <template #reference>
            <div class="overflow-hidden text-ellipsis whitespace-nowrap">
              {{ musicLevel?.label }}
            </div>
          </template>
        </el-popover>
      </div>
      <div class="setting-item">
        <svg-icon class="svg" style="font-size: 24px" name="tone"> </svg-icon>
      </div>

      <div class="setting-item">
        <svg-icon class="svg" style="font-size: 24px" name="volume"> </svg-icon>
      </div>

      <div class="setting-item">
        <svg-icon class="svg" style="font-size: 24px" name="listen_together">
        </svg-icon>
      </div>
      <div class="setting-item">
        <svg-icon class="svg" style="font-size: 20px" name="playlist">
        </svg-icon>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.app-controller {
  width: 100vw;
  display: flex;
  align-items: center;
  height: 68px;
  background-color: rgb(33, 33, 36);
  border-top: 1px solid rgb(61, 61, 64);
  justify-content: space-between;

  .cover {
    display: flex;
    align-items: center;
    width: 267px;
    height: 68px;
    margin-left: 16px;

    img {
      cursor: pointer;
      width: 44px;
      height: 44px;
      margin-right: 14px;
      border-radius: 0.15em;
      position: relative;

      &:hover {
        filter: blur(1px);
      }
    }

    .music-info {
      display: flex;
      flex-direction: column;
      justify-content: space-between;

      div {
        margin-bottom: 8px;
      }
    }
  }

  .main {
    width: 432px;

    .controll-wrapper {
      display: flex;
      justify-content: center;
      margin-bottom: 6px;

      .play {
        background-color: rgb(43, 43, 46);
        &:hover {
          background-color: var(--v-m-hover-bgc);
        }
      }

      .controll-item {
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 10px;
        width: 34px;
        height: 34px;
        border-radius: 50%;

        &:hover {
          background-color: var(--v-m-hover-bgc);
        }
      }
    }

    .time {
      display: flex;
      align-items: center;
      font-size: 10px;
      color: rgb(101, 101, 104);

      .controll-time {
        cursor: pointer;
        height: 3px;
        flex: 1;
        margin: 0 6px;
        background-color: #fff;

        .timer {
          background-color: rgb(236, 65, 65);
          height: 100%;
          width: 0;
        }
      }
    }
  }

  .setting {
    width: 256px;
    display: flex;
    justify-content: right;
    align-items: center;

    .setting-item.quality {
      font-size: 12px;
      border: 1px solid #fff;
      padding: 2px;
      border-radius: 0.2em;

      &:hover {
        background-color: var(--v-m-bgc);
      }
    }

    .setting-item {
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      margin: 0 10px;
      border-radius: 50%;
      padding: 6px;

      &:hover {
        background-color: var(--v-m-hover-bgc);
      }
    }
  }
}

:deep(.el-slider__button) {
  display: none !important;
}
</style>
