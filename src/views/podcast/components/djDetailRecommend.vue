<script setup>
import { ref } from 'vue'
import { getDjCateRecommendApi, getDjDetailApi } from '@/api/dj'
import { useRoute } from 'vue-router'

const emits = defineEmits(['handle-click'])

const route = useRoute()

const detail = ref()
async function getDjDetail() {
  const { data } = await getDjDetailApi(Number(route.query.id))
  detail.value = data.data
}
await getDjDetail()

const recommendDjs = ref([])
async function getDjCateRecommend() {
  const { data } = await getDjCateRecommendApi(detail.value.categoryId)
  recommendDjs.value = data.djRadios
}
await getDjCateRecommend()

const handleClick = (id) => {
  emits('handle-click', id)
}
</script>

<template>
  <div class="dj-detail-recommend">
    <ul>
      <li v-for="dj in recommendDjs" :key="dj.id" @click="handleClick(dj.id)">
        <img :src="dj.picUrl" alt="" />
        <div class="desc">
          <p>{{ dj.name }}</p>
          <div class="info">
            <div>
              <svg-icon
                name="play_outline"
                style="margin-right: 3px; font-size: 10px"
              ></svg-icon>
              {{ dj.playCount }}
            </div>
            <div>
              <svg-icon
                name="program"
                style="margin-right: 3px; font-size: 10px"
              ></svg-icon>
              {{ dj.programCount }}
            </div>
            <div>{{ dj.dj.nickname }}</div>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.dj-detail-recommend {
  padding: 20px 10px;
  ul {
    display: flex;
    flex-wrap: wrap;
    li {
      display: flex;
      width: 48%;
      align-items: center;
      margin-bottom: 20px;
      cursor: pointer;
      border-radius: 10px;

      img {
        width: 60px;
        height: 60px;
        border-radius: 10px;
        margin-right: 12px;
      }

      .desc {
        font-size: 14px;

        .info {
          margin-top: 12px;
          margin-bottom: 10px;
          font-size: 12px;
          color: var(--v-m-text-dark-color);
          display: flex;
          align-items: center;

          & > div {
            display: flex;
            align-items: center;
            margin-right: 10px;
          }
        }
      }
    }
  }
}
</style>
