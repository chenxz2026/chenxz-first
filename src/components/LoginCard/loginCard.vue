<script setup>
import { Iphone, Lock } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/modules/user'
import {
  getLoginStatusApi,
  createQRKeyApi,
  createQRCodeApi,
  checkQRCodeStatusApi
} from '@/api/login'
import QrcodeVue from 'qrcode.vue'
import { ref } from 'vue'

//1.二维码登录
const userStore = useUserStore()
const isShowLeft = ref(false)
const qrcodeSize = ref(170)
const isShowQrcode = ref(true)

const qrcodeKey = ref('')
const qrcodeUrl = ref('')
const qrcodeStatus = ref(0)

//1.1获取key和url
const getQRkey = async () => {
  const res = await createQRKeyApi()
  qrcodeKey.value = res.data.data.unikey
}
const createQRCode = () => {
  if (qrcodeKey.value) {
    createQRCodeApi(qrcodeKey.value).then((res) => {
      qrcodeUrl.value = res.data.data.qrurl
    })
  }
}
//1.2检查二维码状态
const checkQRStatus = async () => {
  if (qrcodeKey.value) {
    const res = await checkQRCodeStatusApi(qrcodeKey.value)
    qrcodeStatus.value = res.data.code
    const cookie = res.data.cookie

    switch (qrcodeStatus.value) {
      case 800:
        ElMessage.info('二维码已过期')
        clearInterval(timer.value)
        break
      case 801:
        break
      case 802:
        break
      case 803:
        clearInterval(timer.value)
        ElMessage.success('登录成功')
        getLoginStatusApi(cookie)
          .then((res) => {
            userStore.loginSuccess(res.data.data.profile, cookie)
          })
          .finally(() => {
            // 先手动刷新 避免菜单未渲染
            // location.reload()
          })
        break
      default:
        ElMessage.error('发生未知错误')
    }
  }
}
//1.3综合
const timer = ref()
const qrLogin = async () => {
  if (!userStore.loginState) {
    await getQRkey()
    await createQRCode()
    timer.value = setInterval(checkQRStatus, 3000)
  }
}
qrLogin()

//2. mouseenter/leave
const handleMouseenter = () => {
  qrcodeSize.value = 120
  isShowLeft.value = true
}
const handleMouseleave = () => {
  qrcodeSize.value = 170
  isShowLeft.value = false
}

//3.密码或者验证码登录
const useCode = ref(false)
const phone = ref('')
const password = ref('')
const code = ref('')
const phoneArea = ref('86')
const checked = ref(false)
const isAgree = ref(false)
</script>

