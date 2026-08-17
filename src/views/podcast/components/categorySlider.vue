<script setup>
import { useRouter } from 'vue-router'
import { ref, computed } from 'vue'
const props = defineProps({
  categorys: {
    type: Array,
    default: () => [
      {
        name: '',
        id: null,
        picUrl: ''
      }
    ]
  }
})
const pages = computed(() => Math.ceil(props.categorys.length / 8))
const coverRef = ref(null)

//1.左移和右移
const index = ref(0)
//右移动
const handleRight = () => {
  if (index.value === 2) return
  index.value++
  // 右移动逻辑
  coverRef.value.style.transform = `translateX(${-33.33333 * index.value}%)`
}
const handleLeft = () => {
  if (index.value === 0) return
  // 左移动逻辑
  index.value--
  coverRef.value.style.transform = `translateX(${-33.33333 * index.value}%)`
}

//2.跳转至djList
const router = useRouter()
const gotoDjList = (id, categoryName) => {
  router.push({
    path: 'dj-list',
    query: {
      id
    },
    state: {
      categoryName
    }
  })
}
</script>

<template>
  <div class="slider" @click.prevent.stop="handleLeft">
    <div class="prev">
      <svg-icon
        style="font-size: 20px"
        name="left"
        :style="{ opacity: index === 0 ? 0 : 1 }"
      ></svg-icon>
    </div>
    <div class="wrapper">
      <div class="cover" ref="coverRef">
        <ul>
          <li
            v-for="category in categorys.slice(0, 8)"
            :key="category.id"
            @click="gotoDjList(category.id, category.name)"
          >
            <img :src="category.picUrl" :alt="category.name" />
            <p>{{ category.name }}</p>
          </li>
        </ul>

        <ul v-if="pages > 1 && pages <= 2">
          <li
            v-for="category in categorys.slice(8, categorys?.length)"
            :key="category.id"
          >
            <img :src="category.picUrl" :alt="category.name" />
            <p>{{ category.name }}</p>
          </li>
        </ul>

        <ul v-if="pages > 2">
          <li v-for="category in categorys.slice(8, 16)" :key="category.id">
            <img :src="category.picUrl" :alt="category.name" />
            <p>{{ category.name }}</p>
          </li>
        </ul>
        <ul v-if="pages > 2" style="align-items: normal">
          <li
            v-for="category in categorys.slice(16, categorys?.length)"
            :key="category.id"
          >
            <img :src="category.picUrl" :alt="category.name" />
            <p>{{ category.name }}</p>
          </li>
        </ul>
      </div>
    </div>
    <div class="after" @click.prevent.stop="handleRight">
      <svg-icon
        style="font-size: 20px"
        name="right"
        :style="{ opacity: index === 2 ? 0 : 1 }"
      ></svg-icon>
    </div>
  </div>
</template>

<style scoped lang="scss">
.slider {
  width: 100%;
  height: 156px;
  position: relative;
  display: flex;
  justify-content: space-between;

  .prev {
    position: relative;
    width: 25px;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 3px;
  }
  .after {
    position: relative;
    width: 25px;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 3px;
  }
  .wrapper {
    width: calc(100% - 50px);
    height: 156px;
    overflow: hidden;
    margin: 0 auto;
    .cover {
      width: 300%;
      display: flex;
      height: 156px;
      transition: all 0.5s ease-in-out;

      ul {
        width: 33.33333%;
        display: flex;
        flex-wrap: wrap;
        box-sizing: border-box;
        padding: 0px 10px;

        li {
          height: 50%;
          width: 25% !important;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          img {
            width: 42px;
          }
          p {
            font-size: 12px;
            margin: 5px;
          }
        }
      }
    }
  }
}
</style>
