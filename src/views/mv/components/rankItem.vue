<script setup>
import { formatCount, formatAr, indexMethod } from '@/utils/index'
defineProps({
  cover: {
    type: String,
    default: ''
  },
  playCount: {
    type: Number,
    default: 0
  },
  title: {
    type: String,
    default: ''
  },
  artist: {
    type: Array,
    default: () => []
  },
  index: {
    type: Number,
    default: 0
  }
})

const emits = defineEmits(['handleClick'])

const handleClick = () => {
  emits('handleClick')
}
</script>

<template>
  <div class="rank-item">
    <div class="index">{{ indexMethod(index) }}</div>
    <div class="cover" @click="handleClick">
      <img v-img-lazy="cover" alt="" />
    </div>
    <div class="info">
      <div class="title" @click="handleClick">{{ title }}</div>
      <div class="artist">{{ formatAr(artist) }}</div>
      <div class="play-count">{{ formatCount(playCount) }}</div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.rank-item {
  display: flex;
  align-items: center;
  height: 130px;
  .index {
    text-align: center;
    width: 10%;
    color: rgba(102, 102, 102, 1);
    font-weight: 600;
    font-size: 18px;
  }
  .cover {
    width: 40%;
    margin-right: 10px;
    cursor: pointer;
    img {
      width: 100%;
      height: 90px;
      border-top-left-radius: 0.25rem;
      border-bottom-left-radius: 0.25rem;
      object-fit: cover;
    }
  }
  .info {
    width: 50%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    height: 90px;
    .title {
      font-size: 14px;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
      width: 60%;
      margin-bottom: 24px;
    }
    .artist {
      font-size: 13px;
      color: rgba(102, 102, 102, 1);

      &:hover {
        color: #8ea8af;
      }
    }
  }
}
</style>
