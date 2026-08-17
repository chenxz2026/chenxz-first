<script setup>
import AppController from './components/appController.vue'
import AppMenu from './components/appMenu.vue'
import AppHeader from './components/appHeader.vue'
</script>

<template>
  <div class="layout">
    <el-container>
      <el-header><AppHeader /></el-header>
      <el-container>
        <el-aside class="menu"><AppMenu /></el-aside>
        <el-main>
          <RouterView v-slot="{ Component }">
            <!-- include 填 Mv，注意去掉 :key="route.fullPath" -->
            <KeepAlive include="Mv">
              <component :is="Component" />
            </KeepAlive>
          </RouterView>
        </el-main>
      </el-container>
      <el-footer><AppController /></el-footer>
    </el-container>
  </div>
</template>

<style lang="scss" scoped>
.layout {
  width: 100vw;
  height: 100vh;

  .el-container {
    width: 100%;
    height: 100%;
  }

  .el-header {
    padding: 0px;
    height: 54px;
  }

  .el-aside {
    box-sizing: border-box;
    width: 196px;
    height: calc(100vh - 122px);
    border-right: 1px solid rgb(61, 61, 64);
    padding: 5px;
    position: relative;
    z-index: 100;
    overflow: auto;
  }

  .el-main {
    height: calc(100vh - 122px);
    position: relative;
    overflow: auto;
  }

  .el-footer {
    padding: 0;
    height: 68px;
    width: 100vw;
  }
}
</style>
