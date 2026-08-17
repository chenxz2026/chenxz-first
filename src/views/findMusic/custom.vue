<script setup>
import { CaretTop } from '@element-plus/icons-vue'
import { getQualityPlaylistApi } from '@/api/playlist'
import PlaylistCover from '@/components/PlaylistCard/playlistCover.vue'
import { ref } from 'vue'
import { useScroll } from '@/hooks/useScroll'
import SubTitle from '@/components/SubTitle/subTitle.vue'

const scrollRef = ref()

const playlist = ref([])
const params = ref({
  limit: 15,
  before: undefined
})
const getQualityPlaylist = async () => {
  const res = await getQualityPlaylistApi(
    params.value.limit,
    params.value.before
  )
  playlist.value = res.data.playlists
  console.log(res.data)
}
getQualityPlaylist()

//1.重点 无限加载
//2.backtotop 需要加target='.class/#id', 因为这个项目固定了宽度, 所以scroll一直是0
useScroll(scrollRef, () => {
  params.value.limit += 15
  getQualityPlaylist()
})
</script>

<template>
  <div class="custom" ref="scrollRef">
    <SubTitle title="晚风吹过的时光" :enabled="true"></SubTitle>

    <div class="info">
      <PlaylistCover
        :cover="cover"
        v-for="cover in playlist.map((item) => ({
          id: item.id,
          playcount: item.playCount,
          name: item.name,
          picUrl: item.coverImgUrl,
          path: ''
        }))"
        :key="cover.id"
        class="item"
      ></PlaylistCover>
    </div>

    <el-backtop
      :right="30"
      :bottom="100"
      :visibility-height="1200"
      target=".custom"
    >
      <div
        style="
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--v-m-red-color);
        "
      >
        <el-icon :size="25"><CaretTop /></el-icon>
      </div>
    </el-backtop>
  </div>
</template>

<style scoped lang="scss">
.custom {
  margin: 0 auto;
  padding: 0 30px;
  max-width: 1098px;
  min-width: 765px;
  width: 75vw;
  height: calc(100vh - 220px);
  overflow-y: auto;

  .info {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1%;

    .item {
      width: 17% !important;
    }
  }
}
</style>
