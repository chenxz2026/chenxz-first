<script setup>
const props = defineProps({
  item: {
    type: Object,
    default: () => ({
      id: 0,
      name: '',
      picUrl: ''
    })
  }
})
</script>

<template>
  <div class="singer-cover">
    <img :src="props.item.picUrl" />
    <div class="name">{{ props.item.name }}</div>
  </div>
</template>

<style lang="scss" scoped>
.singer-cover {
  margin-top: 10px;
  margin-bottom: 10px;
  cursor: pointer;

  img {
    width: 100%;
    height: 150px;
    border-radius: 10px;
    background-size: 100% 100%;
  }

  .name {
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: var(--v-m-text-color);
    &:hover {
      color: var(--v-m-text-active-color);
    }
  }
}
</style>
