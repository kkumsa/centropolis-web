<template>
  <div class="reservation-list-container" v-show="!isLoading">
    <div class="list-summary" v-if="!isDetailViewMode">
      {{ $t('RESERVATION_COMMON.total') }} <span>{{ fullReservations.length || 0 }}</span
      >{{ $t('RESERVATION_COMMON.items') }}
    </div>
    <div class="desktop-only" v-if="!isDetailViewMode">
      <table class="table">
        <thead>
          <tr>
            <th>
              {{ $t('GX.MYPAGE.reservationNo') }}
            </th>
            <th>
              {{ $t('GX.MYPAGE.seatNo') }}
            </th>
            <th>
              {{ $t('GX.MYPAGE.reservationDate') }}
            </th>
            <th>
              {{ $t('GX.MYPAGE.reservationTime') }}
            </th>
            <th>
              {{ $t('GX.MYPAGE.reservationStatus') }}
            </th>
            <th>
              {{ $t('GX.MYPAGE.reservationManagement') }}
            </th>
          </tr>
        </thead>
        <tbody v-if="displayedReservations?.length">
          <tr v-for="(item, index) in displayedReservations" :key="index">
            <td>
              <span class="t-gray">{{ item.classId }}</span>
            </td>
            <td>
              <span class="t-gray">{{ item.className }}</span>
            </td>
            <td>
              {{ formatMobileDate(item.classDate) }}
            </td>
            <td>
              {{ formatTime(item.classTime) }}
            </td>
            <td>{{ item.display_status }}</td>
            <td>
              <button
                type="button"
                @click.prevent.stop="requestCancelConfirm(item.classId)"
                :disabled="item.cancellable === true ? false : true"
                :style="{
                  marginLeft: '0px',
                  cursor: item.cancellable === true ? 'pointer' : 'default'
                }"
                :class="
                  item.cancellable === true
                    ? 'btn outline outline-red small'
                    : 'btn outline disable small'
                "
              >
                {{ $t('SLEEPING_ROOM.btnCancel') }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-if="displayedReservations.length === 0" class="no-reservations">
        {{ $t('RESERVATION_COMMON.NoReservations') }}
      </div>
      <div v-else class="load-more-container" v-if="!isDetailViewMode">
        <button
          type="button"
          :class="hasMore ? 'btn outline outline-red large' : 'btn outline disable large'"
          @click="loadMore"
        >
          {{ $t('RESERVATION_COMMON.loadMore') }}
        </button>
      </div>
    </div>

    <div class="mobile-only" v-if="!isDetailViewMode">
      <div v-if="reservations.length === 0" class="no-reservations-mobile">
        {{ $t('RESERVATION_COMMON.NoReservations') }}
      </div>

      <div
        v-for="item in displayedReservations"
        :key="item.reservation_id"
        class="reservation-card"
      >
        <div class="card-status">
          {{ item.display_status }}
        </div>
        <div class="card-content">
          <div class="info-row">
            <span class="label">{{ $t('GX.MYPAGE.seatNo') }}</span>
            <span class="value">{{ item.className }}</span>
          </div>
          <div class="info-row">
            <span class="label">{{ $t('GX.MYPAGE.reservationDate') }}</span>
            <span class="value">{{ formatMobileDate(item.classDate) }}</span>
          </div>
          <div class="info-row">
            <span class="label">{{ $t('GX.MYPAGE.reservationTime') }}</span>
            <span class="value">{{ formatTime(item.classTime) }}</span>
          </div>
          <div class="card-command">
            <button
              type="button"
              :style="{
                color: item.cancellable === true ? '' : 'silver'
              }"
              :disabled="item.cancellable === true ? false : true"
              @click.prevent.stop="requestCancelConfirm(item.classId)"
            >
              {{ $t('RESERVATION_COMMON.btnCancel') }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- <PaginationComponent
      v-if="!isDetailViewMode && paginations.total_pages > 1"
      :current-page="paginations.current_page"
      :total-pages="paginations.total_pages"
      :page-range="5"
      @page-changed="handlePageChange"
    /> -->

    <ConfirmationModal
      :isConfirm="isConfirm"
      :confirmBtn="$t('CONFIRMATIONMODAL.confirmBtn')"
      :cancelBtn="$t('CONFIRMATIONMODAL.cancelBtn')"
      @confirm="requestCancelReservation()"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.cancelReservationTitle') }}</h5>
      <p>{{ $t('CONFIRMATIONMODAL.cancelReservationDescription') }}</p>
    </ConfirmationModal>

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

<script setup>
import { defineProps, onMounted, computed, ref } from 'vue'
import SimpleModal from '@/components/SimpleModal.vue'
import ConfirmationModal from '@/components/ConfimationModal.vue'
import PaginationComponent from '@/components/common/PaginationComponent.vue'
import MypageService from '@/services/API/MypageService'

const props = defineProps({
  currentLang: {
    type: String,
    default: () => 'ko'
  }
})

// 로딩 유무
const isLoading = ref(false)
// 모달 - 에러 메시지
const errorMsg = ref('')
const errorTitle = ref('')
const isOpen = ref(false)
// 모달 - 확인 메시지
const isConfirm = ref(false)
// 상세 보기 모드
const isDetailViewMode = ref(false)
// 예약 정보
const reservationId = ref(0)
const selectedReservationId = ref(null)
const reservationDetail = ref({})
const reservations = ref([]) // 예약 목록

// --- Load More 로직 --- ///
const INITIAL_LIMIT = 10 // 한 번에 불러올 개수
const currentDisplayCount = ref(INITIAL_LIMIT) // 현재 보여줄 예약 개수
const fullReservations = ref([]) // API에서 받아온 전체 예약 목록
const displayedReservations = computed(() => {
  return fullReservations.value.slice(0, currentDisplayCount.value)
})

// 더 불러올 데이터가 있는지 여부 계산
const hasMore = computed(() => {
  return currentDisplayCount.value < fullReservations.value.length
})

onMounted(async () => {
  await requestReservationList() // 초기 로드시 API에서 전체 목록을 불러옵니다.
})

// --- For Pagination Component --- ///
// const paginations = ref([])
// const handlePageChange = async (newPage) => {
//   await requestReservationList({
//     limit: paginations.value.pagination_limit,
//     page: newPage
//   })
// }
// --- For Pagination Component --- ///

// 날짜 형식을 '2025.01.18'과 같이 변경
const formatMobileDate = (mobileDate) => {
  if (mobileDate) return mobileDate.replaceAll('-', '.')
  return ''
}

// 시간 형식을 '오전 10:00'과 같이 변경
const formatTime = (timeString) => {
  if (!timeString || !timeString.includes(':')) return ''
  const [hour, minute] = timeString.split(':')
  let h = parseInt(hour, 10)
  const period = h >= 12 ? '오후' : '오전'
  if (h === 0) {
    h = 12
  } else if (h > 12) {
    h -= 12
  }
  return `${period} ${h}:${minute}`
}

const requestReservationList = async () => {
  isLoading.value = true
  const mypageService = new MypageService()
  try {
    await mypageService.getGxReservationList({ page: 1, limit: 10 }).then((res) => {
      console.log('###requestReservationList res###', res)
      // --- 여기부터 테스트 데이터 적용 ---
      //   const testData = [
      //     {
      //       classId: 'GX001',
      //       className: '1번 스튜디오 - 요가',
      //       classDate: '2025-07-15',
      //       classTime: '10:00',
      //       status: 'ENROLLED',
      //       display_status: '예약 완료'
      //     },
      //     {
      //       classId: 'GX002',
      //       className: '2번 스튜디오 - 필라테스',
      //       classDate: '2025-07-16',
      //       classTime: '14:30',
      //       status: 'COMPLETED',
      //       display_status: '이용 완료'
      //     },
      //     {
      //       classId: 'GX003',
      //       className: '3번 스튜디오 - 줌바',
      //       classDate: '2025-07-17',
      //       classTime: '09:00',
      //       status: 'CANCELED',
      //       display_status: '예약 취소'
      //     },
      //     {
      //       classId: 'GX004',
      //       className: '1번 스튜디오 - 에어로빅',
      //       classDate: '2025-07-18',
      //       classTime: '11:00',
      //       status: 'ENROLLED',
      //       display_status: '예약 완료'
      //     },
      //     {
      //       classId: 'GX005',
      //       className: '2번 스튜디오 - 스피닝',
      //       classDate: '2025-07-19',
      //       classTime: '18:00',
      //       status: 'ENROLLED',
      //       display_status: '예약 완료'
      //     },
      //     {
      //       classId: 'GX006',
      //       className: '3번 스튜디오 - 요가 (심화)',
      //       classDate: '2025-07-20',
      //       classTime: '10:30',
      //       status: 'ENROLLED',
      //       display_status: '예약 완료'
      //     },
      //     {
      //       classId: 'GX007',
      //       className: '1번 스튜디오 - 필라테스 (기구)',
      //       classDate: '2025-07-21',
      //       classTime: '16:00',
      //       status: 'ENROLLED',
      //       display_status: '예약 완료'
      //     },
      //     {
      //       classId: 'GX008',
      //       className: '2번 스튜디오 - 줌바 댄스',
      //       classDate: '2025-07-22',
      //       classTime: '19:00',
      //       status: 'ENROLLED',
      //       display_status: '예약 완료'
      //     },
      //     {
      //       classId: 'GX009',
      //       className: '3번 스튜디오 - 서킷 트레이닝',
      //       classDate: '2025-07-23',
      //       classTime: '08:00',
      //       status: 'COMPLETED',
      //       display_status: '이용 완료'
      //     },
      //     {
      //       classId: 'GX010',
      //       className: '1번 스튜디오 - GX 복싱',
      //       classDate: '2025-07-24',
      //       classTime: '20:00',
      //       status: 'ENROLLED',
      //       display_status: '예약 완료'
      //     },
      //     {
      //       classId: 'GX011',
      //       className: '2번 스튜디오 - 발레핏',
      //       classDate: '2025-07-25',
      //       classTime: '13:00',
      //       status: 'ENROLLED',
      //       display_status: '예약 완료'
      //     },
      //     {
      //       classId: 'GX012',
      //       className: '3번 스튜디오 - 명상',
      //       classDate: '2025-07-26',
      //       classTime: '07:00',
      //       status: 'CANCELED',
      //       display_status: '예약 취소'
      //     },
      //     {
      //       classId: 'GX013',
      //       className: '1번 스튜디오 - 코어 강화',
      //       classDate: '2025-07-27',
      //       classTime: '17:00',
      //       status: 'ENROLLED',
      //       display_status: '예약 완료'
      //     },
      //     {
      //       classId: 'GX014',
      //       className: '2번 스튜디오 - 플라잉 요가',
      //       classDate: '2025-07-28',
      //       classTime: '11:30',
      //       status: 'ENROLLED',
      //       display_status: '예약 완료'
      //     },
      //     {
      //       classId: 'GX015',
      //       className: '3번 스튜디오 - 타바타',
      //       classDate: '2025-07-29',
      //       classTime: '15:00',
      //       status: 'ENROLLED',
      //       display_status: '예약 완료'
      //     }
      //   ]
      //   fullReservations.value =
      //     testData.map((originalItem) => {
      //       const item = { ...originalItem }
      //       return item
      //     }) || []
      fullReservations.value =
        res.data?.enrolledGx.map((originalItem) => {
          const item = { ...originalItem }
          return item
        }) || []
      // 초기 로드 시 보여줄 개수 설정
      currentDisplayCount.value = INITIAL_LIMIT
      //   paginations.value = res.data
      //   paginations.value.current_page = 1
      //   paginations.value.pagination_limit = 10
      //   paginations.value.total_pages = 1
      //   paginations.value.total_records = tempReservations.length || 0
      // paginations.value.current_page, ..pagination_limit, ..total_pages, ..total_records
    })
  } catch (err) {
    console.log('err', err)
  } finally {
    isLoading.value = false
  }
}

// '더보기' 버튼 클릭 시 실행될 함수
const loadMore = () => {
  currentDisplayCount.value = Math.min(
    currentDisplayCount.value + INITIAL_LIMIT,
    fullReservations.value.length
  )
}

const requestCancelConfirm = (id) => {
  selectedReservationId.value = id
  isConfirm.value = true
}
const requestCancelReservation = async () => {
  isConfirm.value = false
  if (selectedReservationId.value) {
    const mypageService = new MypageService()
    const data = { classId: selectedReservationId.value }
    try {
      await mypageService
        .setGxReservationCancel(data)
        .then(async (res) => {
          console.log('#paginations', paginations.value)
          await requestReservationList()
        })
        .catch((err) => {
          isOpen.value = true
          const error = err?.response?.data
          errorTitle.value = error?.message || 'Something went wrong'
        })
    } catch (err) {
      console.log(err)
    }
  }
}
</script>

<style scoped>
/* [추가] Load More 버튼 스타일 */
.load-more-container {
  text-align: center;
  margin-top: 20px;
}
</style>
