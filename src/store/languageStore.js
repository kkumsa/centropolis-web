// src/stores/languageStore.js
import { defineStore } from 'pinia'
import i18n from '@/config/i18n' // Vue I18n 인스턴스 경로 (실제 경로에 맞게 수정)
import moment from 'moment'

export const useLanguageStore = defineStore('language', {
  state: () => ({
    // localStorage에서 초기값을 읽어오거나 기본값 'ko' 사용
    currentLang: localStorage.getItem('selectedLang') || 'ko'
  }),
  actions: {
    setLangId(newLang) {
      const langToSet = newLang || 'ko'
      this.currentLang = langToSet // 상태 업데이트
      // Pinia 액션 내에서 관련 로직을 함께 처리하는 것이 좋음
      if (i18n.global.locale.value !== langToSet) {
        i18n.global.locale.value = langToSet
      }
      moment.locale(langToSet)
      localStorage.setItem('selectedLang', langToSet)
      console.log(`Pinia: Language changed to ${langToSet}`)
    }
  }
})
