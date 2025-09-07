<template>
  <div class="reservation-list-container" v-show="!isLoading">
    <AlertMessage
      v-if="isBanned"
      type="danger"
      :show-icon="true"
      :default-radius="2"
      style="margin-bottom: 30px"
      ><b>{{ $t('GOLF_SEAT.thereIsAccessLimitByNoShow') }}</b> <br />
      {{ formatMobileDate(banInfo.sleepingRoomBannedCauseDate)
      }}{{ $t('GOLF_SEAT.thereIsAccessLimitByNoShowDescriptionCauseDate') }}
      {{ formatMobileDate(banInfo.sleepingRoomBannedUntil)
      }}{{ $t('GOLF_SEAT.thereIsAccessLimitByNoShowDescriptionUntil') }}
    </AlertMessage>
    <div class="list-summary" v-if="!isDetailViewMode">
      {{ $t('RESERVATION_COMMON.total') }} <span>{{ paginations.total_records || 0 }}</span
      >{{ $t('RESERVATION_COMMON.items') }}
    </div>
    <div class="desktop-only" v-if="!isDetailViewMode">
      <table class="table">
        <thead>
          <tr>
            <th>
              {{ $t('GOLF_SEAT.MYPAGE.reservationNo') }}
            </th>
            <th>
              {{ $t('GOLF_SEAT.MYPAGE.seatNo') }}
            </th>
            <th>
              {{ $t('GOLF_SEAT.MYPAGE.reservationDate') }}
            </th>
            <th>
              {{ $t('GOLF_SEAT.MYPAGE.reservationTime') }}
            </th>
            <th>
              {{ $t('GOLF_SEAT.MYPAGE.reservationStatus') }}
            </th>
            <th>
              {{ $t('GOLF_SEAT.MYPAGE.reservationManagement') }}
            </th>
          </tr>
        </thead>
        <tbody v-if="reservations?.length">
          <tr class="cursor-point" v-for="(item, index) in reservations" :key="index">
            <td>
              <span class="t-gray">{{ item.reservation_id }}</span>
            </td>
            <td>
              <span class="t-gray">{{ $t('GOLF_SEAT.subTab') }} {{ item.display_id }}번</span>
            </td>
            <td>
              {{ formatMobileDate(item.reservation_date) }}
            </td>
            <td>
              {{ formatTime(item.start_time) }} ~
              {{ formatTime(item.end_time) }}
            </td>
            <td>{{ item.display_status }}</td>
            <td>
              <button
                type="button"
                @click.prevent.stop="requestCancelConfirm(item.reservation_id)"
                :disabled="item.cancellable === 'y' ? false : true"
                :style="{
                  marginLeft: '0px',
                  cursor: item.cancellable === 'y' ? 'pointer' : 'default'
                }"
                :class="
                  item.cancellable === 'y'
                    ? 'btn outline outline-red small'
                    : 'btn outline disable small'
                "
              >
                {{ $t('RESERVATION_COMMON.btnCancel') }}
              </button>
              <button
                type="button"
                @click.prevent.stop="
                  $router.push({
                    name: 'WellnessCenterGolfReservationEdit',
                    params: { id: item.reservation_id }
                  })
                "
                :disabled="item.status === 'before_use' ? false : true"
                :style="{
                  marginLeft: '10px',
                  cursor: item.status === 'before_use' ? 'pointer' : 'default'
                }"
                :class="item.status === 'before_use' ? 'btn small' : 'btn outline disable small'"
              >
                {{ $t('RESERVATION_COMMON.btnEdit') }}
              </button>
            </td>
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
          'is-disabled': item.status !== 'before_use' && item.status !== 'using',
          'is-noshow': item.status === 'noshow'
        }"
      >
        <div class="card-status">
          {{ item.display_status }}
        </div>
        <div class="card-content">
          <div class="info-row">
            <span class="label">{{ $t('GOLF_SEAT.MYPAGE.seatNo') }}</span>
            <span class="value">{{ $t('GOLF_SEAT.subTab') }} {{ item.display_id }}번</span>
          </div>
          <div class="info-row">
            <span class="label">{{ $t('GOLF_SEAT.MYPAGE.reservationDate') }}</span>
            <span class="value">{{ formatMobileDate(item.reservation_date) }}</span>
          </div>
          <div class="info-row">
            <span class="label">{{ $t('GOLF_SEAT.MYPAGE.reservationTime') }}</span>
            <span class="value"
              >{{ formatTime(item.start_time) }} ~ {{ formatTime(item.end_time) }}</span
            >
          </div>
          <div class="card-command">
            <button
              type="button"
              :style="{
                color: item.cancellable === 'y' ? '' : 'silver'
              }"
              :disabled="item.cancellable === 'y' ? false : true"
              @click.prevent.stop="requestCancelConfirm(item.reservation_id)"
            >
              {{ $t('GOLF_SEAT.btnCancel') }}
            </button>
            <button
              type="button"
              :style="{
                color: item.status === 'before_use' ? '#cc6047' : 'silver'
              }"
              :disabled="item.status === 'before_use' ? false : true"
              @click.prevent.stop="
                $router.push({
                  name: 'WellnessCenterGolfReservationEdit',
                  params: { id: item.reservation_id }
                })
              "
            >
              {{ $t('GOLF_SEAT.btnEdit') }}
            </button>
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
const isBanned = ref(true)
const banInfo = ref({
  //   sleepingRoomBannedStatus: 'n',
  //   sleepingRoomBannedUntil: '0000-00-00 00:00:00',
  //   sleepingRoomBannedCauseDate: '0000-00-00'
  golfSeatBannedStatus: 'n',
  golfSeatBannedUntil: '0000-00-00 00:00:00',
  golfSeatBannedCauseDate: '0000-00-00'
})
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
    await mypageService.getGolfSeatReservationList(data).then((res) => {
      const tempReservations = res?.data?.inquiry_data.map((originalItem) => {
        const item = { ...originalItem }
        if (item.status === 'cancelled' && item.updated_by_cron == 1) {
          item.status = 'noshow'
          item.display_status = props.currentLang == 'ko' ? '예약 부도' : 'No Show'
        }
        return item
      })
      reservations.value = tempReservations
      console.log('reservations', reservations.value)
      paginations.value = res.data
      // paginations.value.current_page, ..pagination_limit, ..total_pages, ..total_records
    })
    await mypageService.getMyBanInfo().then((response) => {
      console.log('#BANINFO:', response.data)
      const statusInfo = ['golfSeatBannedStatus', 'golfSeatBannedUntil', 'golfSeatBannedCauseDate']
      // 사용자 상태(No-Show 여부, 유료 이용권 개수) 설정
      for (const key in banInfo.value) {
        if (statusInfo.includes(key)) {
          banInfo.value[key] = response.data[key]
        }
      }
      isBanned.value = banInfo.value.golfSeatBannedStatus == 'y' ? true : false
      console.log('#골프타석banInfo.value:', banInfo.value)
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
        if (
          reservationDetail.value.status === 'cancelled' &&
          reservationDetail.value.updated_by_cron == 1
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
const requestCancelReservation = async () => {
  isConfirm.value = false
  if (selectedReservationId.value) {
    const mypageService = new MypageService()
    try {
      await mypageService
        .setGolfSeatReservationCancel({ reservation_id: selectedReservationId.value })
        .then(async (res) => {
          console.log('#paginations', paginations.value)
          await requestReservationList({
            page: paginations.value.current_page,
            limit: paginations.value.pagination_limit
          })
          isDetailViewMode.value = false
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
