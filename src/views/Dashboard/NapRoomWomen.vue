<template>
  <div class="amenities-container">
    <div class="time-status-container">
      <p v-if="!isApiError" class="time-display">{{ timeUntilRefresh }}초 후 화면 갱신</p>
      <p v-else class="error-display">🚫 데이터 갱신 실패. 재시도 중...</p>
    </div>
    <SeatLiveFemale :key="seatCompKey" :seats="seatDataFemale" />
  </div>
</template>

<script>
import DashboardService from '@/services/API/DashboardService'
import SeatLiveFemale from '@/components/amenities/SeatLiveFemale.vue'
import { seatSlotsTemplateFemale } from '@/services/mockData/sleepingRoomBaseData'

const REFRESH_INTERVAL_MS = 60000 // 1분

export default {
  name: 'NapRoomWomen',
  components: {
    SeatLiveFemale
  },
  data() {
    return {
      seatCompKey: 1,
      seatDataFemale: this.deepClone(seatSlotsTemplateFemale),
      selectedSeats: [],
      refreshTimer: null, // 타이머를 저장할 변수 추가
      uiTimer: null, // 1초마다 UI를 갱신할 타이머
      timeUntilRefresh: REFRESH_INTERVAL_MS / 1000, // 다음 갱신까지 남은 시간 (초)
      lastRefreshTimestamp: Date.now(), // 마지막으로 갱신을 시작한 시간
      isApiError: false // API 오류 상태를 추적하는 플래그
    }
  },
  created() {
    this.dashboardService = new DashboardService()
    this.fetchDashboard() // 컴포넌트 생성 시 데이터 일단 1회 호출
  },
  mounted() {
    this.seatCompKey++
    // 1분(60000ms)마다 fetchDashboard 함수를 호출하는 타이머 설정
    this.refreshTimer = setInterval(this.fetchDashboard, REFRESH_INTERVAL_MS)
    // 1초마다 현재 시간과 갱신 시간 UI 갱신
    this.uiTimer = setInterval(this.updateUiDisplay, 1000)
  },
  // 컴포넌트가 파괴되기 전에 타이머를 정리하여 메모리 누수 방지
  beforeDestroy() {
    clearInterval(this.refreshTimer)
    clearInterval(this.uiTimer)
  },
  methods: {
    deepClone(obj) {
      return JSON.parse(JSON.stringify(obj))
    },
    // UI 표시를 업데이트하는 메소드
    updateUiDisplay() {
      // 오류가 아닐 때만 카운트다운을 표시
      if (!this.isApiError) {
        const elapsed = Date.now() - this.lastRefreshTimestamp
        const remaining = REFRESH_INTERVAL_MS - elapsed
        this.timeUntilRefresh = Math.max(0, Math.round(remaining / 1000))
      }
    },
    // 예약 정보를 불러오는 메소드
    async fetchDashboard() {
      try {
        const dashboardRes = await this.dashboardService.getDashboardNapRoomWomen()
        const updatedSeatData = this.deepClone(seatSlotsTemplateFemale)

        if (dashboardRes && dashboardRes.data) {
          console.log('#여자수면실 예약 Data', dashboardRes.data)
          const reservations = dashboardRes.data.reservation

          if (reservations && reservations.length > 0) {
            reservations.forEach((reservation) => {
              const seatNumber = reservation.display_id
              const seatIndex = updatedSeatData.findIndex(
                (seat) => seat.number === String(seatNumber)
              )
              if (seatIndex !== -1) {
                updatedSeatData[seatIndex].status = false // Occupied
                updatedSeatData[seatIndex].reservationDetails = reservation
                updatedSeatData[seatIndex].currentUser = reservation.name
              }
            })
          }
        }
        this.seatDataFemale = updatedSeatData
        this.isApiError = false
        this.lastRefreshTimestamp = Date.now()
        this.seatCompKey++
      } catch (err) {
        this.isApiError = true
        console.error('대시보드 불러오는 중 오류가 발생했습니다:', err)
      }
    }
  }
}
</script>

<!-- <style scoped>
.amenities-container {
  /* 원하는 너비로 고정합니다. */
  min-width: 1280px;

  /* 고정된 너비의 컨테이너를 화면 중앙에 오도록 정렬합니다. */
  margin: 0 auto;
}
</style> -->

<style scoped>
.amenities-container {
  background-color: #4a3b32;
}

.time-status-container {
  position: absolute;
  top: 10px;
  right: 20px;
  text-align: right;
  color: #ffffff;
  font-size: 14px;
}
.time-display {
  color: #96887f;
  margin: 0;
  padding: 2px 0;
}
.error-display {
  margin: 0;
  padding: 2px 0;
  color: #ff4d4f; /* 눈에 띄는 빨간색 계열 */
}
</style>
