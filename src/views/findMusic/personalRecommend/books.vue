<script setup>
import PlaylistCover from '@/components/PlaylistCard/playlistCover.vue'
import { ref, computed } from 'vue'
import SubTitle from '@/components/SubTitle/subTitle.vue'
import SvgIcon from '@/components/SvgIcon/svgIcon.vue'

const showCategory = ref(false)

const props = defineProps({
  books: {
    type: Array,
    default: () => []
  }
})

//1.
//computed 处理返回特殊key值也好一点
const displayBooks = computed(() => {
  if (showCategory.value) {
    return props.books.map((item) => ({
      id: item.id,
      name: item.name,
      picUrl: item.picUrl
    }))
  } else {
    return props.books.slice(0, 4).map((item) => ({
      id: item.id,
      name: item.name,
      picUrl: item.picUrl
    }))
  }
})

//2.
const defaultBook = {
  id: 0,
  nickname: '',
  picUrl: new URL('@/assets/history.png', import.meta.url).href,
  name: '听过的有声书'
}
</script>

<template>
  <div class="books">
    <div class="title">
      <SubTitle title="听见好书" :enabled="false">
        <template #prefix>
          <SvgIcon style="font-size: 24px" name="refresh"></SvgIcon>
        </template>
      </SubTitle>
      <div class="right" @click="showCategory = !showCategory">
        <p>全部分类</p>
        <el-icon v-if="showCategory"><CaretTop /></el-icon>
        <el-icon v-else><CaretBottom /></el-icon>
      </div>
    </div>

    <div class="info">
      <PlaylistCover :cover="defaultBook" class="item"></PlaylistCover>

      <PlaylistCover
        v-for="cover in displayBooks"
        :key="cover.id"
        :cover="cover"
        class="item"
      ></PlaylistCover>
    </div>
  </div>
</template>

<style scoped lang="scss">
.books {
  width: 100%;

  .title {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .right {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 500;
      color: var(--v-m-text-color);
      border: 1px solid rgb(73, 73, 73);
      border-radius: 16px;
      min-width: 100px;
      height: 32px;
      p {
        margin-right: 3px;
      }
      &:hover {
        cursor: pointer;
      }
    }
  }

  .info {
    display: flex;
    flex-wrap: wrap;
    gap: 2%;

    .item {
      width: 18% !important;
    }
  }
}
</style>
