<script setup>
defineProps({
  topic: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <div class="topic" v-if="topic.length > 0">
    <div class="cover" v-for="item in topic" :key="item.id">
      <img :src="item.picUrl" alt="" />
      <div class="category">{{ item.category }}</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.topic {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;

  .cover {
    width: 15%;
    cursor: pointer;
    position: relative;
    border-radius: 10px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 10px;
    }

    .category {
      position: absolute;
      bottom: 10px;
      left: 6px;
      font-weight: 500;
      font-size: 14px;
    }
  }
}
</style>
