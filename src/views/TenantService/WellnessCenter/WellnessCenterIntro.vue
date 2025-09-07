<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" v-show="!$route.meta.hideHeader" />

  <div class="cmn-main-gap">
    <div class="small-container">
      <div class="cmn-hdr text-center" data-aos="fade-down">
        <h2>{{ $t('WELLNESS_CENTER.title') }}</h2>
        <h4>{{ $t('WELLNESS_CENTER.subTitle') }}</h4>
      </div>

      <TabWrapper :activeTab="activeTab" @selectedTab="switchTab">
        <Tabs :title="centerInfoDisplayTitle">
          <WellnessCenterInfo />
        </Tabs>
        <Tabs :title="personalTrainerDisplayTitle">
          <WellnessCenterPt />
        </Tabs>
        <Tabs :title="golfProDisplayTitle">
          <WellnessCenterGolf />
        </Tabs>
        <Tabs :title="gxProgramDisplayTitle">
          <WellnessCenterGx />
        </Tabs>
      </TabWrapper>
      <div class="btn-group mt-60" v-if="!$route.meta.hideHeader">
        <button
          type="button"
          @click="amentiesGuard('AmenitiesHome')"
          class="btn outline outline-red"
        >
          목록으로
        </button>
        <button
          v-if="exclusivePassType == 'Basic'"
          type="button"
          @click="amentiesGuard('WellnessCenterReservationPt')"
          class="btn"
        >
          {{ $t('AMENTIES_HOME.btnReservation') }}
        </button>
        <button
          v-else-if="exclusivePassType === 'Golf'"
          type="button"
          @click="amentiesGuard('WellnessCenterReservationGolf')"
          class="btn"
        >
          Golf {{ $t('AMENTIES_HOME.btnReservation') }}
        </button>
        <button
          v-else-if="exclusivePassType === 'Gx'"
          type="button"
          @click="amentiesGuard('WellnessCenterGxReservation')"
          class="btn"
        >
          GX {{ $t('AMENTIES_HOME.btnReservation') }}
        </button>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t('MODAL.Check')" @close="isOpen = false">
      <h5>{{ $t('MODAL.AccessDeniedTitle') }}</h5>
      <p>{{ $t('MODAL.AccessDeniedDescription') }}</p>
    </SimpleModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import TabWrapper from '@/components/TabWrapper.vue'
import Tabs from '@/components/Tabs.vue'
import SimpleModal from '@/components/SimpleModal.vue'
import BannerImage from '@/assets/images/tenant-service-home-banner.jpg'
import { useLanguageStore } from '@/store/languageStore'
import Swal from 'sweetalert2'
// 탭 컴포넌트
import WellnessCenterInfo from './WellnessCenterInfo.vue'
import WellnessCenterPt from './WellnessCenterPt.vue'
import WellnessCenterGolf from './WellnessCenterGolf.vue'
import WellnessCenterGx from './WellnessCenterGx.vue'
import MembershipService from '@/services/API/MembershipService'

