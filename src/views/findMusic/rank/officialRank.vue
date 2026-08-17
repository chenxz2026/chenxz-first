<script setup>
import { useRouter } from 'vue-router'
import { getMusicUrlApi } from '@/api/music'
import { useGlobalStore } from '@/stores/modules/global'
import SvgIcon from '@/components/SvgIcon/svgIcon.vue'
import { ref } from 'vue'
import { getPlaylistDetailApi } from '@/api/playlist'

const props = defineProps({
  item: {
    type: Object,
    default: () => ({})
  }
})

//1.前五
const top5 = ref([])
const getTop5 = async () => {
  const res = await getPlaylistDetailApi(props.item.id)

  top5.value = res.data.playlist.tracks.slice(0, 5)
}
getTop5()

//2.单曲播放
const globalStore = useGlobalStore()
const playMusic = async (id) => {
  const res = await getMusicUrlApi({
    id,
    level: globalStore.curMusicLevel
  })

  globalStore.setAudioUrlAndId(res.data.data[0].url, id)
  globalStore.audioPlay()
}

//3.查看全部
const router = useRouter()
const checkAll = () => {
  router.push({
    path: '/playlist-detail',
    query: {
      id: props.item.id
    }
  })
}

const formatAr = (arr) => {
  let res = ''
  arr.forEach((item, index) => {
    const l = index === arr.length - 1 ? '' : '/'
    res += item.name + l
  })
  return res
}
</script>

<template>
  <div class="official-rank">
    <div class="cover">
      <img :src="props.item.coverImgUrl" @click="checkAll" />
      <div class="desc">{{ props.item.description }}</div>
    </div>
    <div class="info">
      <ul>
        <li
          v-for="(track, index) in top5"
          :key="track.id"
          @click="playMusic(track.id)"
        >
          <div class="left">
            <span class="index">{{ index + 1 }}</span>
            {{ track.name }}
          </div>
          <span style="color: var(--v-m-text-dark-color); margin-right: 3px">{{
            formatAr(track.ar)
          }}</span>
        </li>
      </ul>
      <div class="checkall" @click="checkAll">
        查看所有<SvgIcon name="arrow_right"></SvgIcon>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.official-rank {
  display: flex;
  margin-bottom: 15px;
  padding-bottom: 20px;
  width: 100%;

  .cover {
    width: 168px;
    height: 168px;
    margin-right: 30px;
    position: relative;
    border-radius: 10px;
    overflow: hidden;
    img {
      position: relative;
      width: 168px;
      height: 168px;
      border-radius: 10px;
    }
    .desc {
      /* 2. 精准控制行高与最大高度（彻底解决露出第 3 行的问题） */
      font-size: 12px;
      line-height: 1.4; /* 设置固定的行高 */
      /* 2行文字高度 = 12px * 1.4 * 2 = 33.6px，再加上上下 padding 10px = 约 44px */
      max-height: 41px;
      font-size: 12px;
      position: absolute;
      bottom: -35px;
      left: 0;
      width: 100%;
      color: var(--v-m-text-color);
      padding: 5px;
      box-sizing: border-box;
      border-radius: 0 0 10px 10px;
      transition: all 0.2s;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      overflow: hidden;
      word-break: break-all;
    }

    &:hover {
      .desc {
        bottom: 5px;
      }
    }
  }

  .info {
    flex: 1;

    ul {
      li {
        font-size: 13px;
        padding: 8px 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;

        &:nth-child(odd) {
          background: rgb(47, 47, 47);
        }

        &:hover {
          background-color: var(--v-m-hover-bgc) !important;
        }

        .index {
          color: var(--v-m-text-dark-color);
          margin-right: 12px;
        }

        &:nth-child(-n + 3) .index {
          color: rgb(236, 57, 51);
        }
      }
    }

    .checkall {
      width: 100px;
      padding: 8px 10px;
      font-size: 13px;
      display: flex;
      align-items: center;
      color: var(--v-m-text-dark-color);

      .svg-icon {
        font-size: 10px;
        fill: var(--v-m-text-dark-color);
      }

      &:hover {
        color: var(--v-m-text-color) !important;
      }
    }
  }
}
</style>
