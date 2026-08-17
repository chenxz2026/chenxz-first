<script setup>
import PodcastCard from '@/components/PodcastCard/podcastCard.vue'

defineProps({
  hotPodcasts: {
    type: Array
  }
})
</script>

<template>
  <div class="hot-podcasts">
    <PodcastCard
      :podcast="item.program"
      v-for="item in hotPodcasts"
      :key="item.id"
      class="card"
    ></PodcastCard>
  </div>
</template>

<style scoped lang="scss">
.hot-podcasts {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  .card {
    width: 48% !important;
  }
}
</style>
