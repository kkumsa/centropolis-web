<template>
  <div class="reservation-list-container" v-show="!isLoading">
    <div class="list-summary" v-if="!isDetailViewMode">
      {{ $t('RESERVATION_COMMON.total') }} <span>{{ paginations.total_records || 0 }}</span
      >{{ $t('RESERVATION_COMMON.items') }}
    </div>
    <div class="desktop-only" v-if="!isDetailViewMode">
      <table class="table">
        <thead>
          <tr>
            <th>
              {{ $t('GOLF_LESSON.MYPAGE.reservationNo') }}
            </th>
            <th>
              {{ $t('GOLF_LESSON.MYPAGE.reservationDate') }}
            </th>
            <th>
              {{ $t('GOLF_LESSON.MYPAGE.reservationTime') }}
            </th>
            <th>
              {{ $t('GOLF_LESSON.MYPAGE.reservationStatus') }}
            </th>
          </tr>
        </thead>
        <tbody v-if="reservations?.length">
          <tr class="cursor-point" v-for="(item, index) in reservations" :key="index">
            <td>
              <span class="t-gray">{{ item.reservation_id }}</span>
            </td>
            <td>
              {{ formatMobileDate(item.reservation_date) }}
            </td>
            <td>
              {{ formatTime(item.start_time) }} ~
              {{ formatTime(item.end_time) }}
            </td>
            <td :class="{ 't-gray': item.status === 'used' }">{{ item.display_status }}</td>
          </tr>
        </tbody>
      </table>
      <div v-if="reservations.length === 0" class="no-reservations">
        {{ $t('RESERVATION_COMMON.NoReservations') }}
      </div>
    </div>

    <div class="mobile-only" v-if="!isDetailViewMode">
      <div v-if="reservations.length === 0" class="no-reservations-mobile">
        {{ $t('RESERVATION_COMMON.NoReservations') }}
      </div>

      <div
        v-for="item in reservations"
        :key="item.reservation_id"
        class="reservation-card"
        :class="{
          'is-disabled': item.status !== 'before_use'
        }"
      >
        <div class="card-status">
          {{ item.display_status }}
        </div>
        <div class="card-content">
          <div class="info-row">
            <span class="label">{{ $t('GOLF_LESSON.MYPAGE.reservationDate') }}</span>
            <span class="value">{{ formatMobileDate(item.reservation_date) }}</span>
          </div>
          <div class="info-row">
            <span class="label">{{ $t('GOLF_LESSON.MYPAGE.reservationTime') }}</span>
            <span class="value"
              >{{ formatTime(item.start_time) }} ~ {{ formatTime(item.end_time) }}</span
            >
          </div>
        </div>
      </div>
    </div>

    <PaginationComponent
      v-if="!isDetailViewMode && paginations.total_pages > 1"
      :current-page="paginations.current_page"
      :total-pages="paginations.total_pages"
      :page-range="5"
      @page-changed="handlePageChange"
    />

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
import { defineProps, onMounted, watch, ref } from 'vue'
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

onMounted(async () => {
  // reservations & paginations채움 (주의 아직 paginations 정보가 없음!)
  await requestReservationList({ page: 1, limit: 10 })
})

// --- For Pagination Component --- ///
const paginations = ref([])
const handlePageChange = async (newPage) => {
  await requestReservationList({
    limit: paginations.value.pagination_limit,
    page: newPage
  })
}
// --- For Pagination Component --- ///

// 날짜 형식을 '2025.01.18'과 같이 변경
const formatMobileDate = (mobileDate) => {
  if (mobileDate) return mobileDate.replaceAll('-', '.')
  return ''
}
// 날짜 형식을 '2025-01-18'과 같이 변경
const formatPcDate = (mobileDate) => {
  if (mobileDate) return mobileDate.replaceAll('-', '-')
  return ''
}
// 시간 형식을 '오전 10:00'과 같이 변경
const formatTime = (timeString) => {
  if (!timeString || !timeString.includes(':')) return ''
  const [hour, minute] = timeString.split(':')
  let h = parseInt(hour, 10)
  let am = props.currentLang === 'ko' ? '오전' : 'AM'
  let pm = props.currentLang === 'ko' ? '오후' : 'PM'
  const period = h >= 12 ? am : pm
  if (h === 0) {
    h = 12
  } else if (h > 12) {
    h -= 12
  }
  return `${period} ${h}:${minute}`
}

const requestReservationList = async (data) => {
  isLoading.value = true
  const mypageService = new MypageService()
  try {
    await mypageService.getGolfLessonReservationList(data).then((res) => {
      console.log('###getGolfLessonReservationList', res.data)
      const tempReservations = res.data?.inquiry_data.map((originalItem) => {
        const item = { ...originalItem }
        return item
      })
      reservations.value = tempReservations
      paginations.value = res.data
      // paginations.value.current_page, ..pagination_limit, ..total_pages, ..total_records
    })
  } catch (err) {
    console.log('err', err)
  } finally {
    isLoading.value = false
  }
}

const requestReservationDetail = async (item) => {
  const mypageService = new MypageService()
  try {
    isDetailViewMode.value = true
    reservationId.value = item.reservation_id || item
    mypageService
      .getGolfSeatReservationDetail({
        reservation_id: item.reservation_id || reservationId.value
      })
      .then((res) => {
        console.log('###detail res###', res)
        reservationDetail.value = res.data
        console.log(
          'Requesting item detail for ID:',
          isDetailViewMode.value,
          reservationDetail.value
        )
      })
  } catch (err) {
    console.log(err)
  }
}

const requestCancelConfirm = (id) => {
  selectedReservationId.value = id
  isConfirm.value = true
}
const requestCancelReservation = async () => {
  isConfirm.value = false
  if (selectedReservationId.value) {
    const mypageService = new MypageService()
    try {
      await mypageService
        .setGolfSeatReservationCancel({ reservation_id: selectedReservationId.value })
        .then(async (res) => {
          console.log('cancelReservationRefresh res', res)
          errorTitle.value = res?.data?.message || 'Something went wrong'
          isOpen.value = true
          // this.requestReservationDetail(this.reservationId)
          console.log('paginations', paginations.value)
          await requestReservationList({
            page: paginations.value.current_page,
            limit: paginations.value.pagination_limit
          })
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
