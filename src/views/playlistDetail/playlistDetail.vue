<script setup>
import { getPlaylistCommentsApi } from '@/api/comment'
import AppComment from '@/components/AppComment/index.vue'
import PlaylistLover from './playlistLover.vue'
import PlaylistMusics from '@/components/PlaylistCard/playlistMusics.vue'
import { formatCount } from '@/utils/index'
import { formatDayTime } from '@/utils/timeFormat'
import { getPlaylistDetailApi } from '@/api/playlist'
import { useGlobalStore } from '@/stores/modules/global'
import { useRoute } from 'vue-router'
import { ref } from 'vue'

const globalStore = useGlobalStore()
const route = useRoute()
const playlist = ref()

//1.获取歌单详情
const getPlaylistDetail = async () => {
  const { data } = await getPlaylistDetailApi(route.query.id)
  playlist.value = data.playlist
}
getPlaylistDetail()

//2.播放全部
const playAll = () => {
  globalStore.setCurPlaylist(Number(route.query.id))
}

//3.tabs
const activeTab = ref('musicList')

//4.评论
const playlistComment = ref([])
const hotPlaylistComment = ref([])
const isShowMore = ref(false)
const currentHotPlaylistComment = ref([])
const total = ref(0)

const playlistParams = ref({
  id: route.query.id,
  limit: 60,
  offset: 1
})
const getComment = async () => {
  const res = await getPlaylistCommentsApi({
    id: playlistParams.value.id,
    offset: (playlistParams.value.offset - 1) * playlistParams.value.limit,
    limit: playlistParams.value.limit
  })
  console.log(res)

  total.value = res.data.total

  playlistComment.value = []
  res.data.comments.forEach((item) => {
    playlistComment.value.push({
      avatarUrl: item.user.avatarUrl,
      content: item.content,
      likeCount: item.likedCount,
      time: item.time,
      liked: item.liked,
      nickname: item.user.nickname,
      commentId: item.commentId,
      userId: item.user.userId
    })
  })
  hotPlaylistComment.value = []
  res.data.hotComments.forEach((item) => {
    hotPlaylistComment.value.push({
      avatarUrl: item.user.avatarUrl,
      content: item.content,
      likeCount: item.likedCount,
      time: item.time,
      liked: item.liked,
      nickname: item.user.nickname,
      commentId: item.commentId,
      userId: item.user.userId
    })
  })
  currentHotPlaylistComment.value = hotPlaylistComment.value.slice(0, 5)
}
getComment()
//4.发送评论
const submitComment = async (val) => {
  await submitCommentApi({
    content: val,
    t: 1,
    type: 2,
    id: route.query.id
  }).then((res) => {
    if (res.data.code === 200) {
      getComment()
      ElMessage.success('发表成功')
    } else {
      ElMessage.info('请登录')
    }
  })
  getComment()
}

//5.
const handleCurrentChange = (page) => {
  playlistParams.value.offset = page
  getComment()
}
</script>

