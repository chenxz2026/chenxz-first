<script setup>
import profileItem from './profileItem.vue'
import { Coin } from '@element-plus/icons-vue'
import { getUserEventApi, getUserFansApi, getUserFollowsApi } from '@/api/user'
import { ref } from 'vue'
import { useUserStore } from '@/stores/modules/user'
import { ElMessage, ElMessageBox } from 'element-plus'

const userStore = useUserStore()
const profileItmes = ref([
  {
    prefixIcon: 'vip',
    suffixIcon: '',
    label: '会员中心',
    url: 'test',
    showBorder: true,
    hasMessage: true,
    suffixText: '未订购'
  },
  {
    prefixIcon: 'level',
    suffixIcon: '',
    label: '等级',
    url: 'test',
    showBorder: false,
    hasMessage: true,
    suffixText: 'Lv.9'
  },
  {
    prefixIcon: 'shop',
    suffixIcon: '',
    label: '商城',
    url: 'test',
    showBorder: true,
    hasMessage: true
  },
  {
    prefixIcon: 'profile',
    suffixIcon: '',
    label: '个人信息设置',
    url: 'test',
    showBorder: false,
    hasMessage: true
  },
  {
    prefixIcon: 'socialize',
    suffixIcon: 'weibo',
    label: '绑定社交账号',
    url: 'test',
    showBorder: true,
    hasMessage: true
  },
  {
    prefixIcon: 'customer-service',
    suffixIcon: '',
    label: '我的客服',
    url: 'test',
    showBorder: true,
    hasMessage: true
  },
  {
    prefixIcon: 'logout',
    suffixIcon: '',
    label: '退出登录',
    url: '',
    showBorder: false,
    hasMessage: true
  }
])

const handleClick = (url) => {
  if (!url) {
    ElMessageBox.confirm('确认退出吗?', '', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      callback: (action) => {
        if (action === 'confirm') {
          // 只有点击确认才执行
          userStore.logout()
          ElMessage({
            type: 'info',
            message: `已退出`
          })
        } else {
          ElMessage({
            type: 'info',
            message: `用户已取消操作`
          })
        }
      }
    })
  } else {
    ElMessage.info('跳转到 ' + url + ', 目前开发中')
  }
}

// 获取用户动态列表\关注列表\粉丝列表
const events = ref(0)
const fans = ref(0)
const follows = ref(0)
const getUserEvent = () => {
  getUserEventApi(userStore.userInfo.userId).then((res) => {
    events.value = res.data.size
  })
}
getUserEvent()
const getUserFans = () => {
  getUserFansApi(userStore.userInfo.userId).then((res) => {
    fans.value = res.data.size
  })
}
getUserFans()
const getUserFollows = () => {
  getUserFollowsApi(userStore.userInfo.userId).then((res) => {
    follows.value = res.data.follow.length
  })
}
getUserFollows()
</script>

<template>
  <div class="profile-card">
    <div class="content">
      <div class="counts">
        <span>{{ events }}</span>
        <span>{{ follows }}</span>
        <span>{{ fans }}</span>
      </div>

      <div class="sign-in">
        <el-button round :icon="Coin">签到</el-button>
      </div>

      <div class="items">
        <div class="item" v-for="(item, index) in profileItmes" :key="index">
          <profile-item :item="item" @handle-click="handleClick">
            <template v-slot:prefix>
              <svg-icon :name="item.prefixIcon"></svg-icon>
            </template>
            <template v-slot:suffix>
              <svg-icon
                v-if="item.suffixIcon"
                :name="item.suffixIcon"
              ></svg-icon>
              <p class="suffixText" v-else>{{ item.suffixText }}</p>
            </template>
          </profile-item>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.profile-card {
  .content {
    .counts {
      display: flex;
      padding: 12px;
      justify-content: space-between;
      span {
        font-size: 18px;
        color: var(--v-m-text-color);
        font-weight: 600;
        text-align: center;
      }
      span::after {
        display: block;
        font-size: 14px;
        font-weight: 400;
        color: rgb(141, 141, 141);
      }
      span:nth-child(1):after {
        content: '动态';
      }
      span:nth-child(2):after {
        content: '关注';
      }
      span:nth-child(3):after {
        content: '粉丝';
      }
    }

    .sign-in {
      padding: 12px 0;
      text-align: center;
      :deep(.el-button) {
        background-color: rgb(53, 53, 53);
        color: var(--v-m-text-color);
      }
    }
  }
}

.suffixText {
  font-size: 12px;
  padding: 0;
  font-weight: 600;
  margin: 0;
  color: (--v-m-text-dark-color);
}
</style>
