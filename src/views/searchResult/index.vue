<script setup>
import { useRoute, useRouter } from 'vue-router'
import { ref, watch, computed } from 'vue'

const router = useRouter()
const route = useRoute()
const keyword = ref('')
keyword.value = route.query.keywords

const tabs = ref([
  {
    tab: '单曲',
    path: '/search/single-music'
  },
  {
    tab: '歌手',
    path: '/search/singer'
  },
  {
    tab: '专辑',
    path: '/search/album'
  },
  {
    tab: '视频',
    path: '/search/video'
  },
  {
    tab: '歌单',
    path: '/search/playlist'
  },
  {
    tab: '歌词',
    path: '/search/lyrics'
  },
  {
    tab: '播客',
    path: '/search/dj'
  },
  {
    tab: '声音',
    path: '/search/program'
  },
  {
    tab: '用户',
    path: '/search/user'
  }
])

watch(
  () => route.query.keywords,
  (newKeyword) => {
    keyword.value = newKeyword
    if (!newKeyword) {
      router.replace('/find-music')
    }
  },
  { immediate: true }
)

const currentIndex = computed(() => {
  return tabs.value.findIndex((tab) => route.path.includes(tab.path))
})

//1.处理点击跳转
const handleClick = (path) => {
  // 跳转到对应的搜索结果页面

  router.push({ path, query: { keywords: keyword.value } })
}
</script>

<template>
  <div class="search-result">
    <div class="wrapper">
      <header>
        <span>搜索</span>
        <span>{{ keyword }}</span>
      </header>

      <div class="tabs">
        <div
          class="tab"
          v-for="(item, index) in tabs"
          :key="index"
          :class="{ active: index === currentIndex }"
          @click="handleClick(item.path)"
        >
          {{ item.tab }}
        </div>
      </div>

      <RouterView></RouterView>
    </div>
  </div>
</template>

<style scoped lang="scss">
.search-result {
  .wrapper {
    padding: 10px;
    header {
      display: flex;
      align-items: flex-end;
      font-weight: 700;
      span {
        font-size: 20px;
        margin-right: 5px;
      }

      span:nth-child(2) {
        font-size: 21px;
      }
    }

    .tabs {
      margin: 20px 0;
      display: flex;
      align-items: center;

      .tab {
        margin-right: 20px;
        color: #b5b5b5;
        padding-bottom: 3px;
        cursor: pointer;
      }

      .tab.active {
        font-weight: 600;
        font-size: 20px;
        color: rgb(213, 213, 213);
        border-bottom: 3px solid rgb(236, 65, 65);
      }
    }
  }
}
</style>
