<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

defineOptions({
  name: 'Mv'
})
const route = useRoute()
const router = useRouter()
const tabs = ref([
  {
    tab: '视频',
    path: '/mv/video'
  },
  {
    tab: 'MV',
    path: '/mv'
  }
])

const handleClick = (path) => {
  // 跳转到对应的路由
  if (route.path !== path) {
    router.push(path)
  }
}
</script>

<template>
  <div class="mv">
    <div class="wrapper">
      <div class="tabs">
        <div
          class="tab"
          v-for="(item, index) in tabs"
          :key="index"
          :class="{ active: route.path === item.path }"
          @click="handleClick(item.path)"
        >
          {{ item.tab }}
        </div>
      </div>

      <RouterView> </RouterView>
    </div>
  </div>
</template>

<style scoped lang="scss">
.mv {
  .wrapper {
    padding: 20px 30px;
    max-width: 1098px;
    min-width: 765px;
    width: 75vw;
    margin: 0 auto;
    .tabs {
      display: flex;
      align-items: center;
      .tab {
        margin-right: 20px;
        color: rgb(181, 181, 181);
        padding-bottom: 3px;

        &.active {
          font-weight: 600;
          font-size: 20px;
          color: rgb(213, 213, 213);
          border-bottom: 3px solid rgb(236, 65, 65);
        }
      }
    }
  }
}
</style>
