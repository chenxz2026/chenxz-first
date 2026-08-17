<script setup>
import { getNewAlbumApi } from '@/api/playlist'
import AlbumsCover from './albums/albumsCover.vue'
import { formatAr, indexMethod } from '@/utils/index'
import { stampToMin } from '@/utils/timeFormat'
import { getNewMusicsApi, getMusicUrlApi } from '@/api/music'
import { useGlobalStore } from '@/stores/modules/global'
import { ref, watch } from 'vue'

const globalStore = useGlobalStore()

const currentTab = ref('music')
const currentMusic = ref('0')
const musicSearchParams = ref([
  { name: '全部', value: '0' },
  { name: '华语', value: '7' },
  { name: '欧美', value: '96' },
  { name: '日本', value: '8' },
  { name: '韩国', value: '16' }
])

//1. 新歌列表以及切换歌曲type
const newMusics = ref([])
const getNewMusics = async () => {
  const res = await getNewMusicsApi(currentMusic.value)
  newMusics.value = res.data.data
}
getNewMusics()
watch(
  currentMusic,
  () => {
    getNewMusics()
  },
  {
    deep: true
  }
)

//2.播放单曲
const playMusic = async (musicId) => {
  const res = await getMusicUrlApi({
    id: musicId,
    level: globalStore.curMusicLevel
  })
  const url = res.data.data[0].url
  if (url) {
    globalStore.setAudioUrlAndId(url, musicId)
    globalStore.audioPlay()
  }
}

//3.专辑album
const albumsList = ref([])
const currentSubCate = ref('new')
const currentCate = ref('ALL')
const albumSearchParams = ref([
  { name: '全部', value: 'ALL' },
  { name: '华语', value: 'ZH' },
  { name: '欧美', value: 'EA' },
  { name: '日本', value: 'JP' },
  { name: '韩国', value: 'KR' }
])

const getNewAlbum = async () => {
  const res = await getNewAlbumApi({
    type: currentSubCate.value,
    area: currentCate.value,
    offset: 0,
    limit: 10
  })
  albumsList.value = res.data.monthData
  console.log(albumsList.value)
}
getNewAlbum()
watch(
  currentCate,
  () => {
    getNewAlbum()
  },
  {
    deep: true
  }
)
watch(
  currentSubCate,
  () => {
    getNewAlbum()
  },
  {
    deep: true
  }
)

// 窗口缩放加载动画
window.addEventListener('resize', () => {
  const ablumItems = document.querySelectorAll('.album-item')
  for (let i = 0; i < ablumItems.length; i++) {
    ablumItems[i].style.animation = 'bounce-in 0.5s ease-in-out'
    setTimeout(function () {
      ablumItems[i].style.animation = ''
    }, 300)
  }
})

const getNewDay = () => {
  let str = ''
  const date = new Date()
  const day = date.getDate() + ''
  str = day.length > 1 ? day : '0' + day
  return str
}
</script>

<template>
  <div class="new-songs">
    <div class="tabs">
      <span
        @click="currentTab = 'music'"
        :class="{ active: currentTab === 'music' }"
        >新歌速递</span
      >
      <span
        @click="currentTab = 'ablum'"
        :class="{ active: currentTab === 'ablum' }"
        >新碟上架</span
      >
    </div>

    <div class="musics" v-show="currentTab === 'music'">
      <div class="header">
        <div class="sub-music-tabs">
          <div
            class="tab"
            v-for="item in musicSearchParams"
            :key="item.value"
            @click="currentMusic = item.value"
            :class="{ active: currentMusic === item.value }"
          >
            {{ item.name }}
          </div>
        </div>
        <div class="actions">
          <div class="play-all">
            <svg-icon name="play" style="margin-right: 3px"></svg-icon>
            播放全部
          </div>
          <div class="save-all">
            <svg-icon
              name="collect"
              class="mr-3px"
              style="margin-right: 3px"
            ></svg-icon>
            收藏全部
          </div>
        </div>
      </div>

      <div class="list">
        <ul>
          <li
            @dblclick="playMusic(item.id)"
            v-for="(item, index) in newMusics"
            :key="item.id"
          >
            <span class="type">{{ indexMethod(index) }}</span>
            <span class="cover">
              <img :src="item.album.picUrl" />
              <span class="name">{{ item.name }}</span>
            </span>
            <span class="artist">{{ formatAr(item.artists) }}</span>
            <span class="album">{{ item.album.name }}</span>
            <span class="time">{{ stampToMin(item.duration) }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="albums" v-show="currentTab === 'ablum'">
      <div class="header">
        <div class="sub-music-tabs">
          <div
            class="tab"
            v-for="item in albumSearchParams"
            :key="item.value"
            @click="currentCate = item.value"
            :class="{ active: currentCate === item.value }"
          >
            {{ item.name }}
          </div>
        </div>
        <div class="actions">
          <div
            class="hot"
            :class="{ active: currentSubCate === 'new' }"
            @click="currentSubCate = 'new'"
          >
            推荐
          </div>
          <div
            data-v-ceb8dfb9=""
            class="mx-10px"
            style="color: var(--v-m-text-dark-color)"
          >
            |
          </div>
          <div
            class="all"
            :class="{ active: currentSubCate === 'hot' }"
            @click="currentSubCate = 'hot'"
          >
            热门
          </div>
        </div>
      </div>

      <div class="main">
        <div class="left">
          <div class="px-12px text-xl leading-none mb-10px text-center">
            本周新碟
          </div>
          <div class="time px-12px text-4xl pb-32px text-center">
            {{ getNewDay() }}
          </div>
        </div>
        <div class="right">
          <AlbumsCover
            :item="item"
            v-for="(item, index) in albumsList.map((album) => ({
              id: album.id,
              cover: album.picUrl,
              author: album.artist.name,
              name: album.name
            }))"
            :key="index"
            class="album-item"
            id="album-item"
          ></AlbumsCover>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@media screen and (max-width: 1024px) {
  .album-item {
    animation: bounce-in 0.5s ease-in-out;
  }

  .ablum-container {
    .album-item:last-child {
      margin-right: auto;
    }
  }

  .ablum-container > * {
    flex-basis: 25%;
    animation: bounce-in 0.5s ease-in-out;
  }
}

