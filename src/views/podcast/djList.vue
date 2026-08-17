<script setup>
import { getCategoryDjListApi } from '@/api/dj'
import { useRoute, useRouter } from 'vue-router'
import SubTitle from '@/components/SubTitle/subTitle.vue'
import { ref } from 'vue'

const title = ref(history.state?.categoryName)
const route = useRoute()

//1.获取dj
const djList = ref([])
const getCategoryDjList = async () => {
  const res = await getCategoryDjListApi({
    cateId: Number(route.query.id)
  })
  djList.value = res.data.djRadios
}
getCategoryDjList()

//2.goDjDetail
const router = useRouter()
const goDjDetail = (id) => {
  // 跳转到 DJ 详情页

  router.push({
    path: '/dj-detail',
    query: { id }
  })
}
</script>

<template>
  <div class="dj-list px-15px">
    <SubTitle :title="title" :enabled="false"></SubTitle>
    <ul class="flex flex-wrap">
      <li
        v-for="dj in djList"
        :key="dj.id"
        class="w-45% flex items-center mr-15px mb-25px"
        @click="goDjDetail(dj.id)"
      >
        <img
          :src="dj?.picUrl"
          class="w-134px h-134px rounded mr-12px cursor-pointer"
        />
        <section style="font-size: 14px; color: var(--v-m-text-dark-color)">
          <h3 class="text-16px font-bold" style="color: var(--v-m-text-color)">
            {{ dj?.name }}
          </h3>
          <div class="mt-24px mb-12px text-14px">
            {{ dj?.rcmdtext }}
          </div>
          <div>
            <span class="text-12px">声音：{{ dj?.programCount }}， </span>
            <span class="text-12px">收藏：{{ dj?.subCount }}</span>
          </div>
        </section>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss"></style>
