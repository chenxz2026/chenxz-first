<script setup>
import { useRouter } from 'vue-router'
import { getDjCateRecommendApi } from '@/api/dj'
import SubTitle from '@/components/SubTitle/subTitle.vue'
import { ref } from 'vue'
const props = defineProps({
  name: {
    type: String,
    default: ''
  },
  cid: {
    type: Number,
    default: 0
  }
})
const router = useRouter()
const recommends = ref([])
const getDjCateRecommend = async () => {
  const res = await getDjCateRecommendApi(Number(props.cid))
  recommends.value = res.data.djRadios
}
getDjCateRecommend()

const gotoList = (id) => {
  router.push({ path: '/dj-list', query: { id } })
}
const gotoDjDetail = (id) => {
  router.push({ path: '/dj-detail', query: { id } })
}
</script>

<template>
  <div class="dj-recommend">
    <SubTitle :title="name" @click="gotoList(cid)"></SubTitle>
    <ul>
      <li v-for="recommend in recommends.slice(0, 5)" :key="recommend.id">
        <img
          v-img-lazy="recommend?.picUrl"
          @click.prevent.stop="gotoDjDetail(recommend.id)"
        />
        <div class="desc">
          <span @click.prevent.stop="gotoList(cid)">
            {{ recommend.secondCategory }}
          </span>
          {{ recommend.name }}
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.dj-recommend {
  ul {
    display: flex;
    li {
      width: 20%;
      margin: 0 15px;
      img {
        width: 100%;
        display: block;
        border-radius: 0.25rem;
      }
      &:first-child {
        margin-left: 0;
      }
      &:last-child {
        margin-right: 0;
      }

      .desc {
        width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        word-wrap: break-all;
        font-size: 14px;
        margin-top: 10px;
        padding: 1px 0;
        line-height: 20px;
        span {
          border: 1px solid rgb(128, 128, 128);
          color: rgb(128, 128, 128);
          font-size: 12px;
        }
        &:hover {
          color: var(--v-m-text-active-color);
        }
      }
    }
  }
}
</style>
