<script setup>
import { Switch } from '@element-plus/icons-vue'
import PlaylistCover from '@/components/PlaylistCard/playlistCover.vue'
import {
  getPlaylistApi,
  getPlaylistCategoryApi,
  getHotPlaylistCategoryApi
} from '@/api/playlist'
import { ref } from 'vue'

const loading = ref(false)
const params = ref({
  order: 'hot',
  offset: 1,
  limit: 80,
  cat: ''
})

//1.完整歌单分类
const allPlaylistCategory = ref([])
const getPlaylistCategory = async () => {
  const { data } = await getPlaylistCategoryApi()
  allPlaylistCategory.value = []
  //是对象不是数组,k是键值
  for (const k in data.categories) {
    allPlaylistCategory.value.push({
      key: Number(k),
      label: data.categories[k],
      data: []
    })
  }
  data.sub.forEach((item) => {
    allPlaylistCategory.value.forEach((i) => {
      if (i.key === item.category) {
        i.data.push(item)
      }
    })
  })
}
getPlaylistCategory()

//2.热门歌单分类
const curIndexName = ref('')
const hotPlaylistCategory = ref([])
const getHotPlaylistCategory = async () => {
  const res = await getHotPlaylistCategoryApi()
  hotPlaylistCategory.value = res.data.tags

  curIndexName.value = hotPlaylistCategory.value[0]?.name
  params.value.cat = hotPlaylistCategory.value[0]?.name
}
getHotPlaylistCategory()

//3.歌单列表
const playlist = ref([])

const total = ref(0)
const getPlaylist = async () => {
  loading.value = true
  const { data } = await getPlaylistApi({
    offset: params.value.limit * (params.value.offset - 1),
    limit: params.value.limit,
    cat: params.value.cat,
    order: params.value.order
  })
  playlist.value = []
  playlist.value = data.playlists.map((item) => ({
    id: item.id,
    name: item.name,
    nickname: item.creator.nickname,
    playcount: item.playCount,
    picUrl: item.coverImgUrl,
    path: '/playlist-detail'
  }))

  total.value = data.total
  loading.value = false
}
getPlaylist()

//4.切换hotcategory
const changeCategory = (index) => {
  curIndexName.value = hotPlaylistCategory.value[index].name
  params.value.cat = hotPlaylistCategory.value[index].name
  getPlaylist()
}

//5.popover切换cart
const popoverRef = ref(null)
const getPopoverPlaylist = (name) => {
  popoverRef.value.hide()
  curIndexName.value = name
  params.value.cat = name
  getPlaylist()
}

//6.切换最新/最热
const mode = ref('hot')
const changeMode = () => {
  if (mode.value === 'new') {
    mode.value = 'hot'
    params.value.order = mode.value
  } else {
    mode.value = 'new'
    params.value.order = mode.value
  }

  getPlaylist()
}

//7.页码切换
const currentPage = ref(1)
const handleCurrentChange = (page) => {
  currentPage.value = page
  params.value.offset = page
  getPlaylist()
}
</script>

