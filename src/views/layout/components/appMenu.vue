<script setup>
import { useRoute } from 'vue-router'
import { Plus } from '@element-plus/icons-vue'
import ProFileItem from '@/components/LoginCard/profileItem.vue'
import { ref, computed } from 'vue'

const mainMenus = ref([
  {
    title: '发现音乐',
    url: '/find-music'
  },
  {
    title: '播客',
    url: '/podcast'
  },
  {
    title: '视频',
    url: '/mv'
  },
  {
    title: '关注',
    url: '/follow'
  },
  // {
  //   title: '直播',
  //   url: '/live-broadcast'
  // },
  {
    title: '私人漫游',
    url: '/private-fm'
  }
])

const subMenus = ref([
  {
    prefixIcon: 'like_outline',
    suffixIcon: 'beckoning',
    label: '我喜欢的音乐',
    url: '',
    showBorder: false,
    hasMessage: true,
    suffixText: ''
  },
  {
    prefixIcon: 'download',
    suffixIcon: '',
    label: '本地与下载',
    url: '',
    showBorder: false,
    hasMessage: true,
    suffixText: ''
  },
  {
    prefixIcon: 'recent',
    suffixIcon: '',
    label: '最近播放',
    url: '',
    showBorder: false,
    hasMessage: true,
    suffixText: ''
  }
])

const addMusicList = () => {}
const addSaveList = () => {}

const route = useRoute()
const defaultActive = computed(() => {
  const res = mainMenus.value.find((item) => route.path.startsWith(item.url))
  return res ? res.url : ''
})
</script>

<template>
  <div class="app-menu">
    <!-- 主菜单 -->
    <div class="main-menus">
      <el-menu :default-active="defaultActive" :router="true">
        <el-menu-item
          :index="item.url"
          v-for="item in mainMenus"
          :key="item.url"
        >
          <span>{{ item.title }}</span>
        </el-menu-item>
      </el-menu>
    </div>

    <!-- 次级菜单 -->
    <div class="sub-menus">
      <p class="sub-title">我的音乐</p>
      <ProFileItem
        :item="item"
        v-for="item in subMenus"
        :key="item.label"
        class="sub-menu"
      >
        <template #prefix>
          <SvgIcon :name="item.prefixIcon"></SvgIcon>
        </template>
        <template #suffix>
          <SvgIcon :name="item.suffixIcon" v-if="item.suffixIcon"></SvgIcon>
          <p class="suffixText" v-else>{{ item.suffixText }}</p>
        </template>
      </ProFileItem>
    </div>

    <!-- 用户菜单 -->
    <div class="user-menus">
      <el-collapse>
        <el-collapse-item>
          <template #title>
            <p>创建的歌单</p>
            <el-icon @click.stop.prevent="addMusicList"><Plus></Plus></el-icon>
          </template>
        </el-collapse-item>
      </el-collapse>
      <el-collapse>
        <el-collapse-item>
          <template #title>
            <p>收藏的歌单</p>
            <el-icon @click.stop.prevent="addSaveList"><Plus></Plus></el-icon>
          </template>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.app-menu {
  height: 100%;
  width: 100%;
}

.main-menus {
  width: 100%;

  :deep(.el-menu) {
    background-color: #2b2b2b;
    border-right: none;
    padding: 5px 5px 0;

    .el-menu-item {
      list-style: none;
      text-align: left;
      align-items: flex-start;
      color: var(--v-m-text-color);
      font-size: 14px;
      height: 34px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      text-indent: 5px;
      border-radius: 0.25em;
      margin: 2px 0;
      padding: 0;

      &:hover {
        background-color: var(--v-m-hover-bgc);
        cursor: pointer;
      }
    }

    .is-active {
      font-weight: 600;
      font-size: 17px;
      background-color: var(--v-m-hover-bgc);
    }
  }
}

.sub-menus {
  padding: 0px 5px;

  .sub-title {
    font-size: 12px;
    color: var(--v-m-text-dark-color);
    text-indent: 5px;
    margin-bottom: 2px;
  }

  .sub-menu {
    padding: 0 5px;
    border-radius: 0.25em;
    height: 34px;
  }

  :deep(.profile-item .label) {
    margin-left: 5px;
  }
}

.user-menus {
  padding-left: 3px;
  :deep(.el-collapse) {
    padding: 0;
    border: none;
    box-shadow: none;
    margin-top: 10px;

    .el-collapse-item__header {
      background-color: var(--v-m-bgc);
      color: var(--v-m-text-dark-color) !important;
      height: 20px;
      border: none !important;
      box-shadow: none !important;
      text-indent: 5px;

      .is-active {
        color: var(--v-m-text-dark-color) !important;
      }
    }

    .el-collapse-item__content {
      background-color: var(--v-m-bgc);
      padding-bottom: 0;
    }

    .el-collapse-item__wrap {
      border: none;
      background-color: var(--v-m-bgc);
    }

    .el-collapse-item__arrow {
      position: relative;
      left: -80px;
    }

    .el-collapse-item__title {
      position: relative;
      display: block;
      width: 100px !important;

      .el-icon {
        position: absolute;
        right: -12px;
        top: 45%;
        transform: translateY(-50%);
        font-size: 14px;
      }
    }
  }
}
</style>
