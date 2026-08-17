<script setup>
import DjRecommend from './djRecommend.vue'
import { ref } from 'vue'
import { getDjRecommendProgramApi, getDjCategoryApi } from '@/api/dj'
import CategoryScroller from './components/categoryScroller.vue'
import CategorySlider from './components/categorySlider.vue'

//推荐program
const program = ref([])
const getProgram = async () => {
  const res = await getDjRecommendProgramApi()
  program.value = res.data.programs
}
getProgram()

//推荐类目
const categorys = ref([])
const getCategory = async () => {
  const res = await getDjCategoryApi()
  categorys.value = res.data.categories
}
getCategory()
</script>

<template>
  <div class="podcast">
    <div class="wrapper">
      <div class="header">
        <div class="scroller">
          <CategoryScroller
            :program="
              program.map((item) => ({
                id: item.id,
                name: item.name,
                coverUrl: item.coverUrl
              }))
            "
          ></CategoryScroller>
        </div>
        <div class="slider">
          <CategorySlider
            :categorys="
              categorys.map((item) => ({
                name: item.name,
                id: item.id,
                picUrl: item.pic56x56Url
              }))
            "
          ></CategorySlider>
        </div>
      </div>
      <div class="list">
        <DjRecommend
          v-for="(category, index) in categorys"
          :key="index"
          :name="category.name"
          :cid="category.id"
        ></DjRecommend>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.podcast {
  padding: 15px;
  max-width: 1098px;
  min-width: 765px;
  width: 75vw;
  margin: 0 auto;

  .wrapper {
    .header {
      display: flex;

      .scroller {
        flex: 3;
        background: rgb(55, 45, 45);
        border-radius: 0.25rem;
        margin-right: 25px;
        padding: 2px 0;
      }

      .slider {
        flex: 2;
        background: rgb(55, 45, 45);
        border-radius: 0.25rem;
        padding: 2px 0;
        overflow: hidden;
      }
    }
  }
}
</style>