<template>
  <div class="playlist">
    <el-skeleton style="width: 100%" :loading="loading" animated>
      <template #template>
        <div
          style="display: flex; flex-wrap: wrap; justify-content: space-between"
        >
          <el-skeleton-item
            v-for="item in 20"
            :key="item"
            variant="image"
            style="width: 21%; margin: 15px; height: 168px"
          />
        </div>
      </template>

      <template #default>
        <div class="wrapper">
          <div class="category">
            <div class="name">
              <el-popover
                ref="popoverRef"
                style="background: red"
                trigger="click"
                width="880px"
                :show-arrow="false"
                placement="bottom-start"
              >
                <div class="popover-title">
                  <a @click="getPopoverPlaylist('全部歌单')"> 全部歌单</a>
                </div>
                <div class="popover-content">
                  <div
                    class="popover-content__item"
                    v-for="item in allPlaylistCategory"
                    :key="item.key"
                  >
                    <div class="icon" style="font-size: 15px">
                      <svg-icon
                        style="font-size: 24px; margin-right: 5px"
                        :name="item.label"
                      ></svg-icon>
                      {{ item.label }}
                    </div>
                    <div class="categories">
                      <div
                        class="item"
                        v-for="(subItem, index) in item.data"
                        :key="index"
                      >
                        <a
                          @click="getPopoverPlaylist(subItem.name)"
                          :class="{ active: curIndexName === subItem.name }"
                        >
                          {{ subItem.name }}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <template #reference>
                  <div class="trigger">
                    {{ curIndexName }}
                    <svg-icon
                      style="font-size: 14px; margin-left: 2px"
                      name="arrow_right"
                    ></svg-icon>
                  </div>
                </template>
              </el-popover>
            </div>

            <div class="tags">
              <div
                :class="{ active: curIndexName === item.name }"
                @click="changeCategory(index)"
                class="item"
                v-for="(item, index) in hotPlaylistCategory"
                :key="index"
              >
                {{ item.name }}
              </div>
              <div
                class="mode"
                @click="changeMode"
                v-if="curIndexName === '全部歌单'"
              >
                {{ mode === 'new' ? '最新' : '最热' }}
                <el-icon><Switch /></el-icon>
              </div>
            </div>
          </div>

          <div class="list">
            <PlaylistCover
              :cover="item"
              class="item"
              v-for="item in playlist"
              :key="item.id"
            />
          </div>

          <el-pagination
            :page-size="60"
            background
            v-model:current-page="currentPage"
            layout="prev, pager, next"
            :total="total"
            @current-change="handleCurrentChange"
          />
        </div>
      </template>
    </el-skeleton>
  </div>
</template>

<style scoped lang="scss">
.playlist {
  margin: 0 auto;
  padding: 20px 30px;
  max-width: 1098px;
  min-width: 765px;

  .category {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;

    .name {
      font-size: 15px;
      border: 1px solid var(--v-m-dark-border-color);
      padding: 5px 30px;
      border-radius: 15px;
      display: flex;
      align-items: center;
      cursor: pointer;

      &:hover {
        background-color: var(--v-m-hover-bgc);
      }
    }

    .tags {
      display: flex;

      .item {
        display: flex;
        align-items: center;
        font-size: 12px;
        cursor: pointer;
        color: var(--v-m-text-dark-color);
        padding: 3px 10px;
        border-radius: 10px;
        &:hover {
          color: var(--v-m-text-color);
        }
      }

      .mode {
        display: flex;
        align-items: center;
        font-size: 12px;
        cursor: pointer;
        color: var(--v-m-text-dark-color);
        padding: 3px 10px;
        border-radius: 10px;
        &:hover {
          color: var(--v-m-text-color);
        }
      }
    }
  }

  .list {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    .item {
      width: 21% !important;
    }
  }
}

:deep(.el-pagination) {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 15px;

  button {
    background-color: rgb(58, 58, 58) !important;
    border-radius: 5px;
    color: var(--v-m-text-color);

    &:hover {
      background-color: transparent !important;
    }
  }

  .el-pager {
    li {
      background-color: rgb(43, 43, 43);
      border: 1px solid rgb(54, 54, 54);
      color: var(--v-m-text-color);
      border-radius: 5px;

      &:hover {
        border: none;
      }

      &.is-active {
        background-color: rgb(236, 65, 65);
      }
    }
  }
}

.popover-title {
  color: var(--v-m-text-color);
  cursor: default;
  padding: 15px;
  border-bottom: 1px solid var(--v-m-dark-border-color);

  a:hover {
    color: rgb(236, 65, 65);
  }
}

.popover-content {
  margin-top: 15px;

  &__item {
    display: flex;
    margin-bottom: 20px;

    .icon {
      width: 100px;
      display: flex;
      align-items: center;
    }

    .categories {
      flex: 1;
      color: var(--v-m-text-color);
      display: flex;
      flex-wrap: wrap;
      align-items: center;

      .item {
        margin-right: 10px;
        font-size: 13px;
        padding: 10px 0;
        cursor: pointer;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;

        a {
          padding: 3px 10px;
          border-radius: 15px;
        }

        a:hover {
          color: rgb(236, 65, 65) !important;
        }
      }
    }
  }
}

.active {
  background-color: rgb(68, 55, 55);
  color: rgb(236, 65, 65) !important;

  &:hover {
    color: rgb(236, 65, 65);
  }
}
</style>

<!-- 骨架屏, 以及全部分类 -->
