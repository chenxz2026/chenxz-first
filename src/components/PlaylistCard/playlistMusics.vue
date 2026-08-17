<script setup>
import { stampToMin } from '@/utils/timeFormat'
import { getMusicUrlApi } from '@/api/music'
import { useGlobalStore } from '@/stores/modules/global'
import { useRoute } from 'vue-router'
import { getPlaylistMusicApi } from '@/api/playlist'
import { ref } from 'vue'

const loading = ref(false)
const tableData = ref([])
const route = useRoute()
const globalStore = useGlobalStore()
const props = defineProps({
  id: {
    type: [String, Number],
    default: ''
  },
  data: {
    type: Array,
    default: () => []
  }
})

//1.获取歌单列表
const songs = ref([])
const getPlaylistMusic = () => {
  loading.value = true
  if (!route.query.id && !props.id) {
    tableData.value = props.data
    loading.value = false
    return
  }
  getPlaylistMusicApi({ id: route.query.id || props.id }).then((res) => {
    tableData.value = res.data.songs
    songs.value = res.data.songs
    loading.value = false
  })
}
getPlaylistMusic()

//2.点击播放
const playMusic = async (row) => {
  const res = await getMusicUrlApi({
    id: row.id,
    level: globalStore.curMusicLevel
  })
  globalStore.setCurPlaylist(songs.value)
  globalStore.setAudioUrlAndId(res.data.data[0].url, row.id)
  globalStore.audioPlay()
}

const indexMethod = (index) => {
  let res = ''
  if (index < 9) {
    res = '0' + (index + 1)
  } else {
    res = index + 1 + ''
  }
  return res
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
  <div class="playlist-musics">
    <el-table
      element-loading-background="rgb(43, 43, 43)"
      element-loading-text="载入中..."
      v-loading="loading"
      size="small"
      stripe
      :data="tableData"
      @row-click="playMusic"
      style="width: 100%"
    >
      <template #empty>
        {{ '' }}
      </template>
      <el-table-column type="index">
        <template #default="scope">
          <div style="text-align: right; width: 100%">
            {{ indexMethod(scope.$index) }}
          </div>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="70px">
        <template #default>
          <svg-icon
            style="margin-right: 5px; font-size: 18px; cursor: pointer"
            name="like_outline"
          ></svg-icon>
          <svg-icon
            style="font-size: 18px; cursor: pointer"
            name="download"
          ></svg-icon>
        </template>
      </el-table-column>
      <el-table-column show-overflow-tooltip label="标题">
        <template #default="scope">
          <div class="row-title">
            {{ scope.row.name }}
            <svg-icon
              v-if="scope.row.sq && !scope.row.hr"
              style="font-size: 20px; margin-left: 5px"
              name="high-quality"
            ></svg-icon>
            <svg-icon
              v-if="scope.row.hr"
              style="
                font-size: 30px;
                margin-left: 5px;
                position: relative;
                top: 2px;
              "
              name="hires"
            ></svg-icon>
            <svg-icon
              v-if="scope.row.mv"
              style="font-size: 18px; margin-left: 5px; cursor: pointer"
              name="mv"
            ></svg-icon>
          </div>
        </template>
      </el-table-column>
      <el-table-column show-overflow-tooltip label="歌手">
        <template #default="scope">
          <div class="table-cell">
            {{ formatAr(scope.row.ar) }}
          </div>
        </template>
      </el-table-column>
      <el-table-column show-overflow-tooltip label="专辑">
        <template #default="scope">
          <div class="table-cell">
            {{ scope.row.al.name }}
          </div>
        </template>
      </el-table-column>
      <el-table-column show-overflow-tooltip label="时间" width="100px">
        <template #default="scope">
          <div class="table-cell">
            {{ stampToMin(scope.row.dt) }}
          </div>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<style lang="scss" scoped>
.playlist-musics {
  margin: 0px -20px;
  :deep(.el-table) {
    th {
      background-color: rgb(43, 43, 43);
      border: none !important;
    }

    td {
      border: none;
      background-color: rgb(43, 43, 43);

      .cell {
        display: flex;
        align-items: center;
      }
    }

    .row-title {
      color: rgb(213, 213, 213);
      display: flex;
      align-items: center;
    }

    .el-table__row.el-table__row--striped {
      td {
        background-color: rgb(47, 47, 47) !important;
      }
    }

    .table-cell {
      cursor: pointer;

      &:hover {
        color: var(--v-m-text-color);
      }
    }
  }
  :deep(.el-table__empty-block) {
    background-color: var(--v-m-bgc);
  }

  :deep(.el-table__inner-wrapper::before) {
    left: 0;
    bottom: 0;
    width: 100%;
    height: 0;
    z-index: 3;
  }
}
</style>
