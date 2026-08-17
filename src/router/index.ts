import { createRouter, createWebHistory } from 'vue-router'
import NProgress from 'nprogress'
// 引入 NProgress 官方默认 CSS 样式
import 'nprogress/nprogress.css'

// 全局配置：关闭右上角旋转的加载圆圈（可选，根据需求设置）
NProgress.configure({ showSpinner: false })

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/views/layout/index.vue'),
      redirect: '/find-music',
      children: [
        /* 1.发现音乐 */
        {
          path: '/find-music',
          component: () => import('@/views/findMusic/index.vue'),
          redirect: '/find-music/personal-recommend',
          children: [
            {
              path: 'personal-recommend',
              component: () => import('@/views/findMusic/personalRecommend.vue')
            },
            {
              path: 'custom',
              component: () => import('@/views/findMusic/custom.vue')
            },
            {
              path: 'playlist',
              component: () => import('@/views/findMusic/playlist.vue')
            },
            {
              path: 'rank',
              component: () => import('@/views/findMusic/rank.vue')
            },
            {
              path: 'singer',
              component: () => import('@/views/findMusic/singer.vue')
            },
            {
              path: 'new-songs',
              component: () => import('@/views/findMusic/newSongs.vue')
            }
          ]
        },

        /* 2.播客 */
        {
          path: 'podcast',
          component: () => import('@/views/podcast/index.vue')
        },
        //2.1 -- dj列表
        {
          path: 'dj-list',
          component: () => import('@/views/podcast/djList.vue')
        },
        //2.2 -- dj详情
        {
          path: 'dj-detail',
          component: () => import('@/views/podcast/djDetail.vue')
        },

        //3.视频
        {
          path: 'mv',
          component: () => import('@/views/mv/index.vue'),
          children: [
            {
              path: 'video',
              component: () => import('@/views/mv/video.vue')
            },
            {
              path: '',
              component: () => import('@/views/mv/mv.vue')
            }
          ]
        },
        //3.1视频详情
        {
          path: 'mv-detail',
          component: () => import('@/views/mv/mvDetail.vue')
        },
        //3.2视频排行榜
        {
          path: 'mv-rank-all',
          component: () => import('@/views/mv/components/rankAll.vue')
        },

        //4.关注
        {
          path: 'follow',
          component: () => import('@/views/follow/index.vue')
        },
        //5.私人漫游
        {
          path: 'private-fm',
          component: () => import('@/views/privateFM/index.vue')
        },
        //6.个人主页
        {
          path: 'user',
          component: () => import('@/views/user/index.vue')
        },
        //n.歌单详情
        {
          path: 'playlist-detail',
          component: () => import('@/views/playlistDetail/playlistDetail.vue')
        },
        //n+1.搜索结果
        {
          path: 'search',
          component: () => import('@/views/searchResult/index.vue'),
          redirect: '/search/single-music',
          children: [
            {
              path: 'single-music',
              component: () =>
                import('@/views/searchResult/components/singleMusic.vue')
            },
            {
              path: 'singer',
              component: () =>
                import('@/views/searchResult/components/singer.vue')
            },
            {
              path: 'lyrics',
              component: () =>
                import('@/views/searchResult/components/lyrics.vue')
            }
          ]
        }
      ]
    }
  ]
})

// 全局前置守卫：跳转开始，开启进度条
// eslint-disable-next-line @typescript-eslint/no-unused-vars
router.beforeEach((to, from) => {
  NProgress.start()
})

// 全局后置守卫：跳转结束，关闭进度条
router.afterEach(() => {
  NProgress.done()
})

export default router
