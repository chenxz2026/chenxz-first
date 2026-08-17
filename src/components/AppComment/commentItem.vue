<script setup>
import { useRoute, useRouter } from 'vue-router'
import { likeCommentApi } from '@/api/comment.ts'
import { formateTime } from '@/utils/timeFormat'
import SvgIcon from '../SvgIcon/svgIcon.vue'
const props = defineProps({
  comment: {
    type: Object,
    default: () => ({
      avatarUrl: String,
      content: String,
      likeCount: Number,
      time: String,
      liked: Boolean,
      nickname: String,
      commentId: Number,
      userId: Number
    })
  },
  type: {
    type: Number,
    default: 0
  },
  id: {
    type: [String, Number],
    default: 0
  }
})

//1.点赞
const route = useRoute()
const emits = defineEmits(['likeComment'])
const likeComment = async (test) => {
  console.log(test)

  const t = props.comment.liked ? 0 : 1
  const res = await likeCommentApi({
    id: String(route.query.id || props.id),
    cid: props.comment.commentId,
    type: props.type,
    t
  })
  const message = props.comment.liked ? '取消点赞成功' : '点赞成功'
  if (res.data.code === 200) {
    ElMessage.success(message)
    emits('likeComment')
  } else {
    ElMessage.info(res.data.msg)
  }
}

//2.跳转至个人详情
const router = useRouter()
const gotoUserDetail = (userId) => {
  router.push({
    path: '/user',
    query: { id: userId }
  })
}
</script>

<template>
  <div class="comment-item">
    <img
      v-img-lazy="comment.avatarUrl"
      @click="gotoUserDetail(comment.userId)"
    />
    <div class="content-wrapper">
      <div class="content">
        <span class="nickname" @click="gotoUserDetail(comment.userId)"
          >{{ comment.nickname }} :
        </span>
        <span>{{ comment.content }}</span>
      </div>
      <div class="time">{{ formateTime(comment.time) }}</div>
    </div>
    <div class="actions">
      <div class="svg warn">
        举报
        <el-divider
          style="border-left: none; background-color: rgb(73, 73, 66)"
          direction="vertical"
        />
      </div>
      <div class="svg" @click="likeComment(comment.liked)">
        <svg-icon
          v-if="comment.liked"
          name="unlike"
          style="
            margin-right: 3px;
            font-size: 11px;
            position: relative;
            top: 2px;
          "
        ></svg-icon>
        <svg-icon v-else name="dianzan" style="margin-right: 3px"></svg-icon>
        {{ comment.likeCount }}
      </div>
      <el-divider
        style="border-left: none; background-color: rgb(73, 73, 66)"
        direction="vertical"
      />
      <svg-icon class="svg" name="share"></svg-icon>
      <el-divider
        style="border-left: none; background-color: rgb(73, 73, 66)"
        direction="vertical"
      />
      <svg-icon class="svg" name="comment"></svg-icon>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.comment-item {
  padding: 14px 0 20px 0;
  border-bottom: 1px solid rgb(54, 54, 54);
  width: 100%;
  overflow-y: hidden;
  display: flex;
  align-items: center;
  position: relative;
  img {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    margin-right: 12px;
    cursor: pointer;
  }

  .content-wrapper {
    font-size: 12px;
    position: relative;
    flex: 1;
    height: 36px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-right: 3px;
    .content {
      .nickname {
        color: rgb(78, 153, 230);
        cursor: pointer;
      }
    }
    .time {
      margin-top: 3px;
      color: var(--v-m-text-dark-color);
      font-size: 11px;
    }
  }

  .actions {
    position: absolute;
    right: 12px;
    bottom: 6px;
    display: flex;
    align-items: center;
    .svg {
      display: flex;
      align-items: center;
      font-size: 12px;
      cursor: pointer;
      color: var(--v-m-text-dark-color);
    }
    .svg-icon {
      font-size: 13px;
    }
    .warn {
      opacity: 0;
      transition: all 0.2s ease 0.1s;
      &:hover {
        color: var(--v-m-text-color);
      }
    }
  }

  &:hover .warn {
    opacity: 1 !important;
  }
}
</style>
