<script setup>
import { ref } from 'vue'
import { getDjDetailApi } from '@/api/dj'
import { useRoute } from 'vue-router'

const route = useRoute()
const detail = ref(null)
const getDjDetail = async () => {
  const res = await getDjDetailApi(route.query.id)
  detail.value = res.data.data
}
getDjDetail()
</script>

<template>
  <div class="dj-info" style="padding: 20px">
    <div class="title">电台内容简介</div>
    <p>{{ detail.desc }}</p>
    <div class="title">节目简介</div>
    <p>{{ detail.dj.description || detail.dj.nickname }}</p>
    <div class="title">主播简介</div>
    <p>{{ detail.dj.signature }}</p>
  </div>
</template>

<style scoped lang="scss">
.dj-info {
  .title {
    position: relative;
    font-weight: 600;
    &::before {
      display: inline-block;
      position: relative;
      bottom: 2px;
      content: '';
      width: 2px;
      height: 18px;
      background-color: var(--v-m-red-color);
      margin-right: 10px;
    }
  }
  p {
    margin-bottom: 20px;
    font-size: 13px;
    color: var(--v-m-text-dark-color);
  }
}
</style>
