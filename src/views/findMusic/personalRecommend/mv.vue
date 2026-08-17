<script setup>
import { formatCount } from '@/utils'
import SvgIcon from '@/components/SvgIcon/svgIcon.vue'

defineProps({
  mv: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <div class="mv" v-if="mv.length > 0">
    <div class="item" v-for="item in mv" :key="item.id">
      <div class="cover">
        <img :src="item.picUrl" alt="" />
        <div class="svg">
          <SvgIcon
            style="
              font-size: 12px;
              margin-right: 3px;
              position: relative;
              top: -1px;
            "
            name="play_outline"
          ></SvgIcon>
          {{ formatCount(item.playCount) }}
        </div>
      </div>
      <div class="info">
        <div class="artistName">{{ item.artistName }}</div>
        <div class="name">{{ item.name }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.mv {
  display: flex;
  align-items: center;
  gap: 3%;

  .item {
    width: 32%;
    cursor: pointer;

    .cover {
      width: 100%;
      position: relative;
      border-radius: 10px;

      img {
        width: 100%;
        border-radius: 10px;
        position: relative;
      }

      .svg {
        display: flex;
        align-items: center;
        font-size: 13px;
        position: absolute;
        top: 6px;
        right: 6px;
      }
    }

    .info {
      font-size: 14px;
      color: var(--v-m-text-color);
      display: flex;
      gap: 10px;
    }
  }
}
</style>
