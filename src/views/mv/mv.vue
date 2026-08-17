<script setup>
import RankItem from './components/rankItem.vue'
import { useRouter } from 'vue-router'
import {
  getNewMvApi,
  getMvByOrderApi,
  getOfficialMvApi,
  getMvByRankApi
} from '@/api/mv'
import SubTitle from '@/components/SubTitle/subTitle.vue'
import MvItem from './components/mvItem.vue'
import { ref } from 'vue'

const router = useRouter()
//1.最新mv
const newMvs = ref([])
const getNewMv = async () => {
  const res = await getNewMvApi({ limit: 6 })
  newMvs.value = res.data.data
}
getNewMv()

//2.最热mv
const hotMvs = ref([])
const getMvByOrder = async () => {
  const res = await getMvByOrderApi({ order: '最热', limit: 6 })
  hotMvs.value = res.data.data
}
getMvByOrder()

//3.网易出品
const officialMvs = ref([])
const getOfficialMvs = async () => {
  const res = await getOfficialMvApi()
  officialMvs.value = res.data.data
}
getOfficialMvs()
//4.跳转至mv-detail
const gotoMvDetail = (id) => {
  // 跳转至mv-detail页面的逻辑
  router.push({
    path: '/mv-detail',
    query: {
      id,
      type: 1
    }
  })
}
//5.rankMvs
const rankMvs = ref([])
const getRankMvs = async () => {
  const res = await getMvByRankApi({ limit: 10 })
  rankMvs.value = res.data.data
  console.log(rankMvs.value)
}
getRankMvs()
</script>

<template>
  <div class="mv mt-30px">
    <section style="font-size: 14px" class="mb-30px">
      <SubTitle title="最新MV"></SubTitle>
      <div class="list flex flex-wrap justify-between mt-5px">
        <MvItem
          class="w-32%"
          v-for="(mv, index) in newMvs"
          :key="index"
          :coverUrl="mv.cover"
          :title="mv.name"
          :playCount="mv.playCount"
          :artist="mv.artists"
          @handleClick="gotoMvDetail(mv.id)"
        ></MvItem>
      </div>
    </section>
    <section style="font-size: 14px" class="mb-30px">
      <SubTitle title="最热MV"></SubTitle>
      <div class="list flex flex-wrap justify-between mt-5px">
        <MvItem
          class="w-32%"
          v-for="(mv, index) in hotMvs"
          :key="index"
          :coverUrl="mv.cover"
          :title="mv.name"
          :playCount="mv.playCount"
          :artist="mv.artists"
          @handleClick="gotoMvDetail(mv.id)"
        ></MvItem>
      </div>
    </section>
    <section style="font-size: 14px">
      <SubTitle title="网易出品"></SubTitle>
      <div class="list flex flex-wrap justify-between mt-5px">
        <MvItem
          class="w-32%"
          v-for="(mv, index) in officialMvs"
          :key="index"
          :coverUrl="mv.cover"
          :title="mv.name"
          :playCount="mv.playCount"
          :artist="mv.artists"
          @handleClick="gotoMvDetail(mv.id)"
        ></MvItem>
      </div>
    </section>

    <div class="rank-ten">
      <SubTitle
        title="MV排行榜"
        @click="router.push('/mv-rank-all')"
      ></SubTitle>
      <div class="items">
        <RankItem
          v-for="(item, index) in rankMvs"
          :key="index"
          :cover="item.cover"
          :playCount="item.playCount"
          :title="item.name"
          :artist="item.artists"
          :index="index"
          class="item"
          @handleClick="gotoMvDetail(item.id)"
        ></RankItem>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.items {
  display: flex;
  flex-wrap: wrap;
  .item {
    width: 50%;
    box-shadow: 0px 1px 1px #363636;
    &:nth-child(odd) {
      box-shadow: 1px 1px 1px #363636;
    }
    &:nth-last-child(1) {
      box-shadow: 0px 0px 0px #363636;
    }
    &:nth-last-child(2) {
      box-shadow: 1px 0px 0px #363636;
    }
  }
}
</style>
