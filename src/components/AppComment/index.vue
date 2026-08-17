<script setup>
import CommentItem from './commentItem.vue'
import { ref } from 'vue'
const commentContent = ref('')

defineProps({
  musicComment: {
    type: Array,
    default: () => []
  },
  hotMusicComment: {
    type: Array,
    default: () => []
  },
  type: {
    type: Number,
    default: 0
  },
  id: {
    type: [String, Number],
    default: ''
  }
})

const emits = defineEmits(['likeComment', 'submitComment'])
const likeComment = () => {
  emits('likeComment')
}
const submitComment = () => {
  emits('submitComment', commentContent.value)
}
</script>

<template>
  <div class="app-comment" v-if="hotMusicComment.length > 0">
    <el-input
      type="textarea"
      resize="none"
      :rows="3"
      maxlength="140"
      show-word-limit
      v-model="commentContent"
    ></el-input>
    <!-- 按钮 -->
    <div class="comment-btns">
      <div class="left">
        <svg-icon class="svg" name="topic" style="font-size: 22px"></svg-icon>
        <svg-icon
          style="font-size: 18px"
          class="svg"
          name="@"
          @click="
            () => {
              commentContent += '@'
            }
          "
        ></svg-icon>
        <svg-icon class="svg" name="smile"></svg-icon>
      </div>
      <div class="right">
        <div @click="submitComment" class="btn">发送</div>
      </div>
    </div>

    <!-- 热门评论 -->
    <h5 style="margin-bottom: 3px">热门评论</h5>
    <CommentItem
      v-for="comment in hotMusicComment"
      :key="comment.commentId"
      :comment="comment"
      :type="type"
      :id="id"
      @likeComment="likeComment"
    ></CommentItem>
    <slot name="isShowMore"></slot>

    <!-- 最新评论 -->
    <h5 style="margin-bottom: 3px">最新评论</h5>
    <CommentItem
      v-for="comment in musicComment"
      :key="comment.commentId"
      :comment="comment"
      @likeComment="likeComment"
    ></CommentItem>
    <div class="pagination-wrapper">
      <slot name="pagination"></slot>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.app-comment {
  :deep(.el-textarea) {
    .el-textarea__inner {
      background-color: rgb(58, 58, 58) !important;
      box-shadow: none !important;
      color: var(--v-m-text-color);
    }
    .el-input__count {
      background-color: transparent;
    }
  }

  .comment-btns {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 6px;

    .svg {
      font-size: 20px;
      margin-right: 6px;
      cursor: pointer;
    }

    .left {
      display: flex;
      align-items: center;
    }

    .btn {
      padding: 6px 12px;
      border: 1px solid rgb(75, 75, 75);
      border-radius: 2em;
      font-size: 14px;
      cursor: pointer;
    }
  }
}
</style>
