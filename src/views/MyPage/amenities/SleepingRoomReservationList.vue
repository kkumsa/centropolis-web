<template>
  <div class="reservation-list-container" v-show="!isLoading">
    <AlertMessage
      v-if="isBanned"
      type="danger"
      :show-icon="true"
      :default-radius="2"
      style="margin-bottom: 30px"
      ><b>{{ $t('SLEEPING_ROOM.thereIsAccessLimitByNoShow') }}</b> <br />
      {{ formatMobileDate(banInfo.sleepingRoomBannedCauseDate)
      }}{{ $t('SLEEPING_ROOM.thereIsAccessLimitByNoShowDescriptionCauseDate') }}
      {{ formatMobileDate(banInfo.sleepingRoomBannedUntil)
      }}{{ $t('SLEEPING_ROOM.thereIsAccessLimitByNoShowDescriptionUntil') }}
    </AlertMessage>
    <div class="list-summary" v-if="!isDetailViewMode">
      {{ $t('RESERVATION_COMMON.total') }} <span>{{ paginations.total_records || 0 }}</span
      >{{ $t('RESERVATION_COMMON.items') }}
    </div>
    <!-- PC 리스트 -->
    <div class="desktop-only" v-if="!isDetailViewMode">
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
            @click="requestReservationDetail(item)"
          >
            <td>
              <span class="t-gray">{{ item.reservation_id }}</span>
            </td>
            <td>
              {{ item.display_id }}
            </td>
            <td>{{ formatMobileDate(item.reservation_date) }}</td>
            <td>
              {{ getMobilePeriod(item.seat, item.usage_time, Number(item.usage_hours)) }}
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
      <div v-if="reservations.length === 0" class="no-reservations">
        {{ $t('RESERVATION_COMMON.NoReservations') }}
      </div>
    </div>
    <!-- 모바일 리스트 -->
    <div class="mobile-only" v-if="!isDetailViewMode">
      <div v-if="reservations.length === 0" class="no-reservations-mobile">
        {{ $t('RESERVATION_COMMON.NoReservations') }}
      </div>

      <div
        v-for="item in reservations"
        :key="item.reservation_id"
        class="reservation-card"
        @click.prevent.stop="requestReservationDetail(item)"
        :class="{
          'is-disabled': item.status !== 'before_use' && item.status !== 'using',
          'is-noshow': item.status === 'noshow'
        }"
      >
        <div class="card-status">
          {{ item.display_status }}
        </div>
        <div class="card-content">
          <div class="info-row">
            <span class="label">좌석 번호</span>
            <span class="value">{{ item.display_id }}번</span>
          </div>
          <div class="info-row">
            <span class="label">예약 날짜</span>
            <span class="value">{{ formatMobileDate(item.reservation_date) }}</span>
          </div>
          <div class="info-row">
            <span class="label">예약 시간</span>
            <!-- <span class="value">{{ formatTime(item.start_time) }} ~ {{ formatTime(item.end_time) }}</span> -->
            <span class="value">{{
              getMobilePeriod(item.seat, item.usage_time, Number(item.usage_hours))
            }}</span>
          </div>
          <div class="info-row">
            <span class="label">신청 날짜</span>
            <span class="value">{{ formatMobileDate(item.reservation_date) }}</span>
          </div>
          <div class="card-command">
            <button
              type="button"
              :style="{
                color: item.status === 'before_use' ? '' : 'silver'
              }"
              :disabled="item.status === 'before_use' ? false : true"
              @click.prevent.stop="requestCancelConfirm(item.reservation_id)"
            >
              예약취소
            </button>
            <button
              type="button"
              :style="{
                color: item.status === 'before_use' ? '#cc6047' : 'silver'
              }"
              :disabled="item.status === 'before_use' ? false : true"
              @click.prevent.stop="
                $router.push({
                  name: 'SleepingRoomReservationEdit',
                  params: { id: item.reservation_id }
                })
              "
            >
              예약수정
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- 페이징 -->
    <PaginationComponent
      v-if="!isDetailViewMode && paginations.total_pages > 1"
      :current-page="paginations.current_page"
      :total-pages="paginations.total_pages"
      :page-range="5"
      @page-changed="handlePageChange"
    />
    <!-- 상세내역 -->
    <div class="signup-items" v-if="isDetailViewMode && reservationDetail">
      <div class="personal-cmnhead flex-heading mbl-vw">
        <h3>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.title') }}</h3>
      </div>
      <div class="col-row col-form-row">
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.name') }}</label>
            <p>{{ reservationDetail.name }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.tenantCompany') }}</label>
            <p>{{ reservationDetail.company_name }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.email') }}</label>
            <p>
              <a href="mailto:test1@centropolis.com" target="_blank">{{
                reservationDetail.email
              }}</a>
            </p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.contact') }}</label>
            <p>
              <a href="callto:01000000000" target="_blank">{{
                reservationDetail.contact?.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
              }}</a>
            </p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.dateOfUse') }}</label>
            <p>{{ formatMobileDate(reservationDetail.reservation_date) }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.usageTime') }}</label>
            <p>
              {{
                getMobilePeriod(
                  reservationDetail.seat,
                  reservationDetail.usage_time,
                  Number(reservationDetail.total_usage_time)
                )
              }}
            </p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.seat') }}</label>
            <p>{{ reservationDetail.display_id }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.requestDate') }}</label>
            <p>{{ formatMobileDate(reservationDetail.reservation_date) }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.status') }}</label>
            <p>{{ reservationDetail.display_status }}</p>
          </div>
        </div>
      </div>
      <div class="text-center mt-60 button-group">
        <button type="button" class="btn outline btn-mbl" @click="isDetailViewMode = false">
          {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.toListBtn') }}
        </button>

        <button
          type="button"
          @click.prevent.stop="requestCancelConfirm(reservationDetail.reservation_id)"
          :disabled="reservationDetail.status === 'before_use' ? false : true"
          :style="{
            cursor: reservationDetail.status === 'before_use' ? 'pointer' : 'default'
          }"
          :class="
            reservationDetail.status === 'before_use'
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
              params: { id: reservationDetail.reservation_id }
            })
          "
          :disabled="reservationDetail.status === 'before_use' ? false : true"
          :style="{
            float: '',
            cursor: reservationDetail.status === 'before_use' ? 'pointer' : 'default'
          }"
          :class="
            reservationDetail.status === 'before_use' ? 'btn small' : 'btn outline disable small'
          "
        >
          {{ $t('SLEEPING_ROOM.btnEdit') }}
        </button>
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
import MypageService from '@/services/API/MypageService'
import AlertMessage from '@/components/amenities/AlertMessage.vue'

const props = defineProps({
  currentLang: {
    type: String,
    default: () => 'ko'
  }
})

// 로딩 유무
const isLoading = ref(false)
// 제한 유무
const isBanned = ref(false)
const banInfo = ref({
  sleepingRoomBannedStatus: 'n',
  sleepingRoomBannedUntil: '0000-00-00 00:00:00',
  sleepingRoomBannedCauseDate: '0000-00-00'
})
// 모달 및 메시지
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
const reservations = ref([])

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

const requestReservationList = async (data) => {
  isLoading.value = true
  const amenitiesService = new AmenitiesService()
  try {
    await amenitiesService.getRefreshList(data).then((res) => {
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
      console.log('reservations', reservations.value)
      paginations.value = res
      // paginations.value.current_page, ..pagination_limit, ..total_pages, ..total_records
    })
    const mypageService = new MypageService()
    await mypageService.getMyBanInfo().then((response) => {
      console.log('#BANINFO:', response.data)
      const statusInfo = [
        'sleepingRoomBannedStatus',
        'sleepingRoomBannedUntil',
        'sleepingRoomBannedCauseDate'
      ]
      // 사용자 상태(No-Show 여부, 유료 이용권 개수) 설정
      for (const key in banInfo.value) {
        if (statusInfo.includes(key)) {
          banInfo.value[key] = response.data[key]
        }
      }
      isBanned.value = banInfo.value.sleepingRoomBannedStatus == 'y' ? true : false
      console.log('#무료수면실banInfo.value:', banInfo.value)
    })
  } catch (err) {
    console.log('err', err)
  } finally {
    isLoading.value = false
  }
}

const requestReservationDetail = async (item) => {
  const amenitiesService = new AmenitiesService()
  try {
    isDetailViewMode.value = true
    reservationId.value = item.reservation_id || item
    amenitiesService
      .getRefreshDetail({
        sleeping_reservation_id: item.reservation_id || reservationId.value
      })
      .then((res) => {
        console.log('###detail res###', res)
        reservationDetail.value = res
        if (
          (reservationDetail.value.status === 'cancelled' &&
            reservationDetail.value.updated_by_cron == 1) ||
          reservationDetail.value.status === 'noshow'
        ) {
          reservationDetail.value.status = 'noshow'
          reservationDetail.value.display_status = '예약 부도'
        }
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
const requestCancelRefreshReservation = async () => {
  isConfirm.value = false
  if (selectedReservationId.value) {
    const amenitiesService = new AmenitiesService()
    try {
      await amenitiesService
        .cancelReservationRefresh({ reservation_id: selectedReservationId.value })
        .then(async (res) => {
          console.log('cancelReservationRefresh res', res)
          isOpen.value = true
          errorTitle.value = res?.message || 'Something went wrong'
          // this.requestReservationDetail(this.reservationId)
          console.log('paginations', paginations.value)
          await requestReservationList({
            page: paginations.value.current_page,
            limit: paginations.value.pagination_limit
          })
          isDetailViewMode.value = false
          // this.reservationDetail.can_cancel_button_enabled = 'n'
          // this.reservationDetail.status = "rejected"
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

const getMobilePeriod = (seatId, usageTime, durationValue) => {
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
  if ((seatId >= 17 && seatId <= 20) || (seatId >= 35 && seatId <= 38)) {
    durationInMinutes = 50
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
</script>

<style scoped>
.button-group {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px; /* 버튼 간 간격 */

  /* 모바일 화면에서 세로 정렬 */
  flex-direction: column;
}

@media (min-width: 768px) {
  .button-group {
    flex-direction: row;
    align-items: center;
  }
}
</style>
