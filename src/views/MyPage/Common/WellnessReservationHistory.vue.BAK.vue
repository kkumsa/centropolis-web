<template>
  <div class="inner-wrapper">
    <Breadcrumb :links="breadcrumbData" />
    <div class="tenant-company-staff-panel cmn-main-gap">
      <div class="container">
        <div class="cmn-hdr text-center">
          <h2>{{ $t('RESERVATION_COMMON.title.wellnessReservationHistory') }}</h2>
        </div>
        <div class="company-staff-tab-block">
          <!-- <form method=""> -->
          <TabWrapper :activeTab="activeTab" @selectedTab="switchTab">
            <Tabs :title="ptDisplayTitle">
              <PtReservationList :current-lang="currentLang" />
            </Tabs>
            <Tabs :title="golfDisplayTitle">
              <div class="tab-header">
                <button
                  type="button"
                  :class="{ active: activeSubTab === 'lesson' }"
                  @click="setActiveSubTab('lesson')"
                >
                  {{ $t('GOLF_LESSON.subTab') }}
                </button>
                <button
                  type="button"
                  :class="{ active: activeSubTab === 'seat' }"
                  @click="setActiveSubTab('seat')"
                >
                  {{ $t('GOLF_SEAT.subTab') }}
                </button>
              </div>
              <GolfLessonReservationList
                v-if="activeSubTab === 'lesson'"
                :current-lang="currentLang"
              />
              <GolfSeatReservationList v-if="activeSubTab === 'seat'" :current-lang="currentLang" />
            </Tabs>
            <Tabs :title="gxDisplayTitle">
              <GxReservationList :current-lang="currentLang" />
            </Tabs>
          </TabWrapper>
          <!-- </form> -->
        </div>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.Check`)" @close="isOpen = false">
      <div v-if="errorTitle">
        <h5>{{ errorTitle }}</h5>
        <p v-if="errorMsg">{{ errorMsg }}</p>
      </div>
      <div v-if="!errorTitle">
        <h5 v-if="errorMsg">{{ errorMsg }}</h5>
      </div>
    </SimpleModal>
  </div>
</template>

<script>
import TabWrapper from '@/components/TabWrapper.vue'
import Tabs from '@/components/Tabs.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import AmenitiesService from '../../../services/API/AmenitiesService'
import SimpleModal from '@/components/SimpleModal.vue'
import PtReservationList from '../amenities/PtReservationList.vue'
import GolfLessonReservationList from '../amenities/GolfLessonReservationList.vue'
import GolfSeatReservationList from '../amenities/GolfSeatReservationList.vue'
import GxReservationList from '../amenities/GxReservationList.vue'
import { useLanguageStore } from '@/store/languageStore'
export default {
  name: 'AmenityReservationHistory',
  components: {
    Tabs,
    TabWrapper,
    Breadcrumb,
    SimpleModal,
    PtReservationList,
    GolfLessonReservationList,
    GolfSeatReservationList,
    GxReservationList
  },
  props: {
    initialLogicalTab: {
      type: String,
      default: 'golf' // 기본 활성 탭
    }
  },
  computed: {
    currentLang() {
      const languageStore = useLanguageStore()
      return languageStore.currentLang
    },
    // 각 탭의 다국어 및 모바일 축약형을 지원하는 computed 속성들
    ptDisplayTitle() {
      const baseKey = 'pt' // 실제 i18n 키 경로로 수정
      return this.isMobile ? this.$t(baseKey + 'Mobile') : this.$t(baseKey)
    },
    golfDisplayTitle() {
      const baseKey = 'golf'
      return this.isMobile ? this.$t(baseKey + 'Mobile') : this.$t(baseKey)
    },
    gxDisplayTitle() {
      // '수면실' 탭
      const baseKey = 'gx' // 또는 SLEEPING_ROOM
      return this.isMobile ? this.$t(baseKey + 'Mobile') : this.$t(baseKey)
    }
  },
  watch: {
    currentLang() {
      // 언어 변경 감지
      // 현재 활성화된 탭의 논리적 키를 찾아서, 변경된 언어에 맞는 표시 제목으로 activeTab 업데이트
      const logicalKey = this.getLogicalKeyForActiveDisplayTitle(this.activeTab)
      this.activeTab = this.getCurrentDisplayTitleForLogicalKey(logicalKey)

      // 기존 언어 변경 시 데이터 로딩 로직 유지
      this.requestPtList({ page: 1, limit: 10 })
      this.requestGolfList({ page: 1, limit: 10 })
      this.requestGxList({ page: 1, limit: 10 })
      if (this.isExecutiveDetail) {
        this.requestDetailPt(this.loungeId)
      }
      if (this.isConferenceDetail) {
        this.requestDetailGolf(this.conferenceId)
      }
      if (this.isRefreshDetail) {
        this.requestDetailGx(this.refreshId)
      }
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
      activeSubTab: localStorage.getItem('mypage_wellness_activeSubTab') ?? 'lesson',
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'myPage',
          navigate: 'MyPage',
          isChild: 'Home'
        },
        {
          name: 'amenityReservationHistory',
          navigate: '',
          isChild: 'MyPage'
        }
      ],
      isOpen: false,
      errMsg: '',
      errorTitle: '',
      isRefreshDetail: false,
      isExecutiveDetail: false,
      isConferenceDetail: false,
      executiveDetailData: '',
      refreshDetailData: '',
      conferenceDetailData: '',
      ptList: [],
      golfList: [],
      gxList: [],
      ptPagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      golfPagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      gxPagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      refreshPagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      loungeId: '',
      refreshId: '',
      conferenceId: '',
      contractType: '',
      contractId: ''
    }
  },
  methods: {
    setActiveSubTab(tabName) {
      this.activeSubTab = tabName
      localStorage.setItem('mypage_wellness_activeSubTab', tabName)
    },
    ///// Tab 관련 끝 /////
    handleResize() {
      this.isMobile = window.innerWidth < 768 // 예: 768px 미만을 모바일로 간주 (필요시 조정)
    },
    /**
     * 논리적 탭 키를 기반으로 현재 언어 및 화면 크기에 맞는 표시 제목을 반환합니다.
     */
    getCurrentDisplayTitleForLogicalKey(logicalKey) {
      switch (logicalKey) {
        case 'pt':
          return this.ptDisplayTitle
        case 'golf':
          return this.golfDisplayTitle
        case 'gx':
          return this.gxDisplayTitle
        default:
          return this.golfDisplayTitle // 기본값
      }
    },
    /**
     * 현재 표시 중인 탭 제목(activeTab)을 기반으로 논리적 탭 키를 역으로 찾습니다.
     * (URL 업데이트나 언어/화면크기 변경 시 기준점 복구용)
     */
    getLogicalKeyForActiveDisplayTitle(displayTitle) {
      if (displayTitle === this.ptDisplayTitle) return 'pt'
      if (displayTitle === this.golfDisplayTitle) return 'golf'
      if (displayTitle === this.gxDisplayTitle) return 'gx'
      return this.initialLogicalTab || 'pt' // 현재 activeTab과 일치하는게 없으면 initial prop 또는 기본값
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
      // 예: if (logicalKey === 'pt') this.requestPtList(...);
      // 이미 로드된 데이터는 다시 로드하지 않도록 최적화 가능
      this.isExecutiveDetail = false
      this.isConferenceDetail = false
      this.isRefreshDetail = false
      this.displayFitness = false
      switch (logicalKey) {
        case 'pt':
          if (!this.ptList.length) this.requestPtList({ page: 1, limit: 10 })
          break
        case 'golf':
          if (!this.golfList.length) this.requestGolfList({ page: 1, limit: 10 })
          break
        case 'gx':
          if (!this.gxList.length) this.requestGxList({ page: 1, limit: 10 })
          break
        case 'fitness':
          if (!this.fitnessReservationList.length)
            this.requestFitnessReservationList({ page: 1, limit: 10 })
          break
      }
    },
    setInitialActiveTab() {
      this.activeTab = this.getCurrentDisplayTitleForLogicalKey(this.initialLogicalTab)
      //   this.loadDataForLogicalTab(this.initialLogicalTab)
    },
    ///// Tab 관련 끝 /////

    openFilePicker(el, id) {
      try {
        this.contractType = el
        this.contractId = id
        const input = document.createElement('input')
        input.type = 'file'
        input.accept = '.xlsx, .xls'
        input.addEventListener('change', this.handleFileUpload)
        input.click()
      } catch (err) {
        console.log(err)
      }
    },
    async handleFileUpload(event) {
      try {
        console.log('event.target.files[0]', event.target.files[0])
        var formData = new FormData()
        formData.append('type', this.contractType)
        formData.append('reservation_id', this.contractId)
        formData.append('file_name', event.target.files[0])

        this.AmenitiesService.uploadContract(formData)
          .then((res) => {
            console.log(res)
            if (this.contractType === 'lounge') {
              let index = this.ptList.findIndex((el) => el.id === this.contractId)
              this.ptList[index].contract_uploaded = 'y'
            } else if (this.contractType === 'conference') {
              let index = this.golfList.findIndex((el) => el.conference_id === this.contractId)
              this.golfList[index].contract_uploaded = 'y'
            }
          })
          .catch((err) => {
            console.log('err', err)
          })
      } catch (err) {
        console.log(err)
      }
    },

    async requestCancelExecutiveLoungeReservation(id) {
      try {
        this.AmenitiesService.cancelReservationExecutiveLounge({
          executive_reservation_id: id
        })
          .then((res) => {
            this.isOpen = true
            this.errorTitle = res?.title
            this.errorMsg = res?.message || 'Something went wrong'
            // this.executiveDetailData.can_cancel_button_enabled = 'n'
            this.requestDetailPt(this.loungeId)
            this.requestPtList({ page: 1, limit: 10 })
            // this.executiveDetailData.status = "rejected"
          })
          .catch((err) => {
            this.isOpen = true
            const error = err?.response?.data
            this.errorTitle = error?.title
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },
    // async requestCancelRefreshReservation(id) {
    //   if (confirm('Cancel?')) {
    //     try {
    //       console.log('id====>>>>', id)
    //       this.AmenitiesService.cancelReservationRefresh({ reservation_id: id })
    //         .then((res) => {
    //           this.isOpen = true
    //           this.errorTitle = res?.title
    //           this.errorMsg = res?.message || 'Something went wrong'
    //           this.requestDetailGx(this.refreshId)
    //           this.requestGxList({ page: 1, limit: 10 })
    //           // this.refreshDetailData.can_cancel_button_enabled = 'n'
    //           // this.refreshDetailData.status = "rejected"
    //         })
    //         .catch((err) => {
    //           this.isOpen = true
    //           const error = err?.response?.data
    //           this.errorTitle = error?.title
    //           this.errorMsg = error?.message
    //         })
    //     } catch (err) {
    //       console.log(err)
    //     }
    //   }
    // },
    async requestCancelFitnessReservation(id) {
      try {
        this.AmenitiesService.cancelReservationFitness({ reservation_id: id })
          .then((res) => {
            this.isOpen = true
            this.errorTitle = res?.title
            this.errorMsg = res?.message || 'Something went wrong'
            // this.fitnessDetailData.can_cancel_button_enabled = 'n'
            // this.fitnessDetailData.status = "rejected"
            this.requestFitnessDetail({
              id: this.fitnessDetail.id,
              category: this.fitnessDetail.category
            })
            this.requestFitnessReservationList({ page: 1, limit: 10 })
          })
          .catch((err) => {
            this.isOpen = true
            const error = err?.response?.data
            this.errorTitle = error?.title
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },

    async requestCancelConferenceReservation(id) {
      try {
        this.AmenitiesService.cancelReservationConference({ conference_id: id })
          .then((res) => {
            this.isOpen = true
            this.errorTitle = res?.title
            this.errorMsg = res?.message || 'Something went wrong'
            this.requestDetailGolf(this.conferenceId)
            this.requestGolfList({ page: 1, limit: 10 })
            // this.conferenceDetailData.can_cancel_button_enabled = 'n'
            // this.conferenceDetailData.status = "Rejected"
          })
          .catch((err) => {
            this.isOpen = true
            const error = err?.response?.data
            this.errorTitle = error?.title
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },
    async requestFitnessDetail(fitness) {
      try {
        // [ 'fitness_center', 'pt', 'gx', 'locker']
        this.fitnessDetail = fitness
        const data = {
          reservation_id: fitness.id || this.fitnessDetail.id,
          reservation_category: fitness.category || this.fitnessDetail.category
        }
        this.displayFitness = true
        if (fitness.category === 'pt') {
          this.AmenitiesService.getPtFitnessDetail(data).then((res) => {
            this.fitnessDetailData = res
          })
        } else if (fitness.category === 'gx') {
          this.AmenitiesService.getGxFitnessDetail(data).then((res) => {
            this.fitnessDetailData = res
          })
        } else if (fitness.category === 'locker') {
          this.AmenitiesService.getLockerFitnessDetail(data).then((res) => {
            this.fitnessDetailData = res
          })
        } else if (fitness.category === 'fitness_center') {
          this.AmenitiesService.getFitnessDetail(data).then((res) => {
            this.fitnessDetailData = res
          })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async requestDetailPt(lounge) {
      try {
        this.isExecutiveDetail = true
        this.loungeId = lounge.id || lounge
        console.log('lounge', lounge.id, this.loungeId)
        this.AmenitiesService.getExecutiveLoungeDetail({
          executive_reservation_id: lounge.id || this.loungeId
        }).then((res) => {
          this.executiveDetailData = res
        })
      } catch (err) {
        console.log(err)
      }
    },
    // async requestDetailGx(gx) {
    //   try {
    //     this.isRefreshDetail = true
    //     this.refreshId = gx.reservation_id || gx
    //     this.AmenitiesService.getRefreshDetail({
    //       sleeping_reservation_id: gx.reservation_id || this.refreshId
    //     }).then((res) => {
    //       this.refreshDetailData = res
    //     })
    //   } catch (err) {
    //     console.log(err)
    //   }
    // },
    async requestDetailGolf(conference) {
      try {
        this.isConferenceDetail = true
        this.conferenceId = conference.conference_id || conference
        this.AmenitiesService.getConferencDetail({
          conference_id: conference.conference_id || this.conferenceId
        }).then((res) => {
          this.conferenceDetailData = res
        })
      } catch (err) {
        console.log(err)
      }
    },
    setPagination(data, category) {
      if (category === 'executive') {
        this.ptPagination.current_page = data.current_page
        this.ptPagination.total_pages = data.total_pages
        this.ptPagination.total_records = data.total_records
        this.ptPagination.pagination_limit = data.pagination_limit
      } else if (category === 'conference') {
        this.golfPagination.current_page = data.current_page
        this.golfPagination.total_pages = data.total_pages
        this.golfPagination.total_records = data.total_records
        this.golfPagination.pagination_limit = data.pagination_limit
      } else if (category === 'fitness') {
        this.gxPagination.current_page = data.current_page
        this.gxPagination.total_pages = data.total_pages
        this.gxPagination.total_records = data.total_records
        this.gxPagination.pagination_limit = data.pagination_limit
      } else if (category === 'gx') {
        this.refreshPagination.current_page = data.current_page
        this.refreshPagination.total_pages = data.total_pages
        this.refreshPagination.total_records = data.total_records
        this.refreshPagination.pagination_limit = data.pagination_limit
      }
    },

    async requestPtList(data) {
      try {
        this.AmenitiesService.getExecutiveLoungeList(data).then((res) => {
          this.ptList = res?.executive_lounge_data
          this.setPagination(res, 'executive')
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestFitnessReservationList(data) {
      try {
        this.AmenitiesService.getFitnessReservationList(data).then((res) => {
          this.fitnessReservationList = res?.inquiry_data
          this.setPagination(res, 'fitness')
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestGolfList(data) {
      try {
        this.AmenitiesService.getConferenceReservationList(data).then((res) => {
          this.golfList = res?.inquiry_data
          this.setPagination(res, 'conference')
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestGxList(data) {
      try {
        this.AmenitiesService.getRefreshList(data).then((res) => {
          this.gxList = res?.inquiry_data
          this.setPagination(res, 'gx')
        })
      } catch (err) {
        console.log('err', err)
      }
    }
  },
  created() {
    this.activeTab = this.initialLogicalTab

    this.AmenitiesService = new AmenitiesService()
    // this.requestPtList({ page: 1, limit: 10 })
    // this.requestFitnessReservationList({ page: 1, limit: 10 })
    // this.requestGolfList({ page: 1, limit: 10 })
    // this.requestGxList({ page: 1, limit: 10 })
    // isMobile 초기값 설정 (SSR 환경이 아니라면 여기서 window 접근 가능)
    if (typeof window !== 'undefined') {
      this.handleResize() // 초기 isMobile 상태 설정
    }
  },
  mounted() {
    // if (typeof window !== 'undefined') {
    //   window.addEventListener('resize', this.handleResize)
    // }
    // isMobile 상태가 설정된 후 초기 activeTab 설정
    this.setInitialActiveTab()
  },
  beforeDestroy() {
    // Vue 2의 경우 beforeDestroy, Vue 3의 경우 beforeUnmount
    // if (typeof window !== 'undefined') {
    //   window.removeEventListener('resize', this.handleResize)
    // }
  }
}
</script>

<style>
.reservation-list-container {
  padding: 0px 0px;
  margin: 0 auto; /* Center the content */
  color: #333;
}

.list-summary {
  margin-bottom: 16px;
  font-weight: 500;
  font-size: 1.05rem; /* 글씨 크기를 미세하게 키웠습니다. */
  color: #333; /* 기본 글자 색상 지정 */
}

.list-summary span {
  color: brown;
  margin: 0 3px; /* 숫자 좌우에 약간의 여백을 줍니다. */
}

.tab-header {
  display: flex;
  justify-content: center; /* 이 줄을 추가하세요 */
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.tab-header button {
  margin-top: 5px;
  padding: 4px 15px;
  border: none;
  background-color: transparent;
  cursor: pointer;
  font-size: 0.95rem;
  color: #888;
  border-bottom: 2px solid transparent; /* 비활성 탭 아래 테두리 투명 */
  margin-bottom: -1px; /* 아래 구분선과 겹치도록 */
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.tab-header button.active {
  color: #fff; /* 활성 탭 색상 */
  font-weight: 600;
  border-top-left-radius: 2px;
  border-top-right-radius: 2px;
  background-color: #cc6047;
}

/* Responsive Visibility */
.desktop-only {
  display: none;
}
.mobile-only {
  display: block;
}

@media (min-width: 768px) {
  /* md breakpoint for desktop */
  .desktop-only {
    display: block;
  }
  .mobile-only {
    display: none;
  }
}

.no-reservations {
  padding: 40px 20px;
  text-align: center;
  color: #777;
}
.no-reservations-mobile {
  padding: 40px 20px;
  text-align: center;
  color: #777;
}

.reservation-card {
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 2px;
  padding: 20px;
  margin-bottom: 16px;
  cursor: pointer;
  transition: box-shadow 0.2s ease-in-out;
}

.reservation-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card-status {
  font-size: 1.1rem;
  font-weight: 500; /* 조금 더 굵게 */
  color: #111;
  margin-bottom: 15px;
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 8px; /* 행 간의 간격 */
  font-size: 1rem;
}

.card-command {
  font-size: 1.1rem;
  font-weight: 400; /* 조금 더 굵게 */
  color: #333;
  margin-top: 10px;
  margin-left: 20px;
  text-align: right; /* 오른쪽 정렬 */
}
.card-command button {
  margin-left: 15px;
}

/* 비활성 카드 스타일 추가 */
.reservation-card.is-disabled {
  /* color 속성을 직접 지정하는 것보다 자식 요소들의 색상을 변경하는 것이 더 명확합니다. */
  cursor: default; /* 비활성 상태일 때 커서 모양 변경 */
}
/* is-disabled 클래스 내부의 텍스트 요소들 색상 변경 */
.reservation-card.is-disabled .card-status,
.reservation-card.is-disabled .info-row .label,
.reservation-card.is-disabled .info-row .value {
  color: silver;
}

/* 비활성 카드 스타일 추가 */
.reservation-card.is-noshow {
  /* color 속성을 직접 지정하는 것보다 자식 요소들의 색상을 변경하는 것이 더 명확합니다. */
  cursor: default; /* 비활성 상태일 때 커서 모양 변경 */
}
/* is-disabled 클래스 내부의 텍스트 요소들 색상 변경 */
.reservation-card.is-noshow .card-status,
.reservation-card.is-noshow .info-row .label,
.reservation-card.is-noshow .info-row .value {
  color: #ef4040;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-row .label {
  font-size: 1rem;
  color: #333; /* 레이블 색상 */
}

.info-row .value {
  font-size: 1rem;
  color: #333;
  font-weight: 500;
}
</style>