<template>
  <div class="playlist-detail">
    <div class="wrapper">
      <div class="header" v-if="playlist">
        <img :src="playlist.coverImgUrl" alt="" />
        <div class="cover">
          <div class="info">
            <div class="title">{{ playlist.name }}</div>
            <div class="creator">
              <img :src="playlist.creator.avatarUrl" alt="" />
              <span class="creator-name">{{ playlist.creator.nickname }}</span>
              <span class="creator-time">
                {{ formatDayTime(playlist.createTime) }}
              </span>
            </div>
          </div>
          <div class="action-btns">
            <div class="action-btn play" @click="playAll">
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
            <div class="action-btn">
              <svg-icon
                v-if="!playlist.subscribed"
                style="font-size: 18px; margin-right: 6px"
                name="collect"
              ></svg-icon>
              {{ playlist.subscribed ? '取消收藏' : '收藏' }}({{
                formatCount(playlist.subscribedCount)
              }})
            </div>
            <div class="action-btn">
              <svg-icon
                style="font-size: 18px; margin-right: 6px"
                name="share"
              ></svg-icon>
              分享({{ formatCount(playlist.shareCount) }})
            </div>
            <div class="action-btn">
              <svg-icon
                style="font-size: 18px; margin-right: 6px"
                name="download"
              ></svg-icon>
              下载全部
            </div>
          </div>
          <div class="count">
            <span style="margin-right: 8px" class="musics">
              <span style="color: rgb(213, 213, 213)">歌曲: </span
              ><span style="color: rgb(139, 139, 139)">
                {{ playlist.trackCount }}
              </span>
            </span>
            <span class="music-plays">
              <span style="color: rgb(213, 213, 213)">播放: </span
              ><span style="color: rgb(139, 139, 139)">
                {{ formatCount(playlist.playCount) }}</span
              >
            </span>
          </div>
          <div class="desc">
            <div style="color: rgb(213, 213, 213)">简介:</div>
            <div class="words" style="color: rgb(139, 139, 139)">
              {{ playlist.description }}
            </div>
          </div>
        </div>
      </div>

      <!-- 大tab用路由, 小tab组件切换 -->
      <div class="tabs">
        <div
          @click="activeTab = 'musicList'"
          class="tab"
          :class="{ active: activeTab === 'musicList' }"
        >
          歌曲列表
        </div>
        <div
          @click="activeTab = 'comment'"
          class="tab"
          :class="{ active: activeTab === 'comment' }"
        >
          评论({{ playlist ? playlist.commentCount : 0 }})
        </div>
        <div
          @click="activeTab = 'collectors'"
          class="tab"
          :class="{ active: activeTab === 'collectors' }"
        >
          收藏者
        </div>
      </div>

      <PlaylistMusics v-show="activeTab === 'musicList'"></PlaylistMusics>
      <AppComment
        v-show="activeTab === 'comment'"
        :hotMusicComment="currentHotPlaylistComment"
        :musicComment="playlistComment"
        :type="2"
        @likeComment="getComment"
        @submitComment="submitComment"
      >
        <template #isShowMore>
          <div class="btn-wrapper">
            <div
              class="more-btn"
              @click="
                () => {
                  isShowMore = !isShowMore
                  if (isShowMore) {
                    currentHotPlaylistComment = [...hotPlaylistComment]
                  } else {
                    currentHotPlaylistComment = hotPlaylistComment.slice(0, 5)
                  }
                }
              "
            >
              {{ isShowMore ? '收起评论' : '更多精彩评论' }}
            </div>
          </div>
        </template>
        <template v-slot:pagination>
          <div class="pagination-wrapper">
            <el-pagination
              @current-change="handleCurrentChange"
              size="small"
              background
              :page-size="20"
              v-model:current-page="playlistParams.offset"
              layout="prev, pager, next"
              :total="total"
            />
          </div>
        </template>
      </AppComment>
      <PlaylistLover v-show="activeTab === 'collectors'"></PlaylistLover>
    </div>
  </div>
</template>

<style scoped lang="scss">
.playlist-detail {
  .header {
    display: flex;
    padding: 10px;
    img {
      width: 180px;
      height: 180px;
      border-radius: 0.25em;
      margin-right: 12px;
    }

    .info {
      div {
        margin-bottom: 12px;
      }
      .title {
        font-size: 22px;
        font-weight: 600;
        color: var(--v-m-text-color);
      }
      .creator {
        font-size: 13px;
        display: flex;
        align-items: center;
        img {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          margin-right: 8px;
        }
        .creator-name {
          height: 100%;
          cursor: pointer;
          color: rgb(95, 172, 230);
          align-items: center;
          margin-right: 8px;
          &:hover {
            color: rgb(179, 206, 229);
          }
        }
        .creator-time {
          display: flex;
          align-items: center;
          color: rgb(139, 139, 139);
        }
      }
    }

    .action-btns {
      display: flex;
      align-items: center;
      cursor: pointer;
      margin-bottom: 12px;

      .action-btn.play {
        background-color: rgb(236, 65, 65);
        border: none;

        &:hover {
          background-color: rgb(217, 63, 63);
        }
      }

      .action-btn {
        margin-right: 12px;
        border: 1px solid rgb(75, 75, 75);
        padding: 8px 16px;
        font-size: 13px;
        border-radius: 2em;
        display: flex;
        align-items: center;

        &:hover {
          background-color: rgb(54, 54, 54);
        }
      }
    }

    .count {
      margin-top: 25px;
      font-size: 12px;
      margin-bottom: 12px;
    }

    .desc {
      font-size: 12px;
      margin-bottom: 12px;
      display: flex;
      align-items: flex-end;

      .words {
        position: relative;
        top: 1px;
        display: inline-block;
        width: 300px;
        height: 100%;
        margin-left: 4px;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
      }
    }
  }

  .tabs {
    display: flex;
    font-size: 14px;
    padding: 10px 15px 20px;

    .tab {
      margin-right: 24px;
      display: flex;
      cursor: pointer;
      align-items: center;
    }

    .active {
      padding: 3px 0;
      font-size: 18px;
      font-weight: 600;
      border-bottom: 3px solid rgb(236, 65, 65);
    }
  }
}

.btn-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 12px;
  .more-btn {
    padding: 8px 16px;
    border: 1px solid rgb(75, 75, 75);
    border-radius: 2em;
    font-size: 14px;
    cursor: pointer;
    margin-bottom: 20px;
    font-size: 14px;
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
</style>
