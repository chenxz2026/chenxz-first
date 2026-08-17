<script setup>
import SvgIcon from '@/components/SvgIcon/svgIcon.vue'

defineProps({
  exclusive: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <div class="exclusive" v-if="exclusive.length > 0">
    <div class="item" v-for="item in exclusive" :key="item.id">
      <div class="cover">
        <img :src="item.picUrl" />
        <div class="svg">
          <SvgIcon name="play" style="font-size: 12px"></SvgIcon>
        </div>
      </div>

      <div class="name">
        {{ item.name }}
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.exclusive {
  display: flex;
  justify-content: space-between;

  .item {
    width: 32%;

    .cover {
      position: relative;
      cursor: pointer;

      img {
        width: 100%;
        border-radius: 10px;
      }

      .svg {
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        top: 6px;
        left: 6px;
        border-radius: 50%;
        border: 1px solid rgb(226, 226, 226);
      }
    }

    .name {
      margin-top: 6px;
      width: 100%;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      text-overflow: ellipsis;
      overflow: hidden;
      overflow-wrap: break-word;

      &:hover {
        color: var(--v-m-text-active-color);
      }
    }
  }
}
</style>
