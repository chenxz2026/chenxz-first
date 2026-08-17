<script setup>
import { useRoute, useRouter } from 'vue-router'
import { ref } from 'vue'

const route = useRoute()
const router = useRouter()

const tabs = ref([
  {
    tab: '个性推荐',
    path: '/find-music/personal-recommend'
  },
  {
    tab: '专属定制',
    path: '/find-music/custom'
  },
  {
    tab: '歌单',
    path: '/find-music/playlist'
  },
  {
    tab: '排行榜',
    path: '/find-music/rank'
  },
  {
    tab: '歌手',
    path: '/find-music/singer'
  },
  {
    tab: '最新音乐',
    path: '/find-music/new-songs'
  }
])

const handleClick = (tab) => {
  router.push(tab.path)
}
</script>

<template>
  <div class="find-music">
    <!-- 1.导航栏 -->
    <div class="index-tab">
      <span
        v-for="tab in tabs"
        :key="tab.path"
        @click="() => handleClick(tab)"
        :class="{ active: route.path.includes(tab.path) }"
      >
        {{ tab.tab }}
      </span>
    </div>
    <router-view></router-view>
  </div>
</template>

<style scoped lang="scss">
.find-music {
  position: relative;
  z-index: 1;
  width: 100%;
}

.index-tab {
  display: flex;
  align-items: center;
  padding: 10px;

  span {
    display: inline-block;
    margin-right: 20px;
    color: rgb(181, 181, 181);
    padding-bottom: 3px;
    cursor: pointer;

    &:hover {
      color: #fff !important;
    }

    &.active {
      font-weight: 600;
      font-size: 20px;
      color: rgb(213, 213, 213);
      border-bottom: 3px solid rgb(236, 65, 65);
    }
  }
}
</style>
