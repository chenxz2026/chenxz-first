import { useIntersectionObserver } from '@vueuse/core'

export const lazyPlugin = {
  install(app: any) {
    //懒加载指令
    app.directive('img-lazy', {
      mounted(el, binding) {
        const { stop } = useIntersectionObserver(
          el,
          ([{ isIntersecting }]) => {
            if (isIntersecting) {
              el.src = binding.value
              stop()
            }
          },
          {
            threshold: 0
          }
        )
      }
    })
  }
}
