<script setup>
import { getMusicUrlApi } from '@/api/music'
import { useGlobalStore } from '@/stores/modules/global'
import { ref } from 'vue'
import { searchApi } from '@/api/search'
import { useRoute } from 'vue-router'
import { searchKeyword, formatAr, stampToMin } from '@/utils/index'
import { ElMessage } from 'element-plus'

const globalStore = useGlobalStore()
const route = useRoute()
const params = ref({
  keywords: String(route.query.keywords),
  type: 1006,
  offset: 1,
  limit: 20
})
const lyricsList = ref([])

const getLyricsList = async () => {
  const res = await searchApi(params.value)
  lyricsList.value = res.data.result.songs.map((item) => ({
    ...item,
    isExpand: false
  }))
  total.value = res.data.result.songCount
}
getLyricsList()

//2.复制
const handleCopy = (lyrics) => {
  // 复制歌词的逻辑
  const res = lyrics
    .reduce((cur, line) => cur + line + '\n', '')
    .replace(/<[^>]+>/g, '')
  navigator.clipboard.writeText(res)
  ElMessage.info('复制成功')
}

//3.播放
const play = async (id) => {
  globalStore.setCurPlaylist(lyricsList.value)
  const res = await getMusicUrlApi({
    id,
    level: globalStore.curMusicLevel
  })
  globalStore.setAudioUrlAndId(res.data.data[0].url, id)
  globalStore.audioPlay()
}

//4.换页
const total = ref(0)
const handleCurrentChange = (page) => {
  params.value.offset = page
  getLyricsList()
}
</script>

<template>
  <div class="lyrics">
    <ul class="rows">
      <li
        v-for="(item, index) in lyricsList"
        :key="index"
        class="row"
        @dblclick="play(item.id)"
      >
        <div class="fix-content">
          <!-- 1.歌名 -->
          <div class="name">
            <span
              v-for="(i, index) in item.name"
              :key="index"
              :class="{
                active: searchKeyword(i, String(route.query.keywords))
              }"
              >{{ i }}</span
            >
          </div>

          <!-- 2.作者-->
          <div class="art">{{ formatAr(item.ar) }}</div>

          <!-- 3.专辑名 -->
          <div class="al">
            <span
              v-for="(i, index) in item.al.name"
              :key="index"
              :class="{
                active: searchKeyword(i, String(route.query.keywords))
              }"
              >{{ i }}</span
            >
          </div>

          <!-- 4.时间 -->
          <div class="dt">{{ stampToMin(item.dt) }}</div>
        </div>

        <div
          class="change-section"
          :style="{ height: item.isExpand ? '100%' : '75px' }"
        >
          <div class="lyrics">
            <ul>
              <li v-for="(i, index) in item.lyrics" :key="index">
                <span v-html="i"></span>
              </li>
            </ul>
          </div>
          <div class="action-buttons">
            <span @click.stop.prevent="item.isExpand = !item.isExpand">{{
              item.isExpand ? '收起歌词' : '展开歌词'
            }}</span>
            <span @click="handleCopy(item.lyrics)">复制歌词</span>
          </div>
        </div>
      </li>
    </ul>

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
.lyrics {
  .rows {
    .row {
      color: #696969;
      font-size: 13px;
      padding: 15px;

      overflow: hidden;
      cursor: pointer;

      &:nth-child(2n) {
        background: rgb(47, 47, 47);
      }

      &:hover {
        background-color: #373737 !important;
      }

      .fix-content {
        height: 30px;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        .name {
          flex: 1;
          display: flex;
          font-size: 14px;
          color: #d7d7d7;
        }
        .art {
          width: 200px;
        }
        .al {
          width: 100px;
          display: flex;
          width: 100px;
        }
        .dt {
          flex: 1;
          display: flex;
          justify-content: flex-end;
        }
      }

      .change-section {
        height: 75px;
        overflow: hidden;
        font-size: 12px;
        display: flex;
        justify-content: space-between;
        .lyrics {
          ul {
            li {
              margin-bottom: 5px;
              span {
                :deep(b) {
                  color: var(--v-m-red-color) !important;
                }
              }
            }
          }
        }

        .action-buttons {
          margin-top: 10px;
          span {
            padding: 3px 15px;
            margin-right: 10px;
            border-radius: 0.75rem;
            --un-border-opacity: 1;
            border: 1px solid rgba(85, 85, 85, var(--un-border-opacity));
            color: rgb(215, 215, 215);

            &:hover {
              --un-bg-opacity: 1;
              background-color: rgba(65, 65, 65, var(--un-bg-opacity));
            }
          }
        }
      }
    }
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

.active {
  color: var(--v-m-red-color) !important;
}
</style>
