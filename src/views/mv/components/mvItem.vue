<script setup>
import { formatCount, formatAr } from '@/utils/index'
const props = defineProps({
  coverUrl: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: ''
  },
  playCount: {
    type: Number,
    default: 0
  },
  artist: {
    type: Array,
    default: () => []
  }
})

const emits = defineEmits(['handleClick'])
const handleClick = () => {
  emits('handleClick')
}
</script>

<template>
  <div class="mb-20px">
    <div class="cover relative cursor-pointer">
      <img
        v-img-lazy="props.coverUrl"
        class="w-100% h-150px rounded-2 relative"
        style="object-fit: cover"
        @click.prevent.stop="handleClick"
      />
      <span
        class="flex items-center absolute top-5px right-10px"
        style="font-size: 13px"
        ><svg-icon
          style="font-size: 10px; margin-right: 3px"
          name="play_red"
        ></svg-icon
        >{{ formatCount(props.playCount) }}</span
      >
    </div>
    <div
      class="py-5px cursor-pointer hover:text-#fff"
      style="font-size: 15px"
      @click="handleClick"
    >
      {{ props.title }}
    </div>
    <div
      class="text-#878787 hover:text-#afafaf cursor-pointer"
      style="font-size: 12px"
    >
      {{ formatAr(props.artist) }}
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
