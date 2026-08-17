<script setup>
import { getMusicCommentApi, submitCommentApi } from '@/api/comment'
import AppComment from '@/components/AppComment/index.vue'
import AppLyrics from '@/components/AppLyrics/index.vue'
import { useGlobalStore } from '@/stores/modules/global'
import { ref, watch } from 'vue'
import { getMusicUrlApi, getPrivateFmAPi } from '@/api/music'

const fms = ref([])
const currentIndex = ref(0)
const globalStore = useGlobalStore()

//1.Fm, id
const getPrivateFm = async () => {
  const res = await getPrivateFmAPi()
  fms.value = res.data.data
  globalStore.setCurPlaylist(res.data.data)
  musicParams.value.id = fms.value[currentIndex.value]?.id
}
getPrivateFm()

//2.播放
const isPlay = ref(false)
const playBtnRef = ref()
const pauseBtnRef = ref()
const playFm = async () => {
  playBtnRef.value?.classList.add('play')
  pauseBtnRef.value?.classList.remove('pause')
  setTimeout(() => {
    isPlay.value = true
  }, 1000)
  if (globalStore.curMusicId === fms.value[currentIndex.value]?.id) {
    globalStore.audioPlay()
    return
  } else {
    const res = await getMusicUrlApi({
      id: fms.value[currentIndex.value]?.id,
      level: globalStore.curMusicLevel
    })
    globalStore.setAudioUrlAndId(
      res.data.data[0].url,
      fms.value[currentIndex.value].id
    )
    globalStore.audioPlay()
  }
}
const pauseFm = () => {
  globalStore.audioPause()
  playBtnRef.value?.classList.remove('play')
  pauseBtnRef.value?.classList.add('pause')
  setTimeout(() => {
    isPlay.value = false
  }, 1000)
}

//3.评论
const musicComment = ref([])
const hotMusicComment = ref([])
const isShowMore = ref(false)
const currentHotMusivComment = ref([])
const total = ref(0)

const musicParams = ref({
  id: 0,
  limit: 60,
  offset: 1
})
const getComment = async () => {
  const res = await getMusicCommentApi({
    id: musicParams.value.id,
    offset: (musicParams.value.offset - 1) * musicParams.value.limit,
    limit: musicParams.value.limit
  })
  total.value = res.data.total

  musicComment.value = []
  res.data.comments.forEach((item) => {
    musicComment.value.push({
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
  hotMusicComment.value = []
  res.data.hotComments.forEach((item) => {
    hotMusicComment.value.push({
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
  currentHotMusivComment.value = hotMusicComment.value.slice(0, 5)
}

//4.发送评论
const submitComment = async (val) => {
  await submitCommentApi({
    content: val,
    t: 1,
    type: 0,
    id: fms.value[currentIndex.value].id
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
  musicParams.value.offset = page
  getComment()
}

//6.

watch(
  () => musicParams.value.id,
  (newId) => {
    if (newId) {
      getComment()
    }
  }
)
</script>

<template>
  <div class="private-fm">
    <div class="page">
      <!-- 电台 -->
      <section class="fm">
        <section class="left">
          <div class="cover">
            <img :src="fms[currentIndex]?.album?.picUrl" />
            <span
              ref="playBtnRef"
              v-if="!isPlay"
              @click="playFm"
              class="play-btn"
            >
              <svg-icon name="play_red"></svg-icon>
            </span>
            <span
              ref="pauseBtnRef"
              v-if="isPlay"
              @click="pauseFm"
              class="pause-btn"
            >
              <svg-icon name="pause_red"></svg-icon>
            </span>
          </div>
          <div class="action-btns">
            <span>
              <svg-icon style="font-size: 22px" name="like_outline"></svg-icon>
            </span>
            <span>
              <svg-icon style="font-size: 18px" name="delete"></svg-icon>
            </span>
            <span>
              <svg-icon
                class="relative start-2px"
                style="font-size: 16px"
                name="play_outline"
              ></svg-icon>
            </span>
            <span>
              <svg-icon style="font-size: 18px" name="more"></svg-icon>
            </span>
          </div>
        </section>

        <section class="lyrics">
          <AppLyrics
            :id="Number(fms[currentIndex]?.id)"
            v-if="fms[currentIndex]?.id"
          ></AppLyrics>
        </section>
      </section>

      <!-- 评论 -->
      <div class="comment">
        <AppComment
          :hotMusicComment="currentHotMusivComment"
          :musicComment="musicComment"
          :type="0"
          :id="fms[currentIndex]?.id"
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
                      currentHotMusivComment = [...hotMusicComment]
                    } else {
                      currentHotMusivComment = hotMusicComment.slice(0, 5)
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
                v-model:current-page="musicParams.offset"
                layout="prev, pager, next"
                :total="total"
              />
            </div>
          </template>
        </AppComment>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.private-fm {
  .page {
    padding: 20px 30px;
    max-width: 860px;
    min-width: 665px;
    width: 75vw;
    margin: 0 auto;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    .fm {
      width: 600px;
      display: flex;
      justify-content: center;
      .left {
        margin: 50px 20px 0 0;
        .cover {
          position: relative;
          img {
            position: relative;
            width: 300px;
            height: 300px;
            border-top-left-radius: 0.25rem;
            border-bottom-left-radius: 0.25rem;
          }
          span {
            position: absolute;
            opacity: 0.8;
            width: 50px;
            height: 50px;
            --un-bg-opacity: 1;
            background-color: rgba(255, 255, 255, var(--un-bg-opacity));
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            .svg-icon {
              font-size: 20px;
              width: 1em;
              height: 1em;
              fill: currentColor;
              overflow: hidden;
              position: relative;
              left: 2px;
            }
          }

          .play-btn {
            top: 50%;
            transform: translate(-50%, -50%);
            left: 50%;
          }
          .pause-btn {
            width: 40px;
            height: 40px;
            bottom: 10px;
            right: 10px;
            .svg-icon {
              left: 0px;
            }
          }
        }

        .action-btns {
          display: flex;
          justify-content: space-between;
          margin: 30px 0;
          span {
            --un-bg-opacity: 1;
            border: 1px solid rgba(64, 64, 64, var(--un-border-opacity));
            --un-border-opacity: 1;
            background-color: rgba(57, 57, 57, var(--un-bg-opacity));
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            .svg-icon {
              font-size: 22px;
            }
          }
        }
      }

      .lyrics {
        margin-left: 20px;
        flex: 1;
        max-width: 300px;
      }
    }

    .comment {
      width: 100%;
      padding: 20px 30px;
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

  .play {
    animation: play-out 1s ease;
  }
  @keyframes play-out {
    0% {
      transform: translate(0px, 0px);
      scale: (1);
    }
    100% {
      transform: translate(120px, 120px);
      scale: (0.8);
    }
  }

  .pause {
    animation: pause-out 1s ease;
  }
  @keyframes pause-out {
    0% {
      transform: translate(0px, 0px);
      scale: (1);
    }
    100% {
      transform: translate(-100px, -100px);
      scale: (1.2);
    }
  }
}
</style>