export default {
  name: 'TenantServiceHome',
  components: {
    InnerBanner,
    Breadcrumb,
    TabWrapper,
    Tabs,
    SimpleModal,
    WellnessCenterInfo,
    WellnessCenterPt,
    WellnessCenterGolf,
    WellnessCenterGx
  },
  props: {
    initialLogicalTab: {
      type: String,
      default: 'centerInfo' // 기본 활성 탭
    }
  },
  computed: {
    currentLang() {
      const languageStore = useLanguageStore()
      return languageStore.currentLang
    },
    // 각 탭의 다국어 및 모바일 축약형을 지원하는 computed 속성들
    centerInfoDisplayTitle() {
      const baseKey = 'centerInfo' // 실제 i18n 키 경로로 수정
      return this.isMobile ? this.$t(baseKey + 'Mobile') : this.$t(baseKey)
    },
    personalTrainerDisplayTitle() {
      const baseKey = 'personalTrainer'
      return this.isMobile ? this.$t(baseKey + 'Mobile') : this.$t(baseKey)
    },
    golfProDisplayTitle() {
      // '수면실' 탭
      const baseKey = 'golfPro' // 또는 SLEEPING_ROOM
      return this.isMobile ? this.$t(baseKey + 'Mobile') : this.$t(baseKey)
    },
    gxProgramDisplayTitle() {
      const baseKey = 'gxProgram'
      return this.isMobile ? this.$t(baseKey + 'Mobile') : this.$t(baseKey)
    }
  },
  watch: {
    currentLang() {
      // 언어 변경 감지
      // 현재 활성화된 탭의 논리적 키를 찾아서, 변경된 언어에 맞는 표시 제목으로 activeTab 업데이트
      const logicalKey = this.getLogicalKeyForActiveDisplayTitle(this.activeTab)
      this.activeTab = this.getCurrentDisplayTitleForLogicalKey(logicalKey) //   if (this.isExecutiveDetail) {
      //     //
      //   }
      //   if (this.isConferenceDetail) {
      //     //
      //   }
      //   if (this.displayFitness) {
      //     //
      //   }
      //   if (this.isRefreshDetail) {
      //     //
      //   }
    },
    isMobile() {
      // 화면 크기 변경 감지
      const logicalKey = this.getLogicalKeyForActiveDisplayTitle(this.activeTab)
      this.activeTab = this.getCurrentDisplayTitleForLogicalKey(logicalKey)
    },
    initialLogicalTab(newLogicalKey) {
      // URL 통해 전달된 탭 변경 감지
      this.activeTab = this.getCurrentDisplayTitleForLogicalKey(newLogicalKey)
      // this.loadDataForLogicalTab(newLogicalKey) // 해당 탭 데이터 로드
    }
  },

  data() {
    return {
      isMobile: false,
      activeTab: '',
      banner: BannerImage,
      isOpen: false,
      errorTitle: '',
      errorMsg: '',
      isLoggedin: localStorage.getItem('access_token'),
      account_type: localStorage.getItem('account_type'),
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'tenantService',
          navigate: 'TenantServiceHome',
          isChild: 'Home'
        },
        {
          name: 'amenity',
          navigate: 'AmenitiesHome',
          isChild: 'Tenant Service'
        }
      ],
      exclusivePassType: ''
    }
  },
  methods: {
    ///// Tab 관련 끝 /////
    handleResize() {
      this.isMobile = window.innerWidth < 768 // 예: 768px 미만을 모바일로 간주 (필요시 조정)
    },

    getCurrentDisplayTitleForLogicalKey(logicalKey) {
      switch (logicalKey) {
        case 'centerInfo':
          return this.centerInfoDisplayTitle
        case 'personalTrainer':
          return this.personalTrainerDisplayTitle
        case 'golfPro':
          return this.golfProDisplayTitle
        case 'gxProgram':
          return this.gxProgramDisplayTitle
        default:
          return this.centerInfoDisplayTitle // 기본값
      }
    },

    getLogicalKeyForActiveDisplayTitle(displayTitle) {
      if (displayTitle === this.centerInfoDisplayTitle) return 'centerInfo'
      if (displayTitle === this.personalTrainerDisplayTitle) return 'personalTrainer'
      if (displayTitle === this.golfProDisplayTitle) return 'golfPro'
      if (displayTitle === this.gxProgramDisplayTitle) return 'gxProgram'
      return this.initialLogicalTab || 'centerInfo' // 현재 activeTab과 일치하는게 없으면 initial prop 또는 기본값
    },
    switchTab(clickedDisplayTitle) {
      console.log(`Switching to tab: ${clickedDisplayTitle}`)
      this.activeTab = clickedDisplayTitle
      const logicalKey = this.getLogicalKeyForActiveDisplayTitle(clickedDisplayTitle)
      // URL의 쿼리 파라미터도 논리적 키로 업데이트 (페이지 새로고침이나 공유 시 상태 유지)
      if (this.$route.query.tab !== logicalKey) {
        this.$router.push({ query: { ...this.$route.query, tab: logicalKey } }).catch((err) => {
          if (err.name !== 'NavigationDuplicated' && err.name !== 'NavigationCancelled') {
            console.error(err)
          }
        })
      }
      this.loadDataForLogicalTab(logicalKey) // 새 탭 데이터 로드
    },
    loadDataForLogicalTab(logicalKey) {
      console.log(`Loading data for logical tab: ${logicalKey}`)
      // 각 logicalKey에 맞는 데이터 로딩 함수 호출
      // 예: if (logicalKey === 'centerInfo') this.requestExecutiveLoungeList(...);
      // 이미 로드된 데이터는 다시 로드하지 않도록 최적화 가능
      //   this.isExecutiveDetail = false
      //   this.isConferenceDetail = false
      //   this.isRefreshDetail = false
      //   this.displayFitness = false
      switch (logicalKey) {
        case 'centerInfo':
          break
        case 'personalTrainer':
          break
        case 'golfPro':
          break
        case 'gxProgram':
          break
      }
    },
    setInitialActiveTab() {
      this.activeTab = this.getCurrentDisplayTitleForLogicalKey(this.initialLogicalTab)
      //   this.loadDataForLogicalTab(this.initialLogicalTab)
    },
    ///// Tab 관련 끝 /////

    setLangId() {
      const languageStore = useLanguageStore()
      const langFromQuery = this.$route.query.lang
      languageStore.setLangId(langFromQuery || 'ko')
    },
    amentiesGuard(to) {
      if (to) {
        this.$router.push({
          name: to
        })
      } else {
        this.modalOpen()
      }
    },
    modalOpen() {
      Swal.fire({
        title: 'Working in progress',
        html: `<div class="text-center">Coming Soon<br/>2025.09.01 Grand Open</div>`,
        confirmButtonColor: '#B9644C'
      })
    },
    async getMembership() {
      try {
        await this.MembershipService.getMembership().then((res) => {
          // this.exclusivePassType = res.data.wellness_center_membership.pass_type
          // this.account_type = res.data.wellness_center_membership.account_type
          // this.isLoggedin = res.data.wellness_center_membership.is_loggedin
          if (res?.data?.wellness_center_membership?.golfUseYn === true) {
            this.exclusivePassType = 'Golf'
          } else if (res?.data?.wellness_center_membership?.groupSessionUseYn === true) {
            this.exclusivePassType = 'Gx'
          } else {
            this.exclusivePassType = ''
          }
          // } else {
          //   res?.data?.wellness_center_membership?.contracts.forEach((contract) => {
          //     if (contract.passType === 'GX') {
          //       this.exclusivePassType = 'Gx'
          //     } else if (contract.passType === 'Basic') {
          //       this.exclusivePassType = 'Basic'
          //     }
          //   })
          // }
          console.log('MEMBERSHIP', this.exclusivePassType, res.data.wellness_center_membership)
        })
      } catch (err) {
        console.log(err)
      }
    },
  },
  created() {
    this.MembershipService = new MembershipService()
    this.activeTab = this.initialLogicalTab
    if (typeof window !== 'undefined') {
      this.handleResize() // 초기 isMobile 상태 설정
    }
  },
  mounted() {
    this.setLangId()
    this.setInitialActiveTab()
    this.getMembership()
    
  }
}
</script>