<template>
  <div class="login-card">
    <!-- 二维码登录 -->
    <div class="qrcode" v-if="isShowQrcode">
      <h1>扫码登录</h1>
      <div class="info" @mouseleave="handleMouseleave">
        <Transition name="cover-left">
          <div v-if="isShowLeft" class="content">
            <img src="@/assets/cover.png" alt="" />
          </div>
        </Transition>
        <Transition name="cover-right">
          <div v-if="isShowLeft" class="small-qrcode">
            <div
              class="refresh-code"
              v-if="qrcodeStatus === 800 || qrcodeStatus === 802"
            >
              <span>二维码已经过期</span>
              <el-button type="primary" size="small">刷新验证码</el-button>
            </div>
            <QrcodeVue :value="qrcodeUrl" :size="qrcodeSize"></QrcodeVue>
            <p>
              使用<a href="https://music.163.com/#/download">网易云音乐APP</a>
              扫码登录
            </p>
          </div>
        </Transition>
      </div>
      <Transition name="qrcode">
        <div
          class="bigQrcode"
          v-if="!isShowLeft"
          @mouseenter="handleMouseenter"
        >
          <div
            class="refresh-code"
            v-if="qrcodeStatus === 800 || qrcodeStatus === 802"
          >
            <span>二维码已经过期</span>
            <el-button type="primary" size="small" @click="qrLogin()"
              >刷新验证码</el-button
            >
          </div>

          <QrcodeVue :value="qrcodeUrl" :size="qrcodeSize"></QrcodeVue>

          <p>
            使用<a href="https://music.163.com/#/download">网易云音乐APP</a>
            扫码登录
          </p>
        </div>
      </Transition>
      <a
        style="
          margin-top: 100px;
          position: absolute;
          bottom: 24px;
          cursor: pointer;
        "
        @click="isShowQrcode = false"
      >
        选择其他登录方式 >
      </a>
    </div>

    <!-- 手机号登录 -->
    <div class="phone-login" v-else>
      <div class="top-wrapper">
        <div @click="isShowQrcode = true" class="half-qr"></div>
        <p class="message">扫码登录更安全</p>
      </div>

      <div class="logo">
        <img src="/src/assets/logo.png" alt="" />
      </div>

      <el-form>
        <el-form-item>
          <el-input
            v-model="phone"
            placeholder="请输入手机号"
            :prefix-icon="Iphone"
          >
            <template #prepend>
              <el-select
                :teleported="false"
                v-model="phoneArea"
                style="width: 75px"
              >
                <el-option label="中国" value="86" />
                <el-option label="美国" value="87" />
                <el-option label="澳大利亚" value="88" />
              </el-select>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item v-if="useCode">
          <el-input
            v-model="code"
            placeholder="请输入验证码"
            :prefix-icon="Lock"
          ></el-input>
        </el-form-item>
        <el-form-item v-else>
          <el-input
            :prefix-icon="Lock"
            v-model="password"
            type="password"
            placeholder="请输入密码"
          ></el-input>
        </el-form-item>
      </el-form>

      <div class="form-button">
        <el-checkbox v-model="checked" label="自动登录" size="small" />
        <div>
          <a>忘记密码</a>
          <el-divider
            direction="vertical"
            style="background-color: rgb(223, 231, 243)"
          />
          <a>验证码登录</a>
        </div>
      </div>

      <div class="login-button">
        <el-button>登录</el-button>
        <a>注册</a>
      </div>

      <div class="login-svg">
        <svg-icon class="icon" name="weixin"></svg-icon>
        <svg-icon class="icon" name="qq"></svg-icon>
        <svg-icon class="icon" name="weibo-red"></svg-icon>
        <svg-icon class="icon" name="netease"></svg-icon>
      </div>

      <div class="policy">
        <el-checkbox v-model="isAgree" size="small">
          <div
            style="
              white-space: nowrap;
              text-overflow: ellipsis;
              overflow: hidden;
              width: 250px;
            "
          >
            同意
            <a href="https://st.music.163.com/official-terms/service"
              >《服务条款》</a
            ><a href="https://st.music.163.com/official-terms/privacy"
              >《隐私政策》</a
            ><a href="https://st.music.163.com/official-terms/children"
              >《儿童隐私政策》</a
            >
          </div>
        </el-checkbox>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.login-card {
  height: 441px;

  .qrcode {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    h1 {
      margin-top: 50px;
      font-weight: normal;
      font-size: 2em;
    }

    .bigQrcode {
      position: absolute;
      top: 120px;

      .refresh-code {
        position: absolute;
        top: 38%;
        background: rgba(0, 0, 0, 0.3);
        left: 46%;
        width: 170px;
        height: 180px;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: center;
        flex-direction: column;
        justify-content: center;

        span {
          color: #fff;
          font-size: 16px;
          margin-bottom: 12px;
        }

        .el-button {
          background-color: var(--v-m-red-color);
          border: none;
        }
      }

      p {
        a {
          cursor: pointer;
          margin-top: 100px;
          color: #551abb;
        }
      }
    }

    .info {
      display: flex;
      .content {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-right: 12px;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .small-qrcode {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        .refresh-code {
          width: 120px;
          height: 120px;
          position: absolute;
          background-color: rgba(0, 0, 0, 0.3);
          display: flex;
          align-items: center;
          flex-direction: column;
          justify-content: center;
          span {
            color: #fff;
            font-size: 12px;
            margin-bottom: 12px;
          }
          .el-button {
            background-color: var(--v-m-red-color);
            border: none;
          }
        }
        p {
          a {
            cursor: pointer;
            margin-top: 100px;
            color: #551abb;
          }
        }
      }
    }
  }

  .phone-login {
    .top-wrapper {
      display: flex;
      align-items: center;
      .half-qr {
        // 复习了一下
        clip-path: polygon(0% 0, 100% 0%, 0 100%);
        width: 40px;
        height: 40px;
        cursor: pointer;
        background-color: red;
        background: url(/src/assets/qrcode.png) no-repeat;
        background-size: 100% 100%;
      }
      .message {
        background-color: rgb(153, 153, 153);
        color: #fff;
        padding: 5px 10px;
        font-size: 12px;
        margin-left: 12px;
        border-radius: 5px;
        position: relative;
        &::before {
          display: block;
          content: '';
          position: absolute;
          left: -5px;
          top: 0;
          width: 0px;
          height: 0px;
          border-top: 5px solid rgb(153, 153, 153);
          border-right: 5px solid rgb(153, 153, 153);
          border-left: 5px solid transparent;
          border-bottom: 5px solid transparent;
        }
      }
    }

    .logo {
      text-align: center;
      margin: 12px 0;
      img {
        width: 66px;
      }
    }

    .el-form {
      padding: 0 12px;

      :deep(.el-select) {
        ul {
          li {
            &.is-selected {
              color: var(--v-m-red-color) !important;
            }
          }
        }
      }
    }

    .form-button {
      padding: 0 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      a {
        color: rgb(12, 115, 194);
        font-size: 12px;
      }
    }

    .login-button {
      text-align: center;
      padding: 25px 12px 0;
      :deep(.el-button) {
        width: 100%;
        background-color: rgb(255, 58, 58);
        border: none;
        color: #fff;

        &:hover {
          background-color: rgb(255, 117, 117);
        }
      }
      a {
        display: inline-block;
        text-decoration: underline;
        margin-top: 8px;
      }
    }

    .login-svg {
      display: flex;
      margin: 12px;
      font-size: 32px;
      justify-content: space-between;
    }

    .policy {
      :deep(.el-checkbox) {
        .el-checkbox__label {
          display: inline-block;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1;
        }

        .el-checkbox__input.is-checked .el-checkbox__inner {
          background-color: var(--v-m-red-color);
          border-color: var(--v-m-red-color);
        }

        .el-checkbox__inner:hover {
          border-color: var(--v-m-red-color);
        }

        .el-checkbox__input.is-checked + .el-checkbox__label {
          color: var(--v-m-red-color);
        }
      }
    }
  }
}

.qrcode-enter-active {
  transition: all 0.3s ease-out;
}

.qrcode-leave-active {
  transition: all 0.3s ease-in;
}

.qrcode-enter-from,
.qrcode-leave-to {
  transform: translateX(50px);
  opacity: 0;
}

.cover-left-enter-active {
  transition: all 0.3s ease-out;
}

.cover-left-leave-active {
  transition: all 0.3s ease-in;
}

.cover-left-enter-from,
.cover-left-leave-to {
  transform: translateX(50px);
  opacity: 0;
}

.cover-right-enter-active {
  transition: all 0.3s ease-out;
}

.cover-right-leave-active {
  transition: all 0.3s ease-in;
}

.cover-right-enter-from,
.cover-right-leave-to {
  transform: translateX(-50px);
  opacity: 0;
}
</style>
