<script setup>
import { getPlaylistMusicApi } from '@/api/playlist'
import { getMusicUrlApi } from '@/api/music'
import { useGlobalStore } from '@/stores/modules/global'
import { formatCount, indexMethod, stampToMin } from '@/utils/index'
import { useRouter } from 'vue-router'
import { watch, ref } from 'vue'

const router = useRouter()
const globalStore = useGlobalStore()

const props = defineProps({
  playlist: {
    type: Array,
    default: () => []
  },
  layout: {
    type: String,
    default: 'layout_default'
  }
})

//1.去往详情
const goToDetail = (id) => {
  router.push({ path: '/playlist-detail', query: { id } })
}

//2.播放列表
const playMusicList = async (id) => {
  const res = await getPlaylistMusicApi({ id })
  globalStore.setCurPlaylist(res.data.songs)
  globalStore.nextPlay()
}

//3.获取每个歌单前10首
const musicsList = ref([])
const getTopMusic = () => {
  if (props.playlist.length > 0) {
    props.playlist.forEach(async (item, index) => {
      const res = await getPlaylistMusicApi({ id: item.id })
      musicsList.value[index] = res.data?.songs.slice(0, 10)
    })
    console.log(musicsList.value)
  }
}

//4.单曲播放
const play = async (id, playlistId) => {
  const res = await getPlaylistMusicApi({ id: playlistId })
  globalStore.setCurPlaylist(res.data.songs)
  getMusicUrlApi({
    id,
    level: globalStore.curMusicLevel
  }).then((res) => {
    globalStore.setAudioUrlAndId(res.data.data[0].url, id)
    globalStore.audioPlay()
  })
}

watch(
  () => props.playlist,
  (newVal) => {
    if (newVal.length > 0) {
      getTopMusic()
    }
  },
  { immediate: true }
)
</script>

<template>
  <div class="user-playlist" v-if="playlist.length > 0">
    <!-- 1. default样式-->
    <div class="default-playlist" v-show="layout === 'layout_default'">
      <div
        class="playlist-cover"
        v-for="(item, index) in playlist"
        :key="index"
      >
        <div class="cover" @click="goToDetail(item.id)">
          <div class="text">
            <slot name="text"></slot>
          </div>
          <img v-img-lazy="item?.coverImgUrl" alt="" />
          <div class="play-count">
            {{ formatCount(item.playCount) }}
          </div>
          <div class="play-icon"></div>
        </div>
        <div @click="goToDetail(item.id)" class="desc">
          {{ item.name }}
        </div>
        <div class="music-count">{{ item.trackCount + '首' }}</div>
      </div>
    </div>
    <!-- 行 -->
    <div class="row-playlist" v-show="layout === 'layout_row'">
      <ul>
        <li
          v-for="(item, index) in playlist"
          :key="index"
          @click="goToDetail(item.id)"
        >
          <section>
            <img v-img-lazy="item?.coverImgUrl" @click="goToDetail(item.id)" />
            <div class="playlist-name">{{ item.name }}</div>
          </section>
          <section>
            <span>{{ '歌曲: ' + item.trackCount + '首' }}</span>
            <span class="nickname">{{ 'by ' + item.creator.nickname }}</span>
            <span class="justify-left">
              <svg-icon class="text-18px mr-5px" name="collect"></svg-icon>
              <p>{{ formatCount(item.subscribedCount) }}</p>
            </span>
            <span class="justify-left"
              ><svg-icon class="text-16px mr-3px" name="play"></svg-icon>
              {{ formatCount(item.playCount) }}</span
            >
          </section>
        </li>
      </ul>
    </div>
    <!-- 列 -->
    <div class="column-playlist" v-show="layout === 'layout_column'">
      <ul>
        <li v-for="(item, index) in playlist" :key="index">
          <img v-img-lazy="item?.coverImgUrl" @click="goToDetail(item.id)" />
          <div class="right">
            <h4>
              {{ item.name }}
              <span @click="playMusicList(item.id)">
                <svg-icon
                  class="text-12px relative start-1px cursor-pointer"
                  name="play"
                ></svg-icon>
              </span>
            </h4>
            <div class="table">
              <div
                class="row"
                v-for="(music, index) in musicsList[index]"
                :key="index"
                @dblclick.prevent.stop="play(music.id, item.id)"
              >
                <div class="left-table">
                  <div class="index">{{ indexMethod(index) }}</div>
                  <span class="mx-3px" style="position: relative; top: 2px"
                    ><svg-icon class="text-16px" name="like_outline"></svg-icon>
                  </span>
                  <span class="mx-3px" style="position: relative; top: 3px"
                    ><svg-icon class="text-16px" name="download"></svg-icon>
                  </span>
                  <div class="name">{{ music.name }}</div>
                </div>
                <div class="right-table">{{ stampToMin(music.dt) }}</div>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
.user-playlist {
  .default-playlist {
    display: flex;
    flex-wrap: wrap;
    gap: 2.5%;
    .playlist-cover {
      width: 23%;
      margin-bottom: 10px;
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
          aspect-ratio: 1 / 1;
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
        white-space: nowrap;
        word-wrap: break-all;
        font-size: 15px;
        margin: 3px 0 5px;
        &:hover {
          color: #fff;
          cursor: pointer;
        }
      }
      .music-count {
        font-size: 13px;
        --un-text-opacity: 1;
        color: rgba(102, 102, 102, var(--un-text-opacity));
      }
    }
  }
  .row-playlist {
    ul {
      li {
        display: flex;
        padding: 10px 20px;
        &:nth-child(odd) {
          background: rgb(47, 47, 47);
        }
        &:hover {
          background: #373737 !important;
        }
        section {
          flex: 1;
          display: flex;
          align-items: center;
          img {
            width: 54px;
            height: 54px;
            margin-right: 10px;
            border-radius: 0.25rem;
          }
          .playlist-name {
            font-size: 15px;
          }
          span {
            min-width: 0;
            white-space: nowrap;
            text-overflow: ellipsis;
            overflow: hidden;
            flex: 1;
            display: flex;
            align-items: center;
            color: rgb(102, 102, 102);
            font-size: 13px;
          }
          .nickname {
            flex: 1.2;
            display: block;
            padding-right: 15px;
          }
        }
      }
    }
  }
  .column-playlist {
    ul {
      li {
        display: flex;
        width: 100%;
        margin-bottom: 30px;
        img {
          width: 146px;
          height: 146px;
          margin-right: 30px;
          cursor: pointer;
        }
        .right {
          flex: 1;
          h4 {
            display: flex;
            margin: 0 0 10px;
            span {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 18px;
              height: 18px;
              border: 1px solid rgb(209, 209, 209);
              border-radius: 50%;
              margin-left: 10px;
            }
          }

          .table {
            width: 100%;
            .row {
              display: flex;
              align-items: center;
              justify-content: space-between;
              --un-text-opacity: 1;
              color: rgba(102, 102, 102, var(--un-text-opacity));
              font-size: 13px;
              padding: 10px 20px;
              &:nth-child(odd) {
                background: rgb(47, 47, 47);
              }
              &:hover {
                background: #373737 !important;
              }
              .left-table {
                display: flex;
                align-items: center;
                .index {
                  padding: 0 3px;
                }
                .name {
                  padding: 0 3px;
                  --un-text-opacity: 1;
                  color: rgba(209, 209, 209, var(--un-text-opacity));
                }
              }
              .right-table {
                width: 64px;
              }
            }
          }
        }
      }
    }
  }
}
</style>
