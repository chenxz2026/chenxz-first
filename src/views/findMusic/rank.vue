<script setup>
import GlobalRank from './rank/globalRank.vue'
import { getMusicRanksApi } from '@/api/playlist'
import { ref } from 'vue'
import OfficialRank from '@/views/findMusic/rank/officialRank.vue'
import SubTitle from '@/components/SubTitle/subTitle.vue'

const officialRanks = ref([])
const globalRanks = ref([])

// 1.
const getMusicRanks = async () => {
  const res = await getMusicRanksApi()
  officialRanks.value = res.data.list.slice(0, 4)
  globalRanks.value = res.data.list.slice(4, res.data.list.length)
  console.log(officialRanks.value)
}
getMusicRanks()
</script>

<template>
  <div class="rank">
    <!-- 1.官方榜 -->
    <SubTitle title="官方榜"></SubTitle>
    <OfficialRank
      :item="item"
      v-for="item in officialRanks"
      :key="item.id"
    ></OfficialRank>
    <!-- 2.全球榜 -->
    <SubTitle title="全球榜"></SubTitle>

    <div class="global-rank">
      <GlobalRank
        :item="item"
        v-for="item in globalRanks.map((item) => {
          return {
            id: item.id,
            playcount: item.playCount,
            name: item.name,
            picUrl: item.coverImgUrl,
            path: '/playlist-detail'
          }
        })"
        :key="item.id"
        class="item"
      ></GlobalRank>
      <div class="item"></div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.rank {
  padding: 15px 30px;
  max-width: 1098px;
  min-width: 765px;
  width: 75vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0 auto;

  .global-rank {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;

    .item {
      width: 18%;
      margin-bottom: 10px;
    }
  }
}
</style>
