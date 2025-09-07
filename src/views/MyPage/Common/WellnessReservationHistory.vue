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
              <PtReservationList :current-lang="currentLang" :key="tabCompKey" />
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
                :key="tabCompKey"
              />
              <GolfSeatReservationList
                v-if="activeSubTab === 'seat'"
                :current-lang="currentLang"
                :key="tabCompKey"
              />
            </Tabs>
            <Tabs :title="gxDisplayTitle">
              <GxReservationList :current-lang="currentLang" :key="tabCompKey" />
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
  name: 'WellnessReservationHistory',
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
      const baseKey = 'pt'
      return this.isMobile ? this.$t(baseKey + 'Mobile') : this.$t(baseKey)
    },
    golfDisplayTitle() {
      const baseKey = 'golf'
      return this.isMobile ? this.$t(baseKey + 'Mobile') : this.$t(baseKey)
    },
    gxDisplayTitle() {
      const baseKey = 'gx'
      return this.isMobile ? this.$t(baseKey + 'Mobile') : this.$t(baseKey)
    }
  },
  watch: {
    currentLang() {
      // 언어 변경 감지
      // 현재 활성화된 탭의 논리적 키를 찾아서, 변경된 언어에 맞는 표시 제목으로 activeTab 업데이트
      const logicalKey = this.getLogicalKeyForActiveDisplayTitle(this.activeTab)
      this.activeTab = this.getCurrentDisplayTitleForLogicalKey(logicalKey)
      this.tabCompKey++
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

      contractType: '',
      contractId: '',
      tabCompKey: 1 // 언어변경시 탭 목록 갱신! (서버에서 받는 상태 정보때문에...)
    }
  },
  methods: {
    setActiveSubTab(tabName) {
      this.activeSubTab = tabName
      localStorage.setItem('mypage_wellness_activeSubTab', tabName)
    },
    ///// Tab 관련 시작 /////
    // 리사이즈에 따라서 탭 제목이 틀려지면서 매우 복잡해짐.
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
      //   this.loadDataForLogicalTab(logicalKey) // 새 탭 데이터 로드
    },
    // loadDataForLogicalTab(logicalKey) {
    //   console.log(`Loading data for logical tab: ${logicalKey}`)
    // },
    setInitialActiveTab() {
      this.activeTab = this.getCurrentDisplayTitleForLogicalKey(this.initialLogicalTab)
      //   this.loadDataForLogicalTab(this.initialLogicalTab)
    }
    ///// Tab 관련 끝 /////
  },
  created() {
    this.activeTab = this.initialLogicalTab
    this.AmenitiesService = new AmenitiesService()
    if (typeof window !== 'undefined') {
      this.handleResize() // 초기 isMobile 상태 설정
    }
  },
  mounted() {
    // isMobile 상태가 설정된 후 초기 activeTab 설정
    this.setInitialActiveTab()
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