@media screen and (min-width: 1024px) {
  .album-item {
    animation: bounce-in 0.5s ease-in-out;
  }

  .ablum-container {
    .album-item :last-child {
      margin-right: auto;
    }
  }

  .ablum-container > * {
    flex-basis: 18%;
    animation: bounce-in 0.5s ease-in-out;
  }
}

@keyframes bounce-in {
  0% {
    transform: scale(0.7);
  }

  50% {
    transform: scale(1.2);
  }

  100% {
    transform: scale(1);
  }
}

.new-songs {
  padding: 5px 30px;
  max-width: 1098px;
  min-width: 765px;
  width: 75vw;
  margin: 15px auto;
  // 固定高度和overflow-y
  height: calc(100vh - 250px);
  overflow-y: auto;

  .tabs {
    width: 232px;
    margin: auto;
    border: 1px solid rgb(85, 85, 85);
    border-radius: 1.5rem;
    display: flex;
    font-size: 14px;

    span {
      width: 56px;
      padding: 7px 30px;
      color: rgb(124, 124, 124);
      border-radius: 1.5rem;

      &.active {
        color: rgb(215, 215, 215);
        background-color: rgb(102, 102, 102);
      }
    }
  }

  .musics {
    .header {
      margin-top: 25px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .sub-music-tabs {
        display: flex;
        flex-wrap: wrap;
        color: var(--v-m-text-dark-color);

        .tab {
          font-size: 14px;
          cursor: pointer;
          margin-right: 24px;
          &.active {
            color: var(--v-m-text-color);
          }

          &:hover {
            color: var(--v-m-text-color);
          }
        }
      }
      .actions {
        display: flex;
        align-items: center;

        .play-all {
          margin-right: 15px;
          cursor: pointer;
          border-radius: 0.75rem;
          padding: 5px 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          color: var(--v-m-text-color);
          background-color: var(--v-m-red-color);
          &:hover {
            background-color: rgb(215, 53, 53);
          }
        }

        .save-all {
          cursor: pointer;
          border-radius: 0.75rem;
          padding: 5px 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          color: var(--v-m-text-color);
          background-color: rgb(43, 43, 43);
          border: 1px solid rgb(75, 75, 75);
          &:hover {
            background-color: rgb(53, 53, 53);
          }
        }
      }
    }

    .list {
      margin-top: 10px;
      ul {
        li {
          display: flex;
          align-items: center;
          padding: 12px;
          cursor: pointer;
          color: var(--v-m-text-dark-color);
          font-size: 13px;

          &:nth-child(odd) {
            background: rgb(47, 47, 47);
          }

          &:hover {
            background: var(--v-m-hover-bgc);
          }

          .type {
            width: 24px;
            margin-right: 10px;
          }

          .cover {
            flex: 1;
            display: flex;
            align-items: center;
            img {
              width: 68px;
              height: 68px;
              margin-right: 12px;
            }
          }

          .artist {
            width: 200px;
            &:hover {
              color: var(--v-m-text-color);
            }
          }

          .album {
            width: 200px;
            &:hover {
              color: var(--v-m-text-color);
            }
          }

          .time {
            width: 54px;
            &:hover {
              color: var(--v-m-text-color);
            }
          }
        }
      }
    }
  }

  .albums {
    .header {
      margin-top: 25px;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .sub-music-tabs {
        display: flex;
        flex-wrap: wrap;
        color: var(--v-m-text-dark-color);

        .tab {
          font-size: 14px;
          cursor: pointer;
          margin-right: 24px;
          &.active {
            color: var(--v-m-text-color);
          }

          &:hover {
            color: var(--v-m-text-color);
          }
        }
      }

      .actions {
        display: flex;
        align-items: center;
        font-size: 13px;
        color: var(--v-m-text-dark-color);

        .hot {
          cursor: pointer;
          border-radius: 0.75rem;
          padding: 5px 10px;
          &:hover {
            color: var(--v-m-text-color) !important;
          }
        }

        .all {
          cursor: pointer;
          border-radius: 0.75rem;
          padding: 5px 10px;
          background-color: rgb(43, 43, 43);
          &:hover {
            color: var(--v-m-text-color) !important;
          }
        }

        .active {
          background-color: rgb(53, 44, 44);
          color: rgb(236, 65, 65) !important;
        }
      }
    }

    .main {
      margin-top: 10px;
      display: flex;
      .left {
        width: 64px;
        margin-right: 15px;
        .time {
          position: relative;
          &::after {
            content: '';
            display: inline-block;
            width: 0;
            height: 0;
            border-left: 50px solid transparent;
            border-bottom: 28px solid rgb(250, 250, 252);
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            bottom: 10px;
          }
        }
      }
      .right {
        flex: 1;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;

        .album-item {
          flex: 18% 0 0;
          margin-left: 15px;
          margin-bottom: 20px;
        }
      }
    }
  }
}
</style>
