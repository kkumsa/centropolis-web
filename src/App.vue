<template>
  <div :class="wrapperClass">
    <Header v-show="!$route.meta.hideHeader" />
    <!-- <AdBanner /> -->
    <main class="main-content-area" :class="mainContentBgClass">
      <router-view></router-view>
    </main>
    <Footer v-show="!$route.meta.hideFooter" />
  </div>
</template>

<script>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import AdBanner from '@/components/AdBanner.vue'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useLanguageStore } from '@/store/languageStore' // 경로 확인
import i18n from '@/config/i18n' // i18n 인스턴스 가져오기
import moment from 'moment' // moment 인스턴스 가져오기
// import 'flexboxgrid/dist/flexboxgrid.min.css'

export default {
  name: 'App',
  components: {
    Header,
    Footer,
    AdBanner
  },
  computed: {
    // getLangId는 App.vue 내부에서만 사용되므로 wrapperClass로 이름을 변경하거나,
    // Pinia store를 직접 구독하는 것이 더 일반적입니다.
    // 여기서는 template의 :class를 위해 computed를 유지하되, 이름을 좀 더 명확히 할 수 있습니다.
    wrapperClass() {
      const languageStore = useLanguageStore()
      return languageStore.currentLang === 'en' ? 'app-wrapper' : 'app-wrapper'
    },
    mainContentBgClass() {
      const routePath = this.$route.path 
      
      if (routePath.startsWith('/dashboard/')) {
        return 'dashbaord-bg'
      }
    }
  },
  data() {
    return {
      // AppRoutes: ['QRCodeVisitor', 'TermsUseEn', 'TermsUseKr', 'PrivacyPolicyEn', 'PrivacyPolicyKr', 'termsofuseExecutive_en', 'termsofuseExecutive_kr','termsofuseConference_en','termsofuseConference_kr', 'termsofuseGX_en', 'termsofuseGX_kr', 'termsofPaidLocker_en', 'termsofPaidLocker_kr', 'termsofusePT_en', 'termsofusePT_kr']
    }
  },
  //   created() {
  //     const languageStore = useLanguageStore()
  //     const initialLang = languageStore.currentLang
  //     if (initialLang) {
  //       languageStore.setLangId(initialLang)
  //     } else {
  //       languageStore.setLangId('ko')
  //     }
  //   },
  mounted() {
    console.log('App.vue mounted, AOS init')
    AOS.init({
      duration: 1200,
      once: true
    })
  }
}
</script>

<style>
html,
body {
  height: 100%; /* 뷰포트 높이만큼 늘어나도록 */
  margin: 0; /* 기본 여백 제거 */
  padding: 0; /* 기본 패딩 제거 */
}
.app-wrapper {
  /* :class="wrapperClass"에 해당하는 CSS 클래스 */
  display: flex; /* Flexbox 컨테이너로 만듭니다. */
  flex-direction: column; /* 자식 요소들을 세로 방향으로 정렬합니다. */
  min-height: 100vh; /* 최소한 뷰포트 높이만큼 차지하도록 합니다. height: 100vh 대신 min-height를 사용하면, 콘텐츠가 뷰포트보다 길어져도 스크롤 가능하게 됩니다. */
}
.main-content-area {
  flex-grow: 1; /* 이 속성이 중요합니다! 남은 수직 공간을 모두 차지하여 푸터를 아래로 밀어냅니다. */
  /* 필요하다면 여기에 페이지 콘텐츠를 위한 공통 패딩을 추가할 수 있습니다. */
  /* padding: 20px 0; */
}

.main-content-area.dashbaord-bg {
  background-color: #4A3B32;
}
</style>
