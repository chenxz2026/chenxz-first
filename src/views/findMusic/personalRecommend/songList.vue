<script setup>
import { ref } from 'vue'
import PlaylistCover from '@/components/PlaylistCard/playlistCover.vue'

defineProps({
  songList: {
    type: Array,
    default: () => []
  }
})

//1.自定义PlaylistCover
const selfSongList = ref({
  id: '',
  playcount: 0,
  path: '/dayly-songs-recommend',
  picUrl: new URL('@/assets/dayRecommend.png', import.meta.url).href,
  name: '每日歌曲推荐'
})

const day = new Date().getDate()
</script>

<template>
  <div class="songlist" v-if="songList.length">
    <PlaylistCover :cover="selfSongList" class="self">
      <template #text>
        <p style="font-size: 24px; font-weight: 600">{{ day }}</p>
      </template>
    </PlaylistCover>

    <PlaylistCover
      v-for="item in songList"
      :key="item.id"
      :cover="item"
      class="item"
    ></PlaylistCover>
  </div>
</template>

<style lang="scss" scoped>
.songlist {
  display: flex;
  flex-wrap: wrap;
  gap: 2%;
  align-items: center;

  .self {
    width: 18% !important;
  }

  .item {
    width: 18% !important;
  }
}
</style>
