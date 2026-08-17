<script setup>
import { formatCount } from '@/utils'
import { stampToMin } from '@/utils/timeFormat'
import { getMusicUrlOldApi } from '@/api/music'
import { useGlobalStore } from '@/stores/modules/global'

const globalStore = useGlobalStore()

defineProps({
  podcast: {
    type: Object,
    default: () => ({
      coverUrl: '',
      title: '',
      tag: '',
      creator: '',
      playcount: 0,
      duration: 0,
      id: 0
    })
  }
})
const playProgram = async (podcast) => {
  if (podcast.mainSong?.id) {
    const { data } = await getMusicUrlOldApi({
      id: podcast.mainSong.id
    })
    const musicUrl = data.data[0]?.url
    console.log(data)

    globalStore.setAudioUrlAndId(musicUrl, podcast.mainSong.id)
    globalStore.audioPlay()
  }
}
</script>

<template>
  <div class="podcast-card">
    <div class="cover" @click="playProgram(podcast)">
      <img :src="podcast.coverUrl" />
      <div class="svg">
        <svg-icon style="font-size: 12px" name="play_red"></svg-icon>
      </div>
    </div>

    <div class="item">
      <div class="title">{{ podcast.name }}</div>
      <div class="tag" v-if="podcast?.channels[0]">
        {{ podcast.channels[0] }}
      </div>
      <div class="tag" v-else>
        {{ podcast.dj.nickname }}
      </div>

      <div class="info">
        <span class="name">{{ podcast.description }}</span>
        <span class="palycount">
          <svg-icon
            style="font-size: 10px; margin-right: 3px"
            name="play_outline"
          ></svg-icon>
          {{ formatCount(podcast.listenCount) }}
        </span>
        <span class="time">
          <svg-icon
            style="font-size: 10px; margin-right: 3px"
            name="time"
          ></svg-icon>
          {{ stampToMin(podcast.duration) }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.podcast-card {
  display: flex;
  align-items: center;
  cursor: pointer;
  height: 75px;

  &:hover {
    background-color: var(--v-m-hover-bgc);
    border-radius: 5px;
  }

  .cover {
    position: relative;
    margin-right: 6px;

    img {
      width: 75px;
      height: 75px;
      border-radius: 5px;
      position: relative;
      top: 2px;
    }

    .svg {
      position: absolute;
      right: 5px;
      bottom: 7px;
      width: 25px;
      height: 25px;
      background-color: #fff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .item {
    color: var(--v-m-text-dark-color);
    font-size: 12px;

    .title {
      font-size: 14px;
      color: var(--v-m-text-color);
    }

    .tag {
      margin: 6px 0;
      display: inline-block;
      padding: 2px;
      border: 1px solid rgb(73, 73, 73);
    }

    .nickname {
      margin: 6px 0;
      display: inline-block;
      padding: 2px;
    }

    .info {
      display: flex;
      align-items: center;

      span {
        display: flex;
        align-items: center;
        margin-right: 8px;
      }

      .name {
        max-width: 118px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
  }
}
</style>
