import { type Ref, nextTick } from 'vue'

import _ from 'lodash'
export function useScroll(ele: Ref<HTMLElement>, fn) {
  const onScroll = () => {
    // 🎯 防御性检查：DOM 为空或尚未挂载时直接返回，避免报错
    if (!ele.value) return
    nextTick(() => {
      const offsetHeight = ele.value.offsetHeight
      const scrollTop = ele.value.scrollTop
      const scrollHeight = ele.value.scrollHeight
      if (offsetHeight + scrollTop - scrollHeight >= -1) {
        // 滚动到底部执行回调
        fn()
      }
    })
  }
  // 监听scroll事件
  window.addEventListener('scroll', _.debounce(onScroll, 500), true)
}
