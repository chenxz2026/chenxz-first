<script setup>
import { useUserStore } from '@/stores/modules/user'
import ProfileCard from '@/components/LoginCard/profileCard.vue'
import LoginCard from '@/components/LoginCard/loginCard.vue'
import { ref, onMounted } from 'vue'
import { getSearchHotListApi, getDefaultSearchKeywordsApi } from '@/api/search'
import { useRouter } from 'vue-router'
import { Search, ArrowLeft, ArrowRight } from '@element-plus/icons-vue'

const router = useRouter()

//1.默认搜索字符
const defaultKeywords = ref('')
const getDefaultSearchKeywords = async () => {
  const res = await getDefaultSearchKeywordsApi()
  defaultKeywords.value = res.data.data.realkeyword
}

//2.热搜列表
const searchHotList = ref([])
const getSearchHotList = async () => {
  const res = await getSearchHotListApi()
  searchHotList.value = res.data.data
}

//3.去搜素
const keywords = ref('')

const gotoSearch = async (keyword) => {
  const word = typeof keyword === 'string' ? keyword : ''
  router.push({
    path: '/search',
    query: {
      keywords: word || keywords.value || defaultKeywords.value
    }
  })
  searchPopoverRef.value.hide()
}

onMounted(() => {
  getDefaultSearchKeywords()
  getSearchHotList()
})

//4.登录
const userStore = useUserStore()

//5.搜索
const searchPopoverRef = ref()
</script>

<template>
  <div class="app-header">
    <el-row>
      <!--1. logo -->
      <el-col :span="4">
        <a href="/" class="logo">
          <img src="@/assets/logo_dark.png" alt="" />
        </a>
      </el-col>

      <!--2. 搜索框 -->
      <el-col :span="7">
        <div class="search">
          <el-button text :icon="ArrowLeft" @click="router.back()"></el-button>
          <el-button
            text
            :icon="ArrowRight"
            @click="router.forward()"
          ></el-button>
          <!-- 下拉框 -->
          <el-popover
            :show-arrow="false"
            placement="bottom-start"
            :width="350"
            trigger="click"
            ref="searchPopoverRef"
          >
            <section class="h-340px overflow-auto">
              <h4 class="m-0 my-10px">热搜榜</h4>
              <ul>
                <li
                  @click.stop.prevent="gotoSearch(item.searchWord)"
                  class="flex cursor-pointer hover:bg-#333333 rounded items-center h-40px py-2px"
                  v-for="(item, index) in searchHotList"
                  :key="index"
                >
                  <span
                    :style="{ color: index < 3 ? '#df3838' : '' }"
                    class="mr-20px text-15px font-bold"
                    >{{ index + 1 }}</span
                  >
                  <span class="text-12px flex flex-col justify-between">
                    <div class="my-5px">
                      <span class="text-#d6d6d6 mr-10px">
                        {{ item.searchWord }}
                      </span>
                      <span class="text-#575757">
                        {{ item.score }}
                      </span>
                    </div>
                    <div>{{ item.content }}</div>
                  </span>
                </li>
              </ul>
            </section>
            <template #reference>
              <el-input
                @keyup.enter="gotoSearch"
                :placeholder="defaultKeywords"
                :prefix-icon="Search"
                v-model="keywords"
              ></el-input>
            </template>
          </el-popover>
        </div>
      </el-col>

      <!-- 3. 登录以及设置 -->
      <el-col :span="13">
        <div class="right-pannel">
          <el-popover
            :hide-after="60"
            :show-arrow="false"
            placement="bottom"
            :width="276"
            trigger="click"
          >
            <template #reference>
              <div class="avatar">
                <img
                  :src="
                    userStore.userInfo?.avatarUrl ||
                    'https://img1.baidu.com/it/u=950943067,1138707327&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500'
                  "
                  alt=""
                />
                <p
                  style="
                    color: #7ca2a4;
                    margin-left: 12px;
                    margin-right: 12px;
                    max-width: 70px;
                    color: rgb(124, 162, 164);
                    white-space: nowrap;
                    text-overflow: ellipsis;
                    overflow: hidden;
                  "
                >
                  {{ userStore.userInfo?.nickname || '未登录' }}
                </p>
                <el-icon style="color: #7ca2a4">
                  <CaretBottom />
                </el-icon>
              </div>
            </template>
            <ProfileCard v-if="userStore?.loginState"></ProfileCard>
            <LoginCard v-else></LoginCard>
          </el-popover>
          <div class="setting">
            <img src="@/assets/cloth.png" alt="" />
            <img src="@/assets/setting.png" alt="" />
            <img src="@/assets/message.png" alt="" />
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<style lang="scss" scoped>
.app-header {
  padding: 0px;
  height: 54px;
  background-color: rgb(33, 33, 36);
  border-bottom: 2px solid rgb(131, 16, 16);
  font-size: 14px !important;
  // position: relative;
  // z-index: 999999;

  .logo {
    overflow: hidden;
    height: 54px;

    img {
      width: 160px;
      position: relative;
      top: -52px;
    }
  }

  .search {
    display: flex;
    align-items: center;
    height: 54px;

    .el-button {
      margin: 0;
    }

    :deep(.el-input) {
      width: 186px;

      .el-input__wrapper {
        box-shadow: 0 0 0 0px;
        background: rgb(44, 44, 47) !important;
        border-radius: 20px;
        border: none !important;

        .el-input__inner {
          color: #fff;
        }
      }
    }
  }

  .right-pannel {
    display: flex;
    justify-content: right;

    .avatar {
      display: flex;
      gap: 12px;
      align-items: center;
      height: 54px;
      cursor: pointer;
      margin-right: 24px;

      img {
        width: 24px;
        height: 24px;
        border-radius: 50%;
      }
    }

    .setting {
      display: flex;
      height: 54px;
      align-items: center;

      img {
        width: 20px;
        height: 20px;
        margin: 0 10px;
        cursor: pointer;
      }
    }
  }
}
</style>
