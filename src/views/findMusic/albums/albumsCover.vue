<script setup>
import { useRouter } from 'vue-router'
defineProps({
  item: {
    type: Object,
    default: () => ({
      id: '',
      cover: '',
      author: '',
      name: ''
    })
  }
})

const router = useRouter()

const goDetail = (id) => {
  router.push({ path: '/playlist-detail', query: { id } })
}
</script>

<template>
  <div class="albums-cover">
    <div class="cover" @click="goDetail(item.id)">
      <img v-img-lazy="item.cover" alt="" />
      <div class="svg">
        <svg-icon name="play_red" class="absolute left-13px"></svg-icon>
      </div>
    </div>

    <div class="desc">
      <div class="name" @click="goDetail(item.id)">{{ item.name }}</div>
      <div class="author">{{ item.author || '群星' }}</div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.albums-cover {
  .cover {
    position: relative;

    img {
      width: 100%;
      position: relative;
      border-radius: 0.25rem;
    }

    .svg {
      opacity: 0;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: #fff;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    &:hover .svg {
      opacity: 1;
    }
  }

  .desc {
    font-size: 13px;
    .name {
      color: var(--v-m-text-color);
      margin-top: 5px;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 1;
      line-clamp: 1;
      &:hover {
        color: #fff;
      }
    }
    .author {
      font-size: 12px;
      color: var(--v-m-text-dark-color);
      margin-top: 3px;
      &:hover {
        color: #fff;
      }
    }
  }
}
</style>
