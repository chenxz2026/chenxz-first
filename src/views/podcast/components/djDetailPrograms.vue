<script setup>
import { formatDayTime, stampToMin } from '@/utils/timeFormat.ts'
import { formatCount } from '@/utils/index.ts'
import { useRoute } from 'vue-router'
import { getMusicUrlOldApi } from '@/api/music'
import { getDjCurrentProgramApi } from '@/api/dj'
import { ref } from 'vue'
import { useGlobalStore } from '@/stores/modules/global'

const route = useRoute()
const params = ref({
  rid: route.query.id,
  limit: 30,
  offset: 0,
  asc: true
})
const mainTrackId = ref(null)
const globalStore = useGlobalStore()

//1.
const programList = ref([])
const playNum = ref([])
const getDjCurrentProgram = async () => {
  const res = await getDjCurrentProgramApi(params.value)
  total.value = res.data.count
  programList.value = res.data.programs
  mainTrackId.value = res.data.programs[0].mainTrackId
  playNum.value = res.data.programs.map((item) => item.mainSong?.playedNum)
}
getDjCurrentProgram()

//2.点击播放
const playProgram = async (id) => {
  if (id) {
    const { data } = await getMusicUrlOldApi({
      id
    })
    const musicUrl = data.data[0]?.url
    globalStore.setAudioUrlAndId(musicUrl, id)
    globalStore.audioPlay()
  }
}
//3.排序
const toggleAsc = () => {
  params.value.asc = !params.value.asc
  getDjCurrentProgram()
}

//4.翻页
const currentPage = ref(1)
const pageSize = ref(30)
const total = ref(0)

const handleCurrentChange = (newPage) => {
  currentPage.value = newPage
  params.value.offset = (newPage - 1) * pageSize.value
  getDjCurrentProgram()
}
</script>

<template>
  <div class="programs">
    <div
      class="title flex justify-between items-center"
      style="padding: 12px; font-size: 12px; color: var(--v-m-text-dark-color)"
    >
      <div>共{{ programList.length + 1 }}期</div>
      <div class="flex justify-center items-center">
        排序
        <div
          class="svg ml-5px"
          :class="{ active: !params.asc }"
          @click="toggleAsc"
        >
          <svg-icon style="font-size: 20px" name="desc"></svg-icon>
        </div>
        <div class="svg" :class="{ active: params.asc }" @click="toggleAsc">
          <svg-icon style="font-size: 20px" name="asc"></svg-icon>
        </div>
      </div>
    </div>

    <div class="table">
      <ul class="table-wrapper">
        <li
          v-for="(item, index) in programList"
          :key="index"
          @dblclick.prevent.stop="playProgram(item.mainTrackId)"
        >
          <span class="index">{{ index + 1 }}</span>
          <span class="img">
            <img v-img-lazy="item?.coverUrl" alt="" />
          </span>
          <span class="name">{{ item?.name }}</span>
          <span style="display: flex; align-items: center" class="play">
            <svg-icon
              style="font-size: 10px; margin-right: 5px"
              name="play_outline"
            ></svg-icon>
            {{ formatCount(playNum[index]) }}
          </span>
          <span style="display: flex; align-items: center" class="like-count">
            <svg-icon
              style="font-size: 12px; margin-right: 5px"
              name="dianzan"
            ></svg-icon>
            {{ formatCount(item.likedCount) }}
          </span>
          <span class="createTime">{{ formatDayTime(item.createTime) }}</span>
          <span class="duration">{{ stampToMin(item.duration) }}</span>
        </li>
      </ul>
    </div>

    <el-pagination
      v-model:current-page="currentPage"
      background
      size="small"
      layout="prev, pager, next"
      :total="total"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<style lang="scss" scoped>
.programs {
  .svg {
    padding: 1px 3px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background-color: rgb(54, 54, 54);

    &.active {
      background-color: rgb(96, 96, 96) !important;
    }
  }

  .table {
    width: 100%;
    .table-wrapper {
      margin: 0px -16px;
      li {
        text-align: center;
        width: 100%;
        display: flex;
        align-items: center;
        color: #606266;
        padding: 8px 0;
        font-size: 14px;

        &:hover {
          background-color: var(--v-m-hover-bgc);
        }

        .index {
          margin-left: 10px;
          width: 50px;
          font-size: 13px;
          text-align: left;
        }

        .img {
          width: 56px;
          height: 56px;
          border-radius: 10px;
          margin-right: 13px;
          img {
            width: 56px;
            height: 56px;
            border-radius: 10px;
          }
        }

        .name {
          text-align: left;
          flex: 1;
          color: var(--v-m-text-color);
        }

        .play {
          width: 66px;
        }

        .like-count {
          width: 66px;
        }

        .createTime {
          text-align: left;
          width: 120px;
        }

        .duration {
          width: 88px;
        }
      }
    }
  }

  :deep(.el-pagination) {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 10px auto;

    button {
      background-color: var(--v-m-hover-bgc) !important;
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

        &.is-active {
          background-color: rgb(236, 65, 65);
        }
      }
    }
  }
}
</style>
