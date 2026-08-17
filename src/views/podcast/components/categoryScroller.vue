<script setup>
import { ref, watch } from 'vue'
import SvgIcon from '@/components/SvgIcon/svgIcon.vue'

const isScroll = ref(false)
const props = defineProps({
  program: {
    type: Array,
    default: () => []
  }
})
const showProgram = ref(props.program)

//对props来说
watch(
  () => props.program,
  (newVal) => {
    showProgram.value = newVal
  },
  { immediate: true }
)

//1.动轮
const currentIndex = ref(0)
const index = ref(0)
const handleWheel = (event) => {
  //确定滚动方向
  const delta = Math.max(-1, Math.min(1, event.deltaY || -event.detail))
  if (delta > 0) {
    if (currentIndex.value === showProgram.value.length - 5) {
      showProgram.value.push(showProgram.value[index.value])
      index.value += 1
    }
    currentIndex.value += 1
    isScroll.value = true
    setTimeout(() => {
      isScroll.value = false
    }, 0)
  } else {
    if (currentIndex.value === 0) return
    currentIndex.value -= 1
    isScroll.value = true
    setTimeout(() => {
      isScroll.value = false
    }, 0)
  }
}
</script>

<template>
  <div class="scroller">
    <div class="cover">
      <img src="/src/assets/ruler.png" alt="" />
      <div class="svg">
        <SvgIcon name="point_to"></SvgIcon>
      </div>
    </div>

    <div class="program">
      <Transition name="slider">
        <ul v-if="!isScroll" @wheel.prevent.stop="handleWheel($event)">
          <li
            v-for="(item, index) in showProgram.slice(
              currentIndex,
              currentIndex + 5
            )"
            :key="item.id"
            :class="{
              active: index === 2,
              side: index === 0 || index === 4,
              mid: index === 1 || index === 3
            }"
          >
            {{ item.name }}
          </li>
        </ul>
      </Transition>
    </div>

    <div class="pic">
      <img :src="showProgram[currentIndex + 2]?.coverUrl" alt="" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.scroller {
  height: 156px;
  display: flex;
  align-items: center;

  .cover {
    position: relative;
    img {
      width: 66px;
      height: 156px;
      position: relative;
      left: -12px;
    }

    .svg {
      font-size: 40px;
      width: 1em;
      height: 1em;
      fill: currentColor;
      overflow: hidden;
      position: absolute;
      top: 50%;
      left: 10px;
      transform: translateY(-50%);
    }
  }

  .program {
    max-width: 260px;
    height: 100%;
    overflow: hidden;
    position: relative;
    left: -8px;
    padding: 5px 0;
    // margin-right: 10px;

    ul {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      li {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .active {
        font-size: 15px;
        color: #fff;
      }

      .side {
        font-size: 12px;
        color: var(--v-m-text-dark-color);
      }

      .mid {
        font-size: 14px;
        color: var(--v-m-text-dark-color);
      }
    }
  }

  .pic {
    display: relative;
    right: -10px;
    flex: 1;
    height: 100%;
    overflow: hidden;
    position: relative;
    background-image: linear-gradient(to bottom, #e20505, #1f1f1f);
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 90%;
      height: 90%;
    }
  }
}

.slider-enter-active {
  transition: all 0.3s ease-out;
}

.slider-leave-active {
  transition: all 0.3s ease-in;
}

.slider-enter-from,
.slider-leave-to {
  transform: translateY(-30px);
}
</style>
