<script setup>
import { formatCount } from '@/utils/index'
import { useRouter } from 'vue-router'

const router = useRouter()
const props = defineProps({
  cover: {
    type: Object,
    default: () => ({
      id: null,
      playcount: null,
      name: '',
      picUrl: '',
      path: ''
    })
  },
  height: {
    type: String,
    default: '175px'
  },
  width: {
    type: String,
    default: '175px'
  }
})

//1.跳转至详情
const goToDetail = () => {
  router.push({ path: props.cover.path, query: { id: props.cover.id } })
}
</script>

<template>
  <div class="playlist-cover" :style="{ width }">
    <div class="cover" @click="goToDetail">
      <div class="text">
        <slot name="text"></slot>
      </div>
      <img v-img-lazy="cover.picUrl" alt="" />
      <div v-if="cover.playcount" class="play-count">
        {{ formatCount(cover.playcount) }}
      </div>
      <div v-if="cover.creator?.nickname || cover.nickname" class="creator">
        {{ cover.creator?.nickname || cover.nickname }}
      </div>
      <div class="play-icon"></div>
    </div>

    <div @click="goToDetail" class="desc">
      {{ cover.name }}
    </div>
  </div>
</template>

<style scoped lang="scss">
.playlist-cover {
  margin-bottom: 12px;

  .cover {
    position: relative;
    font-size: 14px;
    cursor: pointer;
    margin-bottom: 5px;

    .text {
      position: absolute;
      left: 50%;
      top: 65%;
      transform: translate(-50%, -50%);
    }

    img {
      width: 100%;
      height: 100%;
      max-width: 238px;
      max-height: 238px;
      background-size: 100% auto;
      border-radius: 0.25rem;
    }

    .play-count {
      position: absolute;
      right: 5px;
      top: 5px;
      display: flex;
      align-items: center;
      font-size: 13px;

      &::before {
        content: '';
        width: 16px;
        height: 16px;
        display: inline-block;
        font-size: 10px;
        background: url('@/icons/svg/playlist_play.svg') no-repeat;
        background-size: 100% 100%;
      }
    }

    .play-icon {
      opacity: 0;
      position: absolute;
      bottom: 10px;
      right: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #fff;
      padding: 10px;
      border-radius: 50%;

      &::before {
        content: '';
        width: 16px;
        height: 16px;
        position: relative;
        left: 2px;
        display: inline-block;
        font-size: 10px;
        background: url('@/icons/svg/play_red.svg') no-repeat;
        background-size: 100% 100%;
      }
    }

    &:hover {
      .play-icon {
        opacity: 1;
      }
    }

    .creator {
      position: absolute;
      bottom: 10px;
      left: 10px;
      display: flex;
      align-items: center;

      &::before {
        content: '';
        width: 14px;
        height: 14px;
        position: relative;
        left: -3px;
        display: inline-block;
        font-size: 10px;
        background: url('@/icons/svg/person.svg') no-repeat;
        background-size: 100% 100%;
      }
    }
  }

  .desc {
    width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    word-wrap: break-all;
    font-size: 14px;

    &:hover {
      color: #fff;
      cursor: pointer;
    }
  }
}
</style>
