<script setup>
import PlaylistCover from '@/components/PlaylistCard/playlistCover.vue'
const props = defineProps({
  item: {
    type: Object,
    default: () => ({})
  }
})
</script>

<template>
  <div class="global-rank">
    <PlaylistCover :cover="props.item" :width="'100%'"></PlaylistCover>
  </div>
</template>
