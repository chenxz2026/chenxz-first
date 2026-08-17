<script setup>
import { useGlobalStore } from '@/stores/modules/global'
import { useRoute } from 'vue-router'
import { ref, watch } from 'vue'
import PlaylistMusics from '@/components/PlaylistCard/playlistMusics.vue'
import { searchApi } from '@/api/search'

const globalStore = useGlobalStore()
const route = useRoute()
const params = ref({
  keywords: String(route.query.keywords),
  type: 1,
  offset: 1,
  limit: 100
})

const total = ref(0)
const musics = ref([])
const getMusics = async () => {
  // 🌟 关键 1：发送新请求前，先把旧歌曲清空！
  musics.value = []
  const res = await searchApi({
    keywords: params.value.keywords,
    type: params.value.type,
    limit: params.value.limit,
    offset: (params.value.offset - 1) * params.value.limit
  })
  musics.value = res.data.result.songs
  total.value = res.data.result.songCount
}
getMusics()

watch(
  () => route.query.keywords,
  (newKeyword) => {
    params.value.keywords = String(newKeyword)
    getMusics()
  }
)

// 播放全部
const playAll = () => {
  if (musics.value.length > 0) {
    // 播放全部逻辑
    globalStore.setCurPlaylist(musics.value)
    globalStore.nextPlay()
  }
}

const handleCurrentChange = (page) => {
  params.value.offset = page
  getMusics()
}
</script>

<template>
  <div class="single-music">
    <header class="flex mb-15px">
      <div @click="playAll" class="action-btn play cursor-pointer">
        <svg-icon
          style="font-size: 18px; margin-right: 6px"
          name="play"
        ></svg-icon>
        播放全部
        <svg-icon
          style="font-size: 18px; margin-left: 6px"
          name="plus_white"
        ></svg-icon>
      </div>
      <div class="action-btn cursor-pointer">
        <svg-icon
          style="font-size: 18px; margin-right: 6px"
          name="download"
        ></svg-icon>
        下载全部
      </div>
    </header>
    <PlaylistMusics
      :data="musics"
      v-if="musics.length > 0"
      :key="params.keywords"
    ></PlaylistMusics>

    <div class="pagination-wrapper">
      <el-pagination
        v-model:current-page="params.offset"
        background
        layout=" prev, pager, next"
        :total="total"
        size="small"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.single-music {
  margin-top: 10px;
  .action-btn {
    margin-right: 12px;
    border: 1px solid rgb(75, 75, 75);
    padding: 8px 16px;
    font-size: 13px;
    border-radius: 2em;
    display: flex;
    align-items: center;
    &.play {
      background-color: rgb(236, 65, 65);
      border: none;
    }
  }
  .pagination-wrapper {
    width: 100%;
    display: flex;
    justify-content: center;
    margin-top: 12px;
    :deep(.el-pagination) {
      button {
        background-color: rgb(58, 58, 58) !important;
        border-radius: 5px;
        color: var(--v-m-text-color);
        &:hover {
          background-color: transparent !important;
        }
      }
      .el-pager {
        li {
          background-color: rgb(43, 43, 43);
          border: 1px solid rgb(54, 54, 54);
          color: var(--v-m-text-color);
          border-radius: 5px;

          &:hover {
            border: none;
          }
        }
        .is-active {
          background-color: rgb(236, 65, 65);
        }
      }
    }
  }
}
</style>
