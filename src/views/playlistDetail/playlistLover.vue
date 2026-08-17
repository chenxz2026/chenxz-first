<script setup>
import { useRoute, useRouter } from 'vue-router'
import { getPlaylistLoverApi } from '@/api/playlist'
import { ref } from 'vue'

const route = useRoute()
const lovers = ref([])
const getPlaylistLover = async () => {
  const res = await getPlaylistLoverApi({
    id: String(route.query.id),
    limit: 60,
    offset: 1
  })

  lovers.value = res.data.subscribers
}
getPlaylistLover()

const router = useRouter()
const gotoUserDetail = (userId) => {
  router.push({
    path: '/user',
    query: { id: userId }
  })
}
</script>

<template>
  <div class="playlist-lover">
    <div class="lover" v-for="lover in lovers" :key="lover.userId">
      <img
        :src="lover.avatarUrl"
        alt=""
        @click="gotoUserDetail(lover.userId)"
      />
      <div class="info">
        <div class="name">
          {{ lover.nickname }}
          <svg-icon
            :name="
              lover.gender === 1 ? 'man' : lover.gender === 0 ? '' : 'woman'
            "
          >
          </svg-icon>
        </div>
        <div class="desc" v-if="lover.description">
          {{ lover.description ?? '' }}
        </div>
        <div class="signature" v-if="lover.signature">
          {{ lover.signature ?? '' }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.playlist-lover {
  padding: 20px 10px 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  .lover {
    width: 350px;
    display: flex;
    align-items: center;
    margin-bottom: 30px;
    img {
      width: 88px;
      height: 88px;
      border-radius: 50%;
      cursor: pointer;
      margin-right: 12px;
    }
    .info {
      .name {
        font-size: 14px;
        color: var(--v-m-text-color);
        &:hover {
          color: var(--v-m-text-active-color);
        }
      }
      .desc {
        width: 180px;
        color: var(--v-m-text-dark-color);
        margin-top: 5px;
        font-size: 12px;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        overflow: hidden;
        word-break: break-all;
      }
      .signature {
        width: 180px;
        color: var(--v-m-text-dark-color);
        margin-top: 5px;
        font-size: 12px;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        overflow: hidden;
        word-break: break-all;
      }
    }
  }
}
</style>
