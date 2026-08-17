<script setup>
import { formatCount } from '@/utils/index'
import { useRoute } from 'vue-router'
import { getDjDetailApi } from '@/api/dj'
import { ref } from 'vue'

//1.
const route = useRoute()
const detail = ref({})
const getDjDetail = async () => {
  const res = await getDjDetailApi(Number(route.query.id))
  detail.value = res.data.data
}
getDjDetail()
</script>

<template>
  <div class="header">
    <img :src="detail.picUrl" alt="" />
    <div class="info">
      <div class="name">
        <span>{{ detail.rcmdText }}</span>
        {{ detail.name }}
      </div>
      <div class="nickname">
        <img :src="detail.dj?.avatarUrl" alt="" />
        {{ detail.dj?.nickname }}
      </div>
      <div class="actions">
        <div class="action-btn play">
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
            style="font-size: 18px; margin-right: 6px"
            name="collect"
          ></svg-icon>
          收藏({{ formatCount(detail.subCount) }})
        </div>
        <div class="action-btn">
          <svg-icon
            style="font-size: 18px; margin-right: 6px"
            name="share"
          ></svg-icon>
          分享({{ formatCount(detail.shareCount) }})
        </div>
      </div>
      <div class="desc">
        <span>{{ detail.category }}</span>
        {{ detail.desc }}
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.header {
  padding: 10px;
  display: flex;
  img {
    width: 184px;
    height: 184px;
    border-radius: 10px;
    margin-right: 20px;
  }

  .info {
    .name {
      font-size: 20px;
      font-weight: 600;
      margin-bottom: 12px;
      span {
        padding: 3px;
        border: 1px solid rgb(224, 60, 52);
        color: rgb(224, 60, 52);
        font-size: 12px;
        border-radius: 3px;
        margin: 0 5px 5px 0;
      }
    }
    .nickname {
      display: flex;
      align-items: center;
      color: rgb(133, 185, 230);
      margin-bottom: 12px;
      font-size: 13px;
      img {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        margin-right: 6px;
      }
    }
    .actions {
      display: flex;
      align-items: center;
      cursor: pointer;
      margin-bottom: 12px;
      .play {
        background-color: rgb(236, 65, 65);
        border: none;
      }
      .action-btn {
        margin-right: 12px;
        border: 1px solid rgb(75, 75, 75);
        padding: 8px 16px;
        font-size: 13px;
        border-radius: 2em;
        display: flex;
        align-items: center;
      }
    }
    .desc {
      width: 350px;
      line-height: 24px;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
      line-clamp: 3;
      word-wrap: break-all;
      margin-bottom: 12px;
      font-size: 13px;
      color: var(--v-m-text-color);
      span {
        padding: 3px;
        border: 1px solid rgb(224, 60, 52);
        color: rgb(224, 60, 52);
        font-size: 12px;
        border-radius: 3px;
        margin: 0 5px 5px 0;
      }
    }
  }
}
</style>
