<script setup>
import { getMusicUrlApi } from '@/api/music'
import { useGlobalStore } from '@/stores/modules/global'
import SvgIcon from '@/components/SvgIcon/svgIcon.vue'

const props = defineProps({
  newSongs: {
    type: Array,
    default: () => []
  }
})

// 2. 简单的处理函数
// 过滤函数：直接处理原生的 item 数组，返回保留外层的 item 列表
const formatSongs = (list) => {
  const seen = new Set()

  return list
    .filter((item) => {
      // 兼容直接是 song 或者嵌套在 item.song 里的情况
      const songObj = item?.song || item
      // 获取歌手名称
      const name = songObj?.artists?.[0]?.name || songObj?.ar?.[0]?.name

      // 如果没有歌手名字，或者名字已经记录过，则过滤掉
      if (!name || seen.has(name)) return false

      // 没出现过，记下来并保留整个外层的 item
      seen.add(name)
      return true
    })
    .slice(0, 12)
}

// 3. 底部播放器
const globalStore = useGlobalStore()

const playSong = async (id) => {
  const res = await getMusicUrlApi({
    id,
    level: 'standard'
  })
  globalStore.setAudioUrlAndId(res.data.data[0].url, id)
  globalStore.audioPlay()
}
</script>

<template>
  <div class="new-songs" v-if="props.newSongs.length > 0">
    <div
      class="item"
      v-for="item in formatSongs(props.newSongs)"
      :key="item.id"
      @dblclick="playSong(item.id)"
    >
      <div class="cover" @click="playSong(item.id)">
        <img :src="item.picUrl" alt="" />
        <div class="svg">
          <SvgIcon
            name="play_red"
            style="font-size: 12px; margin-left: 1px; position: relative"
          ></SvgIcon>
        </div>
      </div>

      <div class="info">
        <div class="name">{{ item.name }}</div>
        <div class="artist">
          <svg-icon
            style="font-size: 16px; margin-right: 1px"
            v-if="item.song.sqMusic && !item.song.hrMusic"
            name="high-quality"
          ></svg-icon>
          <svg-icon
            v-if="item.song.hrMusic"
            style="font-size: 24px; margin-right: 3px"
            name="hires"
          ></svg-icon>
          <svg-icon
            style="font-size: 12px; margin-right: 3px"
            v-if="item.song.mvid"
            name="mv"
          ></svg-icon>
          {{ item.song.artists?.map((artist) => artist.name).join(' | ') }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.new-songs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;

  .item {
    width: 32%;
    display: flex;
    align-items: center;

    font-size: 13px;
    margin-bottom: 12px;
    border-radius: 10px;

    &:hover {
      background-color: var(--v-m-hover-bgc);
    }

    .cover {
      margin-right: 6px;
      width: 20%;
      cursor: pointer;
      position: relative;

      img {
        width: 100%;
        border-radius: 10px;
      }

      .svg {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 25px;
        height: 25px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.9);
      }
    }

    .info {
      .name {
        margin-bottom: 6px;
        font-size: 13px;
        color: var(--v-m-text-color);
      }

      .artist {
        margin: 6px 0;
        font-size: 12px;
        color: var(--v-m-text-dark-color);
        display: flex;
        align-items: center;
      }
    }
  }
}
</style>
