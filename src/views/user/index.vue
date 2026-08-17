<script setup>
import { getUserPlaylistApi } from '@/api/playlist'
import UserPlaylist from './userPlaylist.vue'
import { ChatSquare, Plus } from '@element-plus/icons-vue'
import { getUserDetailApi } from '@/api/user'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const uid = ref(route.query?.id)

//1.用户信息
const userDetail = ref(null)
const getUserDetail = async () => {
  const res = await getUserDetailApi(Number(uid.value))
  userDetail.value = res.data
}
getUserDetail()

//2.tabs
const tabs = ref([{ tab: '创建的歌单' }, { tab: '收藏的歌单' }])
const currentTab = ref('创建的歌单')

//3.sub-menu
const shiftLayoutBtns = ref(['layout_default', 'layout_row', 'layout_column'])
const currentLayout = ref('layout_default')

//4.userPlaylist
const playlist = ref([])
const getPlaylist = async () => {
  playlist.value = []
  const res = await getUserPlaylistApi({ uid: Number(uid.value) })
  if (currentTab.value === '创建的歌单') {
    playlist.value = res.data.playlist.filter((item) => {
      return item.creator.userId === Number(route.query.id)
    })
  } else {
    playlist.value = res.data.playlist.filter((item) => {
      return item.creator.userId !== Number(route.query.id)
    })
  }
  console.log(playlist.value)
}
getPlaylist()

watch(
  () => route.query.id,
  () => {
    uid.value = route.query.id
    getUserDetail()
    getPlaylist()
  }
)

watch(
  () => currentTab.value,
  () => {
    getPlaylist()
  }
)
</script>

<template>
  <div class="user" v-if="userDetail">
    <div class="wrapper">
      <div class="info">
        <img v-img-lazy="userDetail.profile.avatarUrl" alt="" />
        <div class="user-detail">
          <h3>{{ userDetail.profile.nickname }}</h3>
          <!-- 按钮 -->
          <div class="action">
            <div class="left">
              <a>{{ 'Lv' + userDetail.level }}</a>
              <span>
                <svg-icon
                  :name="userDetail.profile.gender ? 'man' : 'woman'"
                ></svg-icon>
              </span>
            </div>
            <div class="right">
              <el-button :icon="ChatSquare" round> 发私信 </el-button>
              <el-button :icon="Plus" round> 关注 </el-button>
            </div>
          </div>
          <!-- 计数 -->
          <div class="fans">
            <span>
              <div>{{ userDetail.profile.eventCount }}</div>
              <div class="num">动态</div>
            </span>
            <span class="line"></span>
            <span>
              <div>{{ userDetail.profile.follows }}</div>
              <div class="num">关注</div>
            </span>
            <span class="line"></span>
            <span>
              <div>{{ userDetail.profile.followeds }}</div>
              <div class="num">粉丝</div>
            </span>
          </div>
          <!--  -->
          <section class="text-15px">
            <div class="flex items-center my-5px">
              所在地区:
              <span class="text-15px ml-5px text-#878787">艾欧尼亚</span>
            </div>
            <div class="flex items-center my-5px">
              社交网络:
              <svg-icon class="text-20px ml-5px" name="weibo"></svg-icon>
            </div>
            <div class="flex items-center my-5px">
              个人介绍:
              <span class="text-15px ml-5px text-#878787">{{
                userDetail.profile.signature || '暂无'
              }}</span>
            </div>
          </section>
        </div>
      </div>

      <div class="menus">
        <div class="tabs">
          <div
            class="tab"
            v-for="(tab, index) in tabs"
            :key="index"
            :class="{ active: currentTab === tab.tab }"
            @click="currentTab = tab.tab"
          >
            {{ tab.tab }}
          </div>
        </div>

        <div class="sub-menus">
          <span
            @click="currentLayout = item"
            v-for="(item, index) in shiftLayoutBtns"
            :key="index"
            :class="{ active: currentLayout === item }"
          >
            <svg-icon class="text-16px" :name="item"></svg-icon>
          </span>
        </div>
      </div>

      <UserPlaylist
        :playlist="playlist"
        :layout="currentLayout"
        v-if="playlist.length > 0"
      ></UserPlaylist>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.user {
  padding: 15px;
  .wrapper {
    .info {
      display: flex;
      img {
        width: 184px;
        height: 184px;
        margin-right: 15px;
        border-radius: 50%;
      }
      .user-detail {
        flex: 1;
        h3 {
          margin: 0 0 10px 0;
        }
        .action {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 10px;
          border-bottom: 1px solid rgb(69, 69, 69);
          .left {
            display: flex;
            align-items: center;
            position: relative;
            a {
              --un-text-opacity: 1;
              color: rgba(0, 0, 0, var(--un-text-opacity));
              font-size: 12px;
              padding: 2px 10px;
              --un-bg-opacity: 1;
              background-color: rgba(240, 240, 240, var(--un-bg-opacity));
              border-radius: 0.75rem;
              cursor: pointer;
              margin-right: 5px;
            }
            .svg-icon {
              font-size: 16px;
              position: relative;
              top: 2px;
            }
          }
          .right {
            :deep(.el-button) {
              background: rgb(43, 43, 43);
              color: rgb(255, 255, 255);
              border-color: rgb(75, 75, 75);
            }
          }
        }
        .fans {
          display: flex;
          margin: 10px 0;
          span {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            div {
              font-size: 20px;
              margin-bottom: 3px;
            }
            .num {
              --un-text-opacity: 1;
              color: rgba(135, 135, 135, var(--un-text-opacity));
              font-size: 12px;
            }
          }
          .line {
            border-width: 0;
            border-right-width: 1px;
            --un-border-opacity: 1;
            border-color: rgba(68, 68, 68, var(--un-border-opacity));
            border-style: solid;
            margin: 0 25px;
          }
        }
      }
    }

    .menus {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: 30px 0 10px;
      .tabs {
        display: flex;
        align-items: center;
        .tab {
          margin-right: 20px;
          color: rgb(181, 181, 181);
          padding-bottom: 3px;
          &.active {
            font-weight: 600;
            font-size: 20px;
            color: rgb(213, 213, 213);
            border-bottom: 3px solid rgb(236, 65, 65);
          }
        }
      }
      .sub-menus {
        display: flex;
        span {
          --un-bg-opacity: 1;
          background-color: rgba(54, 54, 54, var(--un-bg-opacity));
          text-align: center;
          line-height: 30px;
          border-radius: 0.25rem;
          cursor: pointer;
          width: 30px;
          height: 30px;
          margin-right: 2px;
          &.active {
            background: rgb(96, 96, 96);
            color: rgb(255, 255, 255);
          }
        }
      }
    }
  }
}
</style>
