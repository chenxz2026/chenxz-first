import { defineStore } from 'pinia'
import { ref } from 'vue'
import { setToken, removeToken } from '@/utils/storage'
import { logoutApi } from '@/api/login'

export const useUserStore = defineStore(
  'user',
  () => {
    const loginState = ref(false)
    const userInfo = ref<any>({})

    const loginSuccess = (profile: any, token: string) => {
      loginState.value = true
      userInfo.value = profile
      setToken(token)
    }

    const logout = async () => {
      await logoutApi()
      loginState.value = false
      userInfo.value = {}
      removeToken()
      location.reload()
    }
    return {
      loginState,
      userInfo,
      loginSuccess,
      logout
    }
  },
  {
    persist: true
  }
)
