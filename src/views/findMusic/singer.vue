<script setup>
import { getSingerListApi } from '@/api/singer'
import SingerCover from './singer/singerCover.vue'
import { useScroll } from '@/hooks/useScroll'
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const params = ref({
  initial: '-1',
  type: '-1',
  area: '-1',
  limit: 18,
  offset: 0
})

const searchParams = ref({
  area: [
    {
      name: '全部',
      value: '-1'
    },
    {
      name: '华语',
      value: '7'
    },
    {
      name: '欧美',
      value: '96'
    },
    {
      name: '日本',
      value: '8'
    },
    {
      name: '韩国',
      value: '16'
    },
    {
      name: '其他',
      value: '0'
    }
  ],
  type: [
    {
      name: '全部',
      value: '-1'
    },
    {
      name: '男歌手',
      value: '1'
    },
    {
      name: '女歌手',
      value: '2'
    },
    {
      name: '乐队',
      value: '3'
    }
  ],
  initial: [
    {
      name: '热门',
      value: '-1'
    },
    {
      name: 'A',
      value: 'a'
    },
    {
      name: 'B',
      value: 'b'
    },
    {
      name: 'C',
      value: 'c'
    },
    {
      name: 'D',
      value: 'd'
    },
    {
      name: 'E',
      value: 'e'
    },
    {
      name: 'F',
      value: 'f'
    },
    {
      name: 'G',
      value: 'g'
    },
    {
      name: 'H',
      value: 'h'
    },
    {
      name: 'I',
      value: 'i'
    },
    {
      name: 'J',
      value: 'j'
    },
    {
      name: 'K',
      value: 'k'
    },
    {
      name: 'L',
      value: 'l'
    },
    {
      name: 'M',
      value: 'm'
    },
    {
      name: 'N',
      value: 'n'
    },
    {
      name: 'O',
      value: 'o'
    },
    {
      name: 'P',
      value: 'p'
    },
    {
      name: 'Q',
      value: 'q'
    },
    {
      name: 'R',
      value: 'r'
    },
    {
      name: 'S',
      value: 's'
    },
    {
      name: 'T',
      value: 'T'
    },
    {
      name: 'U',
      value: 'u'
    },
    {
      name: 'V',
      value: 'v'
    },
    {
      name: 'W',
      value: 'w'
    },
    {
      name: 'X',
      value: 'x'
    },
    {
      name: 'Y',
      value: 'y'
    },
    {
      name: 'Z',
      value: 'z'
    },
    {
      name: '#',
      value: '0'
    }
  ]
})

const currentIndx = ref({
  area: 0,
  type: 0,
  initial: 0
})

//1.获取歌手列表
const singerList = ref([])
const getSingerList = async () => {
  const res = await getSingerListApi({
    limit: params.value.limit,

    area: params.value.area,
    type: params.value.type,
    initial: params.value.initial
  })
  if (res.data.more) {
    singerList.value = res.data.artists
  } else {
    ElMessage.error('没有更多歌手了')
  }
}
getSingerList()

//2.无限加载
const singerRef = ref()
useScroll(singerRef, () => {
  params.value.limit += 18
  getSingerList()
})

//3.改变params
const changeParams = (type, index) => {
  params.value[type] = searchParams.value[type][index]?.value
  currentIndx.value[type] = index

  getSingerList()
}
</script>

<template>
  <div class="singer" ref="singerRef">
    <div class="scroll">
      <div class="wrapper">
        <div class="line">
          <div class="title">语种 :</div>
          <div class="right">
            <span
              v-for="(item, index) in searchParams.area"
              :key="index"
              :class="{ active: currentIndx.area === index }"
              @click="changeParams('area', index)"
              >{{ item.name }}
            </span>
          </div>
        </div>
        <div class="line">
          <div class="title">分类 :</div>
          <div class="right">
            <span
              v-for="(item, index) in searchParams.type"
              :key="index"
              :class="{ active: currentIndx.type === index }"
              @click="changeParams('type', index)"
              >{{ item.name }}
            </span>
          </div>
        </div>
        <div class="line">
          <div class="title">筛选 :</div>
          <div class="right">
            <span
              v-for="(item, index) in searchParams.initial"
              :key="index"
              :class="{ active: currentIndx.initial === index }"
              @click="changeParams('initial', index)"
              >{{ item.name }}
            </span>
          </div>
        </div>

        <!-- 歌手卡片 -->
        <div class="cards" id="cards">
          <SingerCover
            v-for="(singer, index) in singerList.map((item) => ({
              id: item.id,
              name: item.name,
              picUrl: item.picUrl
            }))"
            :key="index"
            :item="singer"
            class="singer-cover"
          />
        </div>

        <el-backtop
          :right="30"
          :bottom="100"
          :visibility-height="1000"
          target=".singer"
        >
          <div
            style="
              width: 24px;
              height: 24px;
              display: flex;
              align-items: center;
              justify-content: center;
              color: var(--v-m-red-color);
            "
          >
            <el-icon :size="25"><CaretTop /></el-icon>
          </div>
        </el-backtop>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.singer {
  padding: 15px 30px;
  max-width: 1098px;
  min-width: 765px;
  width: 75vw;
  margin: 15px auto;
  // 固定高度和overflow-y
  height: calc(100vh - 250px);
  overflow-y: auto;
  .wrapper {
    width: 100%;

    .line {
      display: flex;
      // align-items: center;
      flex-wrap: wrap;

      .title {
        font-size: 14px;
        display: inline-block;
        margin-right: 2px;
        margin-top: 17px;
      }

      .right {
        flex: 1;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        span {
          display: inline-block;
          color: var(--v-m-text-dark-color);
          font-size: 13px;
          padding: 3px 10px;
          margin: 15px 10px 0;
          cursor: pointer;
          position: relative;

          &::after {
            content: '';
            display: inline-block;
            height: 18px;
            width: 1px;
            background-color: rgb(53, 53, 53);
            position: absolute;
            right: -12px;
          }

          &.active {
            background: rgb(61, 45, 45) !important;
            color: rgb(236, 65, 65) !important;
            border-radius: 10px;
          }

          &:hover {
            color: var(--v-m-text-color);
          }
        }
      }
    }

    .cards {
      margin-top: 15px;
      display: flex;
      flex-wrap: wrap;
      gap: 2%;

      .singer-cover {
        flex: 15%;
      }
    }
  }
}
</style>
