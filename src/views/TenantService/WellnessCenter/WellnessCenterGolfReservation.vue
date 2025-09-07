<template>
  <InnerBanner :BannerImage="bannerImage" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="executive-lounge-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>Wellness Center Reservation</h2>
        <h4>{{ $t('GOLF_SEAT.title') }}</h4>
      </div>
      <div>
        <!-- <AlertMessage v-if="timeOutReservation" type="danger" :show-icon="true" :default-radius="2"
          ><b>{{ $t('SLEEPING_ROOM.resevationNotAvailable') }}</b> <br />
          {{ $t('SLEEPING_ROOM.resevationNotAvailableDescription') }}
        </AlertMessage> -->
        <AlertMessage v-if="golfSeatBanned" type="danger" :show-icon="true" :default-radius="2"
          ><b>{{ $t('SLEEPING_ROOM.thereIsAccessLimitByNoShow') }}</b> <br />
          {{ $t('SLEEPING_ROOM.thereIsAccessLimitByNoShowDescription') }}
        </AlertMessage>
      </div>

      <div style="margin-top: 20px">
        <ReservationGuideAccordion
          :title="$t('GOLF_SEAT.information')"
          :freeContent="customFreeRules"
          :paidContent="customPaidRules"
          :initiallyOpen="false"
        />
      </div>

      <!-- <div>
        <AlertMessage
          v-if="userContext.status.golfPassRemainingCredits > 0"
          type="centropolis"
          :show-icon="false"
          :default-radius="2"
          >{{ $t('GOLF_SEAT.paidCoupon') }}
          <b>{{ userContext.status.golfPassRemainingCredits }}</b> /
          {{ userContext.status.golfPassLastChargedCredits }}
        </AlertMessage>
        <AlertMessage v-else type="warning" :show-icon="true" :default-radius="2"
          >{{ $t('GOLF_SEAT.thereIsNoPaidCoupon') }}
        </AlertMessage>
      </div> -->

      <div class="reservation-grid">
        <div class="reservation-box">
          <DateTimeSelection
            :key="timeSelectionCompKey"
            :datetime-slots="datetimeSlotData"
            :date-selected="selectedDate"
            :time-selected="selectedTime"
            :seat-selected="selectedSeat"
            :current-lang="currentLang"
            @handle-date-time-selection="handleDateTimeSelection"
          />
        </div>
        <div class="reservation-box">
          <SeatSelectionGolf
            :key="seatSelectionCompKey"
            :seats="seatSlotData"
            :seat-selected="selectedSeat"
            :preview-images="previewImages"
            :current-lang="currentLang"
            @handle-seat-selection="handleSeatSelection"
          />
        </div>
      </div>

      <div>
        <div class="signup-items" v-if="!isftConfirm">
          <div class="personal-cmnhead flex-heading">
            <h3>{{ $t('RESERVATION_COMMON.reservationInformation') }}</h3>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('GOLF_SEAT.MYPAGE.reservationDate') }}</label>
                <VueDatePicker
                  utc
                  format="yyyy-MM-dd"
                  :min-date="new Date()"
                  :locale="$t('lang.langId')"
                  :clearable="false"
                  readonly
                  :cancelText="$t('datePicker.cancel')"
                  :selectText="$t('datePicker.select')"
                  :enable-time-picker="false"
                  v-model="reservationDate"
                  :disabled-week-days="[6, 0]"
                  :placeholder="$t('GOLF_SEAT.MYPAGE.reservationDate')"
                ></VueDatePicker>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('GOLF_SEAT.MYPAGE.reservationTime') }}</label>
                <div style="display: flex; gap: 10px">
                  <select v-model="startTime" disabled>
                    <option value="" disabled>
                      {{ $t('SLEEPINGROOM.placeholder.UsageStartTime') }}
                    </option>
                    <option v-for="time in startTimeData" :key="time.id" :value="time.id">
                      {{ isAmOrPm(time.period) }} {{ time.time }}
                    </option>
                  </select>
                  <select v-model="endTime" disabled>
                    <option value="" disabled>
                      {{ $t('SLEEPINGROOM.placeholder.UsageEndTime') }}
                    </option>
                    <option v-for="time in startTimeData" :key="time.id" :value="time.id">
                      {{ isAmOrPm(time.period) }} {{ time.time }}
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('GOLF_SEAT.MYPAGE.seatNo') }}</label>
                <input
                  type="text"
                  :readonly="true"
                  maxlength="2"
                  v-model="seatDisplayId"
                  :placeholder="$t('SLEEPINGROOM.placeholder.seatnumber')"
                />
              </div>
            </div>
            <div class="col-6"></div>
          </div>
          <div class="form_input_check big-check mt-16 checkbox-align">
            <label>
              <input type="checkbox" ref="checkbox" v-model="isChecked" />
              <span
                class="checkbox-align-txt"
                v-html="
                  $t('RESERVATION_COMMON.consent.required') +
                  ' ' +
                  $t('RESERVATION_COMMON.consent.WELLNESS_GOLF_TERMS.agree')
                "
              ></span>
            </label>
            &nbsp;&nbsp;
            <span class="checkbox-align-txt" @click="openTermsBox"
              >{{ $t('SLEEPINGROOM.labels.consentTextMore') }} &nbsp;&nbsp;></span
            >
          </div>

          <div class="btn-group mt-60">
            <button type="button" class="btn outline outline-red" @click="isConfirm = true">
              {{ $t('SLEEPINGROOM.cancelBtn') }}
            </button>
            <button v-if="reservationId > 0" type="button" @click="validateForm" class="btn">
              {{ $t('SLEEPINGROOM.editBtn') }}
            </button>
            <button v-else type="button" @click="validateForm" class="btn">
              {{ $t('SLEEPINGROOM.reservationBtn') }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.Check`)" @close="close">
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
      @confirm="$router.push({ name: 'WellnessReservationHistory', query: { tab: 'golf' } })"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.cancelReservationTitle') }}</h5>
      <p>{{ $t('CONFIRMATIONMODAL.cancelReservationDescription') }}</p>
    </ConfirmationModal>

    <ReservationSuccessModal
      :isConfirm="isSuccessConfirm"
      :confirmBtn="$t('SLEEPING_ROOM.btnToMypage')"
      :cancelBtn="$t('SLEEPING_ROOM.btnClose')"
      @confirm="$router.push({ name: 'WellnessReservationHistory', query: { tab: 'golf' } })"
      @close="isSuccessConfirm = false"
    >
      <h5 v-if="!isEditMode">{{ $t('SLEEPING_ROOM.successMessageTitle') }}</h5>
      <h5 v-else>{{ $t('SLEEPING_ROOM.successEditMessageTitle') }}</h5>
      <p>{{ $t('SLEEPING_ROOM.successMessageDescription') }}</p>
    </ReservationSuccessModal>

    <TermsOfUseModal
      :isConfirm="isTermOpen"
      :confirmBtn="$t('RESERVATION_COMMON.consent.btnAgree')"
      @confirm="agreeTerms"
      @close="isTermOpen = false"
    >
      <h4 v-html="$t('RESERVATION_COMMON.consent.WELLNESS_GOLF_TERMS.terms')"></h4>
      <p v-html="termsOfUse"></p>
    </TermsOfUseModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import BannerImage from '@/assets/images/amenities-banner.jpg'
import Breadcrumb from '@/components/Breadcrumb.vue'
// 서비스 & Validation
import AuthenticationService from '@/services/API/AuthenticationSevice'
import GolfReservationService from '@/services/API/GolfReservationService'
import MypageService from '@/services/API/MypageService'
import validateGolfReservation from '@/validations/validateGolfReservation'
import TermService from '@/services/API/TermService'
// 각종 모달
import SimpleModal from '@/components/SimpleModal.vue'
import ConfirmationModal from '@/components/ConfimationModal.vue'
import ReservationSuccessModal from '@/components/ConfimationModal.vue'
import TermsOfUseModal from '@/components/TermsOfUseModal.vue'
// 각종 공통 컴포넌트
import ReservationGuideAccordion from '@/components/amenities/ReservationGuideAccordion.vue'
import Tooltip from '@/components/amenities/Tooltip.vue'
import AlertMessage from '@/components/amenities/AlertMessage.vue'
import SeatSelectionGolf from '@/components/amenities/SeatSelectionGolf.vue'
import DateTimeSelection from '@/components/amenities/DateTimeSelection.vue'
// 이미지들을 import 합니다.
import wellnessGolfImg1 from '@/assets/images/amenities/gallery_golf_studio_1.jpg'
import wellnessGolfImg2 from '@/assets/images/amenities/gallery_golf_studio_2.jpg'
import wellnessGolfImg3 from '@/assets/images/amenities/gallery_golf_studio_3.jpg'
import wellnessGolfImg4 from '@/assets/images/amenities/gallery_golf_studio_4.jpg'
// 테플릿 Data
import {
  seatSlotsTemplateGolf,
  timeSlotsTemplateGolf
} from '@/services/mockData/sleepingRoomBaseData'
// 스토어
import { useLanguageStore } from '@/store/languageStore'
export default {
  name: 'SleepingRoomReservation',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal,
    ConfirmationModal,
    ReservationSuccessModal,
    TermsOfUseModal,
    ReservationGuideAccordion,
    AlertMessage,
    Tooltip,
    SeatSelectionGolf,
    DateTimeSelection
  },
  watch: {
    isChecked(newValue) {
      if (newValue) {
        localStorage.setItem('wellness_golf_reservation_isChecked', true)
      } else {
        localStorage.removeItem('wellness_golf_reservation_isChecked')
      }
    }
  },
  computed: {
    currentLang() {
      const languageStore = useLanguageStore()
      return languageStore.currentLang
    },

    timeOutReservation() {
      const now = new Date()
      // 오늘이 아니거나, 18시 이후거나, 17시30분 이후인경우, 타임아웃
      if (
        this.currentDate != this.formatDateToYYYYMMDD(now) ||
        this.currentHour > 21 ||
        (this.currentHour == 21 && this.currentMinute > 30)
      ) {
        return true
      }
      return false
    }
  },

  data() {
    return {
      bannerImage: BannerImage,
      breadcrumbData: [
        { name: 'home', navigate: 'Home', isChild: '' },
        { name: 'tenantService', navigate: 'TenantServiceHome', isChild: 'Home' },
        { name: 'amenity', navigate: 'AmenitiesHome', isChild: 'SleepingRoomReservation' }
      ],
      isLoading: false,
      isEditMode: false, // 예약 수정 모드 여부
      userContext: {
        profile: {
          name: null,
          company_name: null,
          email: null,
          mobile: null,
          gender: null
        },
        status: {
          golfPassRemainingCredits: 0,
          golfPassChargedCredits: 0,
          golfPassLastChargedCredits: 0,
          golfSeatBannedStatus: null,
          golfSeatBannedUntil: null,
          golfSeatBannedCauseDate: null
        }
      },
      // API 오류 메시지 모달용
      isOpen: false, // apiError: {} 로 전환
      errorMsg: '',
      errorTitle: '',
      validationIds: '',
      requestStatus: false,
      // 약관동의 모달용
      isTermOpen: false,
      gender: '',

      // loading1: true,
      startTimeData: this.deepClone(timeSlotsTemplateGolf),

      isftConfirm: false,
      // 사용자 정보 (API로부터 업데이트 될 수 있음)
      name: '', // updateProfileData에서 srReservationData로 업데이트. 직접 사용 여부 확인.
      tnc: '', // 이용약관 동의 여부
      company_name: '', // updateProfileData에서 srReservationData로 업데이트. 직접 사용 여부 확인.
      email: localStorage.getItem('email'),
      mobile: localStorage.getItem('mobile'),
      // 예약 정보
      reservationDate: '',
      startTime: '',
      endTime: '',
      seatId: '', // handleSeatSelection에서 seatSelected와 함께 업데이트.
      seatDisplayId: '',
      formData: new FormData(),

      isConfirm: false,
      isSuccessConfirm: false,

      //   seatListOptions: [], // getAvailableSeat에서 업데이트
      srReservationData: {
        // updateProfileData에서 주로 업데이트
        name: '',
        company_name: '',
        gender: ''
      },
      is_seat_reserved: false, // requestForReservation 에러 핸들링 시 사용
      resSeatsData: [], // seatAvalabilityList에서 API 응답 저장
      // 개발/테스트용 및 상태 관리용 데이터
      reservationId: 0, // Reservation ID > 0 수정
      currentDate: null,
      currentHour: null,
      currentMinute: null,
      customFreeRules: [],
      customPaidRules: [],
      termsOfUse: [],
      previewImages: [],
      golfSeatBanned: false,
      selectedSeat: null,
      selectedDate: null,
      selectedTime: null,
      // 컴포넌트 리렌더링용 key
      seatSelectionCompKey: 1,
      timeSelectionCompKey: 1,
      // 좌석 및 시간 슬롯 데이터
      seatSlotData: seatSlotsTemplateGolf,
      // timeOutReservation: false, // computed & watch
      datetimeSlotData: [], // 초기 데이터는 모두 OFF 된 30분 간격 템플릿, 선택 해제시도 동일
      isChecked: false, // 이용약관 체크박스

      appEnv: import.meta.env.MODE // 임시
    }
  },
  async created() {
    // 서비스 초기화
    this.initializeServices()
    // 모든 컴포넌트 초기화
    await this.initializeComponentWorkflow(this.$route.params.id)
  },
  mounted() {},
  methods: {
    deepClone(obj) {
      // 깊은 복사
      return JSON.parse(JSON.stringify(obj))
    },

    initializeServices() {
      this.GolfReservationService = new GolfReservationService()
      this.MypageService = new MypageService()
      this.AuthenticationService = new AuthenticationService()
      this.TermService = new TermService()
    },

    initializeSelection() {
      // 선택 초기화
      this.selectedSeat = null
      this.selectedDate = null
      this.selectedTime = null
    },

    // 모든 컴포넌트 초기화
    async initializeComponentWorkflow(newRouteIdParam) {
      this.isLoading = true
      try {
        this.reservationId = Number(newRouteIdParam) || 0
        this.isEditMode = this.reservationId > 0
        // 현재 날짜 시간 초기화
        this.initializeCurrentTimeAndDate()
        // 모든 필수 데이터를 병렬로 가져옴
        await Promise.all([this.fetchUserContext(), this.fetchCoreApiData(), this.fetchTerms()])
        // 가져온 데이터를 바탕으로 컴포넌트의 초기 상태를 설정
        this.initializeSeatData() // 날짜 시간 데이터 전달용
        this.isChecked = localStorage.getItem('wellness_golf_reservation_isChecked') === 'true' // 한 번 체크를 하면 계속 유지하도록 한다.
        // 수정 모드라면, 추가로 기존 예약 정보를 가져와 상태에 반영
        if (this.isEditMode) {
          await this.fetchReservationDetail()
        }
      } catch (error) {
        console.error('초기 데이터 로딩 실패:', error)
      } finally {
        this.isLoading = false
      }
    },

    // 사용자 프로필(성별, 이름 등) 설정
    async fetchUserContext() {
      try {
        await this.AuthenticationService.updateProfile().then((response) => {
          const profileInfo = ['name', 'company_name', 'email', 'mobile', 'gender']
          for (const key in this.userContext.profile) {
            if (profileInfo.includes(key)) {
              this.userContext.profile[key] =
                key == 'mobile' ? this.formatContactNumber(response[key]) : response[key]
            }
          }
          this.gender = this.userContext.profile.gender === 'm' ? 'Male' : 'Female'
        })
      } catch (err) {
        console.log(err)
      }
    },

    // 모든예약현황: 오늘 날짜의 모든 좌석/시간대별 예약 가능 여부
    async fetchCoreApiData() {
      //   const data = { date: this.currentDate }
      const data = {}
      try {
        await this.GolfReservationService.getSeatAvailabilityList(data).then((response) => {
          const statusInfo = [
            'golfSeatBannedStatus',
            'golfSeatBannedUntil',
            'golfSeatBannedCauseDate',
            'golfPassRemainingCredits',
            'golfPassChargedCredits',
            'golfPassLastChargedCredits'
          ]
          //   console.log('golfReservationAll', response)
          // 사용자 상태(No-Show 여부, 유료 이용권 개수) 설정
          for (const key in this.userContext.status) {
            if (statusInfo.includes(key)) {
              this.userContext.status[key] = response.data[key]
            }
          }
          console.log('#개인상황:', this.userContext)
          // 예약 부도 유무 설정
          this.golfSeatBanned = this.userContext.status.golfSeatBannedStatus == 'y' ? true : false
          this.resSeatsData = response.data.seats_data
          console.log('#모든예약현황:', response.data.seats_data)
        })
      } catch (err) {
        console.log(err)
      }
    },

    // 초기화 관련 메소드
    initializeCurrentTimeAndDate() {
      const now = new Date()
      this.currentDate = this.formatDateToYYYYMMDD(now)
      this.currentHour = now.getHours()
      this.currentMinute = now.getMinutes()
    },

    async fetchTerms() {
      try {
        // 1. 서로 연관 없는 API 호출들을 병렬로 동시에 실행
        const [freeGuideRes, termsRes] = await Promise.all([
          this.TermService.getTerm('WELLNESS_GOLF_GUIDE'),
          this.TermService.getTerm('WELLNESS_GOLF_TERMS')
        ])
        // 2. 각 결과를 변수에 할당
        this.customFreeRules.push(freeGuideRes.data.content)
        this.termsOfUse.push(termsRes.data.content)
        // 3. 반복되는 이미지 호출 로직을 설정 기반으로 변경
        const imageConfigs = [
          { kind: 'golfseat', slug: 'seat1', alt: '골프 타석 1번 (좌/우)' },
          { kind: 'golfseat', slug: 'seat2', alt: '골프 타석 2번' },
          { kind: 'golfseat', slug: 'seat3', alt: '골프 타석 3번' },
          { kind: 'golfseat', slug: 'seat4', alt: '골프 타석 4번' }
        ]
        // 4. 이미지 API 호출도 병렬로 처리
        const imageResponses = await Promise.all(
          imageConfigs.map((config) =>
            this.TermService.getPreviewImages({ kind: config.kind, slug: config.slug })
          )
        )
        // 5. 배열들을 초기화합니다.
        this.previewImages = []
        // 6. 모든 응답을 순회하며 'kind'에 따라 적절한 배열에 데이터를 추가합니다.
        imageResponses.forEach((res, index) => {
          console.log('images', res)
          const config = imageConfigs[index]
          const images = res.data.list
            .filter((src) => src.includes(config.slug))
            .map((src) => ({
              src,
              alt: config.alt,
              caption: config.alt
            }))
          if (images.length > 0) {
            this.previewImages.push(...images)
          }
        })
      } catch (err) {
        console.error('약관 불러오는 중 오류가 발생했습니다:', err)
      }
    },

    initializeSeatData() {
      this.datetimeSlotData = this.deepClone(this.resSeatsData)
      this.initializeSelection()
      this.keyUpdate()
    },

    handleDateTimeSelection(selectedDateTime) {
      // --- 1. 날짜와 시간 선택 또는 취소 처리 ---
      if (selectedDateTime) {
        this.selectedDate = selectedDateTime.selectedDate
        this.selectedTime = selectedDateTime.selectedStartTime
        this.startTime = selectedDateTime.selectedStartTime
        this.endTime = selectedDateTime.selectedEndTime
        this.reservationDate = selectedDateTime.selectedDate
        this.selectedSeat = selectedDateTime.selectedSeat
        this.seatId = ''
        this.seatDisplayId = ''
      } else {
        // 선택이 취소된 경우, 날짜/시간을 비우고 좌석 데이터를 기본 템플릿으로 리셋
        this.selectedDate = null
        this.selectedTime = null
        this.seatSlotData = this.deepClone(seatSlotsTemplateGolf)
        this.reservationDate = null
        this.seatId = ''
        this.seatDisplayId = ''
        this.seatSelectionCompKey++ // 좌석 컴포넌트 업데이트
        return // 함수 종료
      }

      // --- 2. 선택된 날짜에 해당하는 데이터 찾기 ---
      const selectedDayData = this.resSeatsData.find((day) => day.date === this.selectedDate)
      console.log('selectedDayData', selectedDayData)
      // 만약 선택된 날짜에 해당하는 데이터가 없으면, 빈 좌석 템플릿을 보여주고 종료
      if (!selectedDayData || !selectedDayData.seats || !this.startTime) {
        this.seatSlotData = this.deepClone(seatSlotsTemplateGolf)
        this.seatSelectionCompKey++
        return
      }

      // --- 3. 선택된 시간에 해당하는 좌석 필터링 ---
      const relevantSeats = selectedDayData.seats.filter(
        (seat) => seat.slot_start === this.selectedTime
      )

      // --- 4. 필터링된 좌석 데이터를 원하는 `seatSlotData` 형식으로 가공 (map 사용) ---
      const newSeatSlotData = relevantSeats.map((seat) => {
        // available: true  -> 예약 가능  -> status: false (선택 안 된 상태)
        // available: false -> 예약 불가능 -> status: true (선택된/막힌 상태)
        console.log(seat.display_id, seat.available)
        return {
          id: seat.id, // 화면에 표시될 좌석 번호
          display_id: seat.display_id, // 화면에 표시될 좌석 번호
          number: String(seat.display_id), // 화면에 표시될 좌석 번호 (문자열)
          status: seat.available, // 좌석의 선택 가능 여부 (true면 선택 불가)
          type: seat.type
        }
      })

      console.log('&&&Filtered seat data for selected date and time:', newSeatSlotData)

      // --- 5. 최종 결과 할당 ---
      this.seatSlotData = newSeatSlotData
      this.seatSelectionCompKey++ // 좌석 컴포넌트 업데이트
    },
    // 이벤트 핸들러 및 주요 로직
    handleSeatSelection(selectedSeatData) {
      console.log('selectedSeatData', selectedSeatData)
      if (selectedSeatData && selectedSeatData.id !== null && selectedSeatData.id !== undefined) {
        this.seatId = selectedSeatData.id
        this.seatDisplayId = selectedSeatData.display_id
      } else {
        this.seatId = ''
        this.seatDisplayId = ''
      }
      this.isftConfirm = false
    },

    keyUpdate() {
      this.seatSelectionCompKey++
      //   this.timeSelectionCompKey++
    },
    devChange() {
      this.initializeSeatData()
    },
    openTermsBox() {
      this.isTermOpen = true
    },
    isAmOrPm(val) {
      // val이 "am" 또는 "pm" 문자열일 것으로 예상
      if (val === 'am') return this.currentLang === 'ko' ? '오전' : 'AM'
      if (val === 'pm') return this.currentLang === 'ko' ? '오후' : 'AM'
      return val // 그 외의 경우 원본 반환
    },

    getMobilePeriod(usageTime, durationValue) {
      // 1. 시작 시간 문자열 유효성 확인 (HH:MM:SS 형식)
      if (!usageTime || typeof usageTime !== 'string' || !/^\d{2}:\d{2}$/.test(usageTime)) {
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
      const formattedStartTime = this.formatTime12Hour(startHour24, startMinutes)
      // 5. 종료 시간 포맷팅
      const formattedEndTime = this.formatTime12Hour(endHour24, endMinutes)
      // 6. 최종 문자열 조합하여 반환
      return `${formattedStartTime} ~ ${formattedEndTime}`
    },

    // 헬퍼 함수: 24시간제 시간을 "오전/오후 H:MM" 형식으로 변환
    formatTime12Hour(hour24, minutes) {
      const minuteStr = String(minutes).padStart(2, '0') // 분을 항상 두 자리로
      let period
      let hour12
      if (hour24 === 0) {
        // 자정 (00:MM) -> 오전 12:MM
        period = this.currentLang === 'ko' ? '오전' : 'AM'

        hour12 = 12
      } else if (hour24 >= 1 && hour24 <= 11) {
        // 오전 (01:MM ~ 11:MM)
        period = this.currentLang === 'ko' ? '오전' : 'AM'
        hour12 = hour24
      } else if (hour24 === 12) {
        // 정오 (12:MM) -> 오후 12:MM
        period = this.currentLang === 'ko' ? '오후' : 'PM'
        hour12 = 12
      } else {
        // 오후 (13:MM ~ 23:MM)
        period = this.currentLang === 'ko' ? '오후' : 'PM'
        hour12 = hour24 - 12
      }
      return `${period} ${hour12}:${minuteStr}`
    },

    formatDateToYYYYMMDD(date) {
      if (!(date instanceof Date)) date = new Date(date) // Ensure 'date' is a Date object
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      return `${year}-${month}-${day}`
    },

    formatContactNumber(mobile) {
      if (!mobile) return ''
      const phoneNumber = mobile.replace(/\D/g, '') // 숫자만 추출
      // 한국 휴대폰 번호 형식 (010-XXXX-XXXX) 또는 일반적인 형식 적용 가능
      if (phoneNumber.length === 10) {
        // 예: 02-1234-5678 또는 031-123-4567
        return phoneNumber.replace(/^(\d{2,3})(\d{3,4})(\d{4})$/, '$1-$2-$3')
      } else if (phoneNumber.length === 11) {
        // 예: 010-1234-5678
        return phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      }
      return ''
    },

    async fetchReservationDetail() {
      const data = { reservation_id: this.reservationId }
      try {
        await this.MypageService.getGolfSeatReservationDetail(data).then((res) => {
          const reservationDetail = res.data
          console.log('###fetchReservationDetail===>>', reservationDetail)
          const reservationData = {
            selectedDate: reservationDetail.reservation_date,
            selectedStartTime: reservationDetail.start_time,
            selectedEndTime: reservationDetail.end_time,
            selectedSeat: reservationDetail.seat
          }
          this.seatId = reservationDetail.seat
          this.seatDisplayId = reservationDetail.display_id
          this.handleDateTimeSelection(reservationData)
          this.timeSelectionCompKey++
          //   console.log('generatedTimeSlots===>>', generatedTimeSlots)
        })
      } catch (err) {
        console.log(err)
      }
    },

    async validateForm() {
      let vcheckData = {
        email: this.userContext.profile.email,
        mobile: this.userContext.profile.mobile.replace(/\D/g, ''),
        reservation_date: this.reservationDate,
        start_time: this.startTime,
        seat: this.seatId,
        check_date: true
      }
      if (this.$refs.checkbox.checked) {
        this.tnc = 'checked'
        vcheckData.tnc = 'checked'
      } else {
        this.tnc = ''
        vcheckData.tnc = ''
      }
      console.log('vcheckData', vcheckData)
      try {
        const { isInvalid, error } = validateGolfReservation(vcheckData)
        if (isInvalid) {
          this.validationIds = error
          this.requestStatus = false
          this.isOpen = true
          this.errorMsg = ''
        } else {
          this.requestForReservation(vcheckData)
        }
      } catch (err) {
        console.log(err)
      }
    },
    async requestForReservation(data) {
      try {
        console.log('###requestForReservation===>>', data)
        let apiCall
        delete data.start_time // 서버에서는 필요 없음. 아니 반드시 빼야함.
        delete data.tnc // 서버에서는 필요 없음. 아니 반드시 빼야함.
        if (this.isEditMode) {
          // 예약 ID가 있으면 (수정) reservation_id를 데이터에 추가
          delete data.email
          delete data.mobile
          data.reservation_id = this.reservationId

          apiCall = this.MypageService.setGolfSeatReservationUpdate(data)
        } else {
          apiCall = this.GolfReservationService.golfReservation(data)
        }

        apiCall
          .then((res) => {
            this.requestStatus = true
            this.validationIds = ''
            this.isSuccessConfirm = true
            // gtag 이벤트는 성공 시점에 공통적으로 발생
            window.gtag(
              'event',
              this.reservationId > 0
                ? 'Amenties_Sleeping_edit_form'
                : 'Amenties_Sleeping_submission_form',
              {
                event_category:
                  this.reservationId > 0
                    ? 'Amenties Sleeping Edit Form Submission'
                    : 'Amenties Sleeping Form Submission',
                event_label: 'Amenties Sleeping Form'
              }
            )
          })
          .catch((err) => {
            const error = err?.response?.data
            this.requestStatus = false
            this.isOpen = true
            this.validationIds = ''
            this.errorTitle = error?.title
            if (error?.is_seat_reserved) {
              this.errorMsg = error?.custom_message
            } else {
              this.errorMsg = error?.message
            }
            // gtag 이벤트는 실패 시점에 공통적으로 발생
            window.gtag(
              'event',
              this.reservationId > 0
                ? 'Amenties_Sleeping_edit_form_failed'
                : 'Amenties_Sleeping_submission_form_failed',
              {
                event_category:
                  this.reservationId > 0
                    ? 'Amenties Sleeping Edit Form Submission Failed'
                    : 'Amenties Sleeping Form Submission Failed',
                event_label: 'Amenties Sleeping Form'
              }
            )

            if (error?.is_seat_reserved) {
              this.is_seat_reserved = true
            }
            this.initializeComponentWorkflow(this.reservationId)
          })
      } catch (err) {
        console.error('Error in requestForReservation:', err)
        // 예기치 않은 에러 처리 (예: UI에 표시)
        this.requestStatus = false
        this.isOpen = true
        this.errorTitle = 'Unexpected Error'
        this.errorMsg = 'An unexpected error occurred. Please try again.'
      }
    },

    agreeTerms() {
      this.isChecked = true // 동의하고
      this.isTermOpen = false // 모달창 닫기
    },

    close() {
      try {
        if (this.is_seat_reserved) {
          this.isftConfirm = false
          this.isOpen = false
          this.is_seat_reserved = false
        } else if (Object.keys(this.validationIds)?.length || !this.requestStatus) {
          this.isOpen = false
        } else {
          this.$router.push({ name: 'TenantServiceHome' })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then((response) => {
          const userInfo = ['name', 'email', 'mobile', 'company_name', 'gender']
          for (const key in this.srReservationData) {
            if (userInfo.includes(key)) {
              this.srReservationData[key] = response[key]
            }
            this.mobile = this.formatContactNumber(response['mobile'])
          }
        })
      } catch (err) {
        console.log(err)
      }
    }
  }
}
</script>

<style scoped>
.reservation-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  width: 100%;
  align-items: stretch;
  margin-top: 20px;
  margin-bottom: 50px;
}

.reservation-box {
  background: #faf9f5;
  border-radius: 2px;

  padding: 40px 24px;
  min-height: 400px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* 모바일 버전 */
@media (max-width: 1024px) {
  .reservation-grid {
    grid-template-columns: 1fr;
  }
  .reservation-box {
    padding: 0px; /* 패딩 축소 */
    min-width: 0; /* min-width 강제 해제 */
  }
}
</style>
