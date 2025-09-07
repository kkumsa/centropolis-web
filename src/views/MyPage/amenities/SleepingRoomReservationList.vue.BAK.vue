<template>
  <div class="reservation-list-container">
    <!-- PC 리스트 -->
    <div class="desktop-only" v-if="!isRefreshDetail">
      <table class="table">
        <thead>
          <tr>
            <th>
              {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.tableHeader.no') }}
            </th>
            <th>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.tableHeader.seat') }}</th>
            <th>
              {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.tableHeader.dateOfUse') }}
            </th>
            <th>
              {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.tableHeader.usageTime') }}
            </th>
            <th>
              {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.tableHeader.status') }}
            </th>
            <th>{{ $t('SLEEPING_ROOM.reservationManagement') }}</th>
            <th>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.tableHeader.requestDate') }}</th>
          </tr>
        </thead>
        <tbody v-if="reservations?.length">
          <tr
            class="cursor-point"
            v-for="(item, index) in reservations"
            :key="index"
            @click="requestDetailRefresh(item)"
          >
            <td>
              <span class="t-gray">{{ item.reservation_id }}</span>
            </td>
            <td>
              {{ item.seat }}
            </td>
            <td>{{ formatMobileDate(item.reservation_date) }}</td>
            <td>
              {{ getMobilePeriod(item.usage_time, Number(item.usage_hours)) }}
            </td>
            <td>
              <span
                :class="
                  item.status === 'noshow' || item.status === 'rejected'
                    ? 'tag-number t-orange '
                    : item.status === 'used' ||
                        item.status === 'cancelled' ||
                        item.status === 'changed'
                      ? 'tag-number t-gray'
                      : 'tag-number t-black'
                "
                >{{ item.display_status }}</span
              >
            </td>
            <td style="display: flex; align-items: center; justify-content: center; gap: 10px">
              <button
                type="button"
                @click.prevent.stop="requestCancelConfirm(item.reservation_id)"
                :disabled="item.status === 'before_use' ? false : true"
                :style="{
                  cursor: item.status === 'before_use' ? 'pointer' : 'default'
                }"
                :class="
                  item.status === 'before_use'
                    ? 'btn outline outline-red small'
                    : 'btn outline disable small'
                "
              >
                {{ $t('SLEEPING_ROOM.btnCancel') }}
              </button>
              <button
                type="button"
                @click.prevent.stop="
                  $router.push({
                    name: 'SleepingRoomReservationEdit',
                    params: { id: item.reservation_id }
                  })
                "
                :disabled="item.status === 'before_use' ? false : true"
                :style="{
                  cursor: item.status === 'before_use' ? 'pointer' : 'default'
                }"
                :class="item.status === 'before_use' ? 'btn small' : 'btn outline disable small'"
              >
                {{ $t('SLEEPING_ROOM.btnEdit') }}
              </button>
            </td>
            <!-- 실제 신청시간으로 대해되어 함 -->
            <td>{{ formatMobileDate(item.reservation_date) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- 모바일 리스트 -->
    <div class="mobile-only" v-if="!isRefreshDetail">
      <div v-if="reservations.length === 0" class="no-reservations-mobile">
        예약 목록이 없습니다.
      </div>
      <div v-for="item in reservations" :key="item.id" class="reservation-card">
        <div class="card-header">
          <span class="status-badge" :class="getMobileBadgeClass(item.status)">{{
            item.display_status
          }}</span>
          <span class="time-range" :class="getMobileTimeClass(item.status)">
            ({{ item.reservation_id }}) {{ formatMobileDate(item.reservation_date) }}</span
          >
        </div>
        <div class="card-body" @click.prevent="requestDetailRefresh(item)">
          <p class="time-range" :class="getMobileTimeClass(item.status)">
            {{ getMobilePeriod(item.usage_time, Number(item.usage_hours)) }}
          </p>
          <p class="duration">{{ getMobileDuration(Number(item.usage_hours), '3') }}</p>
        </div>
        <div class="card-actions">
          <button
            @click.prevent.stop="requestCancelConfirm(item.reservation_id)"
            class="btn-icon"
            :class="getMobileCancelButtonClass(item.status)"
            aria-label="삭제"
            :disabled="!isActiveCancel(item.status)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor">
              <path
                d="M4.316 3.387C4.066 3.138 3.66 3.138 3.411 3.387C3.161 3.637 3.161 4.043 3.411 4.293L7.106 7.988L3.411 11.684C3.161 11.934 3.161 12.339 3.411 12.589C3.66 12.839 4.066 12.839 4.316 12.589L8.012 8.893L11.707 12.589C11.957 12.839 12.362 12.839 12.612 12.589C12.862 12.339 12.862 11.934 12.612 11.684L8.917 7.988L12.612 4.293C12.862 4.043 12.862 3.637 12.612 3.387C12.362 3.138 11.957 3.138 11.707 3.387L8.012 7.083L4.316 3.387Z"
              />
            </svg>
          </button>
          <button
            @click.prevent.stop="
              $router.push({
                name: 'SleepingRoomReservationEdit',
                params: { id: item.reservation_id }
              })
            "
            class="btn-icon"
            aria-label="수정"
            :class="getMobileModifyButtonClass(item.status)"
            :disabled="!isActiveModify(item.status)"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 14 14"
              fill="none"
              stroke="black"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M6.947 9.763H5.25V6.947L10.5 1.737L12.263 3.474L6.947 9.763Z"
                stroke-width="1"
              />
              <path d="M9.184 3.066L10.919 4.799" stroke-width="1" />
              <path
                d="M11.816 6.533V11.368C11.816 11.484 11.769 11.594 11.684 11.684C11.594 11.769 11.484 11.816 11.368 11.816H2.632C2.516 11.816 2.406 11.769 2.316 11.684C2.231 11.594 2.184 11.484 2.184 11.368V2.632C2.184 2.516 2.231 2.406 2.316 2.316C2.406 2.231 2.516 2.184 2.632 2.184H7.416"
                stroke-width="1"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
    <!-- 페이징 -->
    <PaginationComponent
      v-if="!isRefreshDetail && pagenations.total_pages > 1"
      :current-page="pagenations.current_page"
      :total-pages="pagenations.total_pages"
      :page-range="pagenations.pagination_limit"
      @page-changed="handlePageChange"
    />
    <!-- 상세내역 -->
    <div class="signup-items" v-if="isRefreshDetail && refreshDetailData">
      <div class="personal-cmnhead flex-heading mbl-vw">
        <h3>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.title') }}</h3>
      </div>
      <div class="col-row col-form-row">
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.name') }}</label>
            <p>{{ refreshDetailData.name }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.tenantCompany') }}</label>
            <p>{{ refreshDetailData.company_name }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.email') }}</label>
            <p>
              <a href="mailto:test1@centropolis.com" target="_blank">{{
                refreshDetailData.email
              }}</a>
            </p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.contact') }}</label>
            <p>
              <a href="callto:01000000000" target="_blank">{{
                refreshDetailData.contact?.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
              }}</a>
            </p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.dateOfUse') }}</label>
            <p>{{ formatMobileDate(refreshDetailData.reservation_date) }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.usageTime') }}</label>
            <p>
              {{
                getMobilePeriod(
                  refreshDetailData.usage_time,
                  Number(refreshDetailData.total_usage_time)
                )
              }}
            </p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.seat') }}</label>
            <p>{{ refreshDetailData.seat }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.requestDate') }}</label>
            <p>{{ formatMobileDate(refreshDetailData.reservation_date) }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.status') }}</label>
            <p>{{ refreshDetailData.display_status }}</p>
          </div>
        </div>
      </div>
      <div class="text-center mt-60" style="display: flex; justify-content: space-between">
        <button type="button" class="btn outline btn-mbl" @click="isRefreshDetail = false">
          {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.toListBtn') }}
        </button>
        <div>
          <button
            type="button"
            @click.prevent.stop="requestCancelConfirm(refreshDetailData.reservation_id)"
            :disabled="refreshDetailData.status === 'before_use' ? false : true"
            :style="{
              cursor: refreshDetailData.status === 'before_use' ? 'pointer' : 'default'
            }"
            :class="
              refreshDetailData.status === 'before_use'
                ? 'btn outline outline-red small'
                : 'btn outline disable small'
            "
          >
            {{ $t('SLEEPING_ROOM.btnCancel') }}
          </button>
          <button
            type="button"
            @click.prevent.stop="
              $router.push({
                name: 'SleepingRoomReservationEdit',
                params: { id: refreshDetailData.reservation_id }
              })
            "
            :disabled="refreshDetailData.status === 'before_use' ? false : true"
            :style="{
              marginLeft: '10px',
              cursor: refreshDetailData.status === 'before_use' ? 'pointer' : 'default'
            }"
            :class="
              refreshDetailData.status === 'before_use' ? 'btn small' : 'btn outline disable small'
            "
          >
            {{ $t('SLEEPING_ROOM.btnEdit') }}
          </button>
        </div>
        <!-- <button
          v-if="refreshDetailData.can_cancel === 'y'"
          type="button"
          @click="requestCancelRefreshReservation(refreshDetailData.reservation_id)"
          :disabled="refreshDetailData.can_cancel_button_enabled === 'y' ? false : true"
          :style="{
            cursor: refreshDetailData.can_cancel_button_enabled === 'y' ? 'pointer' : 'default'
          }"
          :class="
            refreshDetailData.can_cancel_button_enabled === 'y'
              ? 'btn outline outline-red small'
              : 'btn outline disable small'
          "
        >
          {{
            $t(
              `MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.${
                refreshDetailData.can_cancel_button_enabled === 'y' ? 'cancel' : 'cancelled'
              }`
            )
          }}
        </button> -->
      </div>
    </div>

    <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.Check`)" @close="isOpen = false">
      <div v-if="errorTitle">
        <h5>{{ errorTitle }}</h5>
        <p v-if="errorMsg">{{ errorMsg }}</p>
      </div>
      <div v-if="!errorTitle">
        <h5 v-if="errorMsg">{{ errorMsg }}</h5>
        <h5 v-if="Object.keys(validationIds).length">
          {{ $t(`VALIDATION.ERROR.${Object.keys(validationIds)[0]}`) }}
        </h5>
      </div>
    </SimpleModal>

    <ConfirmationModal
      :isConfirm="isConfirm"
      :confirmBtn="$t('CONFIRMATIONMODAL.confirmBtn')"
      :cancelBtn="$t('CONFIRMATIONMODAL.cancelBtn')"
      @confirm="requestCancelRefreshReservation()"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.cancelReservationTitle') }}</h5>
      <p>{{ $t('CONFIRMATIONMODAL.cancelReservationDescription') }}</p>
    </ConfirmationModal>
  </div>
</template>

<script setup>
import { defineProps, onMounted, watch, ref } from 'vue'
import SimpleModal from '@/components/SimpleModal.vue'
import ConfirmationModal from '@/components/ConfimationModal.vue'
import PaginationComponent from '@/components/common/PaginationComponent.vue'
import AmenitiesService from '@/services/API/AmenitiesService'

const props = defineProps({
  currentLang: {
    type: String,
    default: () => 'ko'
  }
})

// 모달 및 메시지
const errorMsg = ref('')
const errorTitle = ref('')
const isOpen = ref(false)

const isConfirm = ref(false)

const isRefreshDetail = ref(false)
const refreshId = ref(0)
const refreshDetailData = ref({})

// 로컬에서 사용할 수정 가능한 목록 (초기값은 빈 배열)
const reservations = ref([])
const selectedReservationId = ref(null)

onMounted(() => {
  requestRefreshReservationList({ page: 1, limit: 10 })
})
// 템플릿에서는 reservations를 사용합니다.

// const reservations = computed(() => props.refreshReservationList)

// --- STATUS KEYS (예시) ---
// before_use: 이용 전
// using: 이용 중
// rejected: 예약 부도
// used: 이용 완료
// cancelled: 예약 취소
// rejected: 예약 거절

// --- For Pagination Component --- ///
const pagenations = ref([])
const handlePageChange = (newPage) => {
  requestRefreshReservationList({
    limit: pagenations.value.pagination_limit,
    page: newPage
  })
}
// --- For Pagination Component --- ///

const requestRefreshReservationList = async (data) => {
  const amenitiesService = new AmenitiesService()
  try {
    amenitiesService.getRefreshList(data).then((res) => {
      // reservations.value = res?.inquiry_data
      const tempReservations = res?.inquiry_data.map((originalItem) => {
        const item = { ...originalItem }
        if (item.status === 'cancelled' && item.updated_by_cron == 1) {
          item.status = 'noshow'
          item.display_status = props.currentLang == 'ko' ? '예약 부도' : 'No Show'
        }
        return item
      })
      reservations.value = tempReservations
      pagenations.value = res
    })
  } catch (err) {
    console.log('err', err)
  }
}

const requestDetailRefresh = async (item) => {
  const amenitiesService = new AmenitiesService()
  try {
    isRefreshDetail.value = true
    refreshId.value = item.reservation_id || item
    amenitiesService
      .getRefreshDetail({
        sleeping_reservation_id: item.reservation_id || refreshId.value
      })
      .then((res) => {
        refreshDetailData.value = res
        if (
          refreshDetailData.value.status === 'cancelled' &&
          refreshDetailData.value.updated_by_cron == 1
        ) {
          refreshDetailData.value.status = 'noshow'
          refreshDetailData.value.display_status = '예약 부도'
        }
        console.log(
          'Requesting item detail for ID:',
          isRefreshDetail.value,
          refreshDetailData.value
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
const requestCancelRefreshReservation = async () => {
  isConfirm.value = false
  if (selectedReservationId.value) {
    const amenitiesService = new AmenitiesService()
    try {
      console.log('selectedReservationId====>>>>', selectedReservationId.value)
      await amenitiesService
        .cancelReservationRefresh({ reservation_id: selectedReservationId.value })
        .then((res) => {
          console.log('cancelReservationRefresh res', res)
          isOpen.value = true
          errorTitle.value = res?.message || 'Something went wrong'
          // this.requestDetailRefresh(this.refreshId)
          requestRefreshReservationList({ page: 1, limit: 10 })
          isRefreshDetail.value = false
          // this.refreshDetailData.can_cancel_button_enabled = 'n'
          // this.refreshDetailData.status = "rejected"
        })
        .catch((err) => {
          console.log('cancelReservationRefresh err', err)
          isOpen.value = true
          const error = err?.response?.data
          errorTitle.value = error?.message || 'Something went wrong'
        })
    } catch (err) {
      console.log(err)
    }
  }
}

const formatMobileDate = (mobileDate) => {
  if (mobileDate) return mobileDate.replaceAll('-', '.')
  return ''
}

// 헬퍼 함수: 24시간제 시간을 "오전/오후 H:MM" 형식으로 변환
const formatTime12Hour = (hour24, minutes) => {
  const minuteStr = String(minutes).padStart(2, '0') // 분을 항상 두 자리로
  let period
  let hour12
  if (hour24 === 0) {
    // 자정 (00:MM) -> 오전 12:MM
    period = props.currentLang === 'ko' ? '오전' : 'AM'

    hour12 = 12
  } else if (hour24 >= 1 && hour24 <= 11) {
    // 오전 (01:MM ~ 11:MM)
    period = props.currentLang === 'ko' ? '오전' : 'AM'
    hour12 = hour24
  } else if (hour24 === 12) {
    // 정오 (12:MM) -> 오후 12:MM
    period = props.currentLang === 'ko' ? '오후' : 'PM'
    hour12 = 12
  } else {
    // 오후 (13:MM ~ 23:MM)
    period = props.currentLang === 'ko' ? '오후' : 'PM'
    hour12 = hour24 - 12
  }
  return `${period} ${hour12}:${minuteStr}`
}

const getMobilePeriod = (usageTime, durationValue) => {
  // 1. 시작 시간 문자열 유효성 확인 (HH:MM:SS 형식)
  if (!usageTime || typeof usageTime !== 'string' || !/^\d{2}:\d{2}:\d{2}$/.test(usageTime)) {
    console.warn(
      `getMobilePeriod: 유효하지 않은 시작 시간 형식입니다. 입력: "${usageTime}". "HH:MM:SS" 형식이 필요합니다.`
    )
    return ''
  }
  const startHourStr = usageTime.substring(0, 2)
  const startMinuteStr = usageTime.substring(3, 5)
  // 초(SS)는 현재 계산에 직접 사용되지 않지만, 필요시 추출 가능: const startSecondStr = usageTime.substring(6, 8);
  const startHour24 = parseInt(startHourStr, 10)
  const startMinutes = parseInt(startMinuteStr, 10)
  if (
    isNaN(startHour24) ||
    startHour24 < 0 ||
    startHour24 > 23 ||
    isNaN(startMinutes) ||
    startMinutes < 0 ||
    startMinutes > 59
  ) {
    console.warn(
      `getMobilePeriod: 시작 시간 문자열에서 유효하지 않은 시간 또는 분을 추출했습니다. 입력: "${usageTime}".`
    )
    return ''
  }
  // 2. 지속 시간(durationValue) 유효성 확인 및 분으로 변환
  if (typeof durationValue !== 'number' || isNaN(durationValue) || durationValue < 0) {
    console.warn(
      `getMobilePeriod: 유효하지 않은 duration 값입니다. 입력: "${durationValue}". 양수여야 합니다.`
    )
    return ''
  }
  let durationInMinutes
  if (durationValue < 30) {
    // 시간 단위로 간주
    durationInMinutes = durationValue * 60
  } else {
    // 분 단위로 간주
    durationInMinutes = durationValue
  }
  // 3. 종료 시간 계산
  const totalStartMinutesFromEpoch = startHour24 * 60 + startMinutes
  const totalEndMinutesFromEpoch = totalStartMinutesFromEpoch + durationInMinutes
  // 하루는 24 * 60 = 1440 분
  const endHour24 = Math.floor(totalEndMinutesFromEpoch / 60) % 24
  const endMinutes = totalEndMinutesFromEpoch % 60
  // 4. 시작 시간 포맷팅
  const formattedStartTime = formatTime12Hour(startHour24, startMinutes)
  // 5. 종료 시간 포맷팅
  const formattedEndTime = formatTime12Hour(endHour24, endMinutes)
  // 6. 최종 문자열 조합하여 반환
  return `${formattedStartTime} ~ ${formattedEndTime}`
}

const getMobileDuration = (durationValue, asdf) => {
  // 입력값이 숫자인지 확인합니다.
  //   if (typeof durationValue !== 'number' || isNaN(durationValue)) {
  //     console.error('입력값은 숫자여야 합니다.', durationValue, asdf)
  //     return '유효하지 않은 값' // 또는 다른 적절한 오류 메시지나 기본값
  //   }

  if (durationValue < 30) {
    const hourText = props.currentLang === 'ko' ? '시간' : 'hours'
    return `${durationValue}${hourText}`
  } else {
    const minsText = props.currentLang === 'ko' ? '분' : 'mins'
    return `${durationValue}${minsText}`
  }
}

const getMobileBadgeClass = (status) => {
  switch (status) {
    case 'using':
      return 'badge-brown'
    case 'noshow':
      return 'badge-red'
    case 'before_use':
      return 'badge-grey'
    default: // used, cancelled, rejected
      return 'badge-sivler'
  }
}

const getMobileTimeClass = (status) => {
  switch (status) {
    // case 'using':
    //   return 'text-brown-highlight'
    case 'rejected':
      return 'text-red-highlight'
    case 'cancelled':
      return 'text-gray-highlight'
    case 'changed':
      return 'text-gray-highlight'
    case 'used':
      return 'text-gray-highlight'
    case 'noshow':
      return 'text-red-highlight'
    default:
      return ''
  }
}

const getMobileCancelButtonClass = (status) => {
  return isActiveCancel(status) ? '' : 'btn-mobile-disabled'
}

const getMobileModifyButtonClass = (status) => {
  return isActiveModify(status) ? '' : 'btn-mobile-disabled'
}

const isActiveCancel = (status) => {
  return status === 'before_use'
}

const isActiveModify = (status) => {
  return status === 'before_use'
}
</script>

<style scoped>
.reservation-list-container {
  padding: 0px 0px;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  margin: 0 auto; /* Center the content */
  color: #333;
}

.total-count {
  font-size: 1rem; /* Adjusted from 1.1em to 1rem for consistency */
  font-weight: bold;
  margin-bottom: 16px;
  color: #333;
}

/* Responsive Visibility */
.desktop-only {
  display: none;
}
.mobile-only {
  display: block;
}
.no-reservations-mobile {
  padding: 20px;
  text-align: center;
  color: #777;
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

/* Desktop Table Styling */
.reservation-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem; /* 14px */
}

.reservation-table th,
.reservation-table td {
  border-bottom: 1px solid #eaeaea;
  padding: 10px 8px; /* Slightly reduced padding */
  text-align: center;
  color: #555;
  vertical-align: middle;
}
.reservation-table td[colspan='7'] {
  /* For "no reservations" message */
  padding: 20px;
  text-align: center;
  color: #777;
}

.reservation-table th {
  background-color: #f8f8f8;
  font-weight: 500; /* Normal to 500 for a bit more emphasis */
  color: #333;
}

/* Status Text Colors */
.status-text-red {
  color: #d9534f; /* A common red for errors/warnings */
  font-weight: 500;
}
.status-text-normal {
  color: #555; /* Default text color for status */
}

/* Desktop Buttons */
.btn-cancel-active,
.btn-modify-active,
.btn-disabled {
  padding: 5px 10px; /* Slightly smaller buttons */
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8125rem; /* 13px */
  margin: 0 3px;
  border: 1px solid transparent;
  min-width: 50px; /* Ensure buttons have a minimum width */
}

.btn-cancel-active {
  border-color: #5bc0de; /* Light blue border */
  color: #5bc0de;
  background-color: white;
}
.btn-cancel-active:hover {
  background-color: #f0f9fc;
}

.btn-modify-active {
  background-color: #a06d52; /* Brownish color from image */
  color: white;
  border-color: #a06d52;
}
.btn-modify-active:hover {
  background-color: #8a5e47; /* Darker brown */
}

.btn-disabled {
  border-color: #d1d5db;
  color: #9ca3af;
  background-color: #f3f4f6;
  cursor: not-allowed;
}

.btn-mobile-disabled {
  opacity: 0.5; /* Slightly transparent */
}

/* Mobile Card Styling */
.reservation-card {
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 2px;
  padding: 20px;
  margin-bottom: 16px;
  cursor: pointer;
  transition: box-shadow 0.2s ease-in-out;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 5px;
  margin-bottom: 5px;
}

.status-badge {
  padding: 3px 9px;
  border-radius: 4px; /* Pill shape */
  font-size: 0.75rem; /* 12px */
  font-weight: 500;
  color: white;
  line-height: 1.4;
}

.badge-sivler {
  color: gray;
  background-color: white;
  border: 1px solid silver;
} /* Bootstrap-like grey */
.badge-grey {
  color: black;
  background-color: white;
  border: 1px solid black;
} /* Bootstrap-like grey */
.badge-brown {
  color: brown;
  background-color: white;
  border: 1px solid brown;
} /* Bootstrap-like brown */
.badge-red {
  color: red;
  background-color: pink;
  border: 1px solid pink;
} /* Bootstrap-like red */

.date-info {
  padding-top: 5px;
  font-size: 0.8125rem; /* 13px */
  color: #6c757d; /* Bootstrap-like secondary text color */
}

.card-body .time-range {
  padding-top: 10px;
  font-size: 1.1rem; /* 18px */
  font-weight: bold;
  color: #212529; /* Bootstrap-like primary text color */
  margin-bottom: 4px;
}
.card-body .time-range.text-brown-highlight {
  color: brown;
}
.card-header .time-range.text-brown-highlight {
  color: brown;
}
.card-body .time-range.text-red-highlight {
  color: #dc3545;
}
.card-header .time-range.text-red-highlight {
  color: #dc3545;
}
.card-body .time-range.text-gray-highlight {
  color: gray;
}
.card-header .time-range.text-gray-highlight {
  color: gray;
}

.card-body .duration {
  font-size: 0.875rem; /* 14px */
  color: #495057; /* Bootstrap-like text color */
}

.card-actions {
  margin-top: -50px;
  padding-bottom: 20px;
  text-align: right;
}

.btn-icon {
  background: none;
  border: 1px solid #ced4da; /* Bootstrap-like input border */
  color: #495057;
  border-radius: 10%;
  width: 30px; /* Slightly smaller */
  height: 30px;
  font-size: 1rem;
  line-height: 28px; /* Adjust for vertical centering */
  cursor: pointer;
  margin-left: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.btn-icon:hover {
  background-color: #e9ecef; /* Bootstrap-like light grey hover */
}
</style>
