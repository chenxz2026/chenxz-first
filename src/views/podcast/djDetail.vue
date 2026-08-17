<script setup>
import DjDetailPrograms from './components/djDetailPrograms.vue'
import DjDetailHeader from './components/djDetailHeader.vue'
import DjDetailRecommend from './components/djDetailRecommend.vue'
import DjDetailInfo from './components/djDetailInfo.vue'
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const activeTab = ref('programs')
const router = useRouter()
const route = useRoute()
const goToDetail = (id) => {
  router.push({ path: '/dj-detail', query: { id } })
  activeTab.value = 'programs'
}
</script>

<template>
  <div class="dj-detail" :key="route.query.id">
    <DjDetailHeader></DjDetailHeader>
    <div class="tabs">
      <div
        @click="activeTab = 'detail'"
        class="tab"
        :class="{ active: activeTab === 'detail' }"
      >
        详情
      </div>
      <div
        @click="activeTab = 'programs'"
        class="tab"
        :class="{ active: activeTab === 'programs' }"
      >
        声音
      </div>
      <div
        @click="activeTab = 'recommend'"
        class="tab"
        :class="{ active: activeTab === 'recommend' }"
      >
        推荐
      </div>
    </div>
    <DjDetailPrograms v-if="activeTab === 'programs'"></DjDetailPrograms>
    <DjDetailInfo v-if="activeTab === 'detail'"></DjDetailInfo>
    <Suspense v-if="activeTab === 'recommend'">
      <template #default>
        <DjDetailRecommend @handle-click="goToDetail"></DjDetailRecommend>
      </template>
      <template #fallback>
        <div>Loading...</div>
      </template>
    </Suspense>
  </div>
</template>

<style scoped lang="scss">
.dj-detail {
  .tabs {
    display: flex;
    align-items: center;
    padding: 0px 15px 10px;
    .tab {
      cursor: pointer;
      margin-right: 24px;
      &.active {
        padding: 3px 0;
        font-size: 18px;
        font-weight: 600;
        border-bottom: 3px solid rgb(236, 65, 65);
      }
    }
  }
}
</style>
