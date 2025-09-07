<template>
  <InnerBanner :BannerImage="bannerImage" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="executive-lounge-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>Wellness Center Reservation</h2>
        <h4>{{ $t('GX.title') }}</h4>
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
          :title="$t('GX.information')"
          :freeContent="customFreeRules"
          :paidContent="customPaidRules"
          :initiallyOpen="false"
        />
      </div>

      <div>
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
      </div>

      <div class="reservation-grid">
        <div class="reservation-box">
          <DateSelection
            :key="dateSelectionCompKey"
            :date-slot-data="availableDates"
            :date-selected="selectedDate"
            :time-selected="selectedTime"
            :current-lang="currentLang"
            @handle-date-selection="handleDateSelection"
          />
        </div>
        <div class="reservation-box">
          <SeatSelectionGx
            :key="seatSelectionCompKey"
            :classes="classes"
            :current-lang="currentLang"
            @handle-program-selection="handleProgramSelection"
          />
        </div>
      </div>

      <div ref="signupForm">
        <div class="signup-items" v-if="!isftConfirm">
          <div class="personal-cmnhead flex-heading">
            <h3>{{ $t('SLEEPINGROOM.formTitle') }}</h3>
            <!-- <div class="important-star"><span>*</span> {{ $t('SLEEPINGROOM.requiredText') }}</div> -->
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('GX.MYPAGE.reservationDate') }}</label>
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
                  :placeholder="'예약 날짜'"
                ></VueDatePicker>
              </div>
            </div>

            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('GX.MYPAGE.seatNo') }}</label>
                <input
                  type="text"
                  disabled
                  v-model="className"
                  :placeholder="$t('GX.MYPAGE.seatNoPlaceholder')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('GX.MYPAGE.reservationTime') }}</label>
                <div style="display: flex; gap: 10px">
                  <input
                    type="text"
                    v-model="startTime"
                    disabled
                    :placeholder="$t('GOLF_SEAT.startTime')"
                  />
                  <input
                    type="text"
                    v-model="endTime"
                    disabled
                    :placeholder="$t('GOLF_SEAT.endTime')"
                  />
                </div>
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
                  $t('RESERVATION_COMMON.consent.WELLNESS_GX_TERMS.agree')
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
            <button type="button" class="btn" @click="validateForm">
              {{ $t('SLEEPINGROOM.reservationBtn') }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <SimpleModal :isOpen="errorModal.isOpen" :btnName="$t(`MODAL.Check`)" @close="close">
      <h5>{{ errorModal.title }}</h5>
      <p v-if="errorModal.message">{{ errorModal.message }}</p>
    </SimpleModal>

    <ConfirmationModal
      :isConfirm="isConfirm"
      :confirmBtn="$t('CONFIRMATIONMODAL.confirmBtn')"
      :cancelBtn="$t('CONFIRMATIONMODAL.cancelBtn')"
      @confirm="$router.push({ name: 'WellnessReservationHistory', query: { tab: 'gx' } })"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.cancelReservationTitle') }}</h5>
      <p>{{ $t('CONFIRMATIONMODAL.cancelReservationDescription') }}</p>
    </ConfirmationModal>

    <ReservationSuccessModal
      :isConfirm="isSuccessConfirm"
      :confirmBtn="$t('SLEEPING_ROOM.btnToMypage')"
      :cancelBtn="$t('SLEEPING_ROOM.btnClose')"
      @confirm="$router.push({ name: 'WellnessReservationHistory', query: { tab: 'gx' } })"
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
      <h4 v-html="$t('RESERVATION_COMMON.consent.WELLNESS_GX_TERMS.terms')"></h4>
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
import GxReservationService from '@/services/API/GxReservationService'
import validateGxReservation from '@/validations/validateGxReservation'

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
import SeatSelectionGx from '@/components/amenities/SeatSelectionGx.vue'
import DateSelection from '@/components/amenities/DateSelection.vue'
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
    SeatSelectionGx,
    DateSelection
  },
  watch: {
    isChecked(newValue) {
      if (newValue) {
        localStorage.setItem('wellness_gx_reservation_isChecked', true)
      } else {
        localStorage.removeItem('wellness_gx_reservation_isChecked')
      }
    }
  },
  computed: {
    currentLang() {
      const languageStore = useLanguageStore()
      return languageStore.currentLang
    }

    // timeOutReservation() {
    //   const now = new Date()
    //   // 오늘이 아니거나, 18시 이후거나, 17시30분 이후인경우, 타임아웃
    //   if (
    //     this.currentDate != this.formatDateToYYYYMMDD(now) ||
    //     this.currentHour > 21 ||
    //     (this.currentHour == 21 && this.currentMinute > 30)
    //   ) {
    //     return true
    //   }
    //   return false
    // }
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
      // *** 에러 모달 상태를 하나의 객체로 통합 ***
      errorModal: {
        isOpen: false,
        title: '',
        message: '',
        // API 오류 발생 시 전체 데이터 리셋이 필요한지 판단하는 플래그
        requiresReset: false
      },
      // API 오류 메시지 모달용
      //   isOpen: false, // apiError: {} 로 전환
      //   errorMsg: '',
      //   errorTitle: '',
      // VALIDATION 오류 메세지 모달용
      //   validationErrors: [],

      //   requestStatus: false,

      // loading1: true,
      gender: '',
      startTimeData: this.deepClone(timeSlotsTemplateGolf),
      // 약관동의 모달용
      isTermOpen: false,
      isSuccessConfirm: false,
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
      classId: '', // handleProgramSelection에서 seatSelected와 함께 업데이트.
      className: '',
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
      availableDates: [], // DateSelection 컴포넌트에 전달할 날짜 데이터
      classes: [], // SeatSelectionGx 컴포넌트에 전달할 클래스 데이터
      // 개발/테스트용 및 상태 관리용 데이터
      reservationId: 0, // Reservation ID > 0 수정
      currentDate: null,
      currentHour: null,
      currentMinute: null,
      customFreeRules: [],
      customPaidRules: [],
      termsOfUse: [],
      golfSeatBanned: false,
      selectedSeat: null,
      selectedDate: null,
      selectedTime: null,
      // 컴포넌트 리렌더링용 key
      seatSelectionCompKey: 1,
      dateSelectionCompKey: 1,
      // 좌석 및 시간 슬롯 데이터
      seatSlotData: seatSlotsTemplateGolf,
      // timeOutReservation: false, // computed & watch
      dateSlotData: [], // 초기 데이터는 모두 OFF 된 30분 간격 템플릿, 선택 해제시도 동일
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
      this.GxReservationService = new GxReservationService()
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
        this.isChecked = localStorage.getItem('wellness_gx_reservation_isChecked') === 'true' // 한 번 체크를 하면 계속 유지하도록 한다.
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

    // *** 에러 모달을 여는 중앙화된 헬퍼 함수 ***
    showErrorModal(title, message, requiresReset = false) {
      this.errorModal = {
        isOpen: true,
        title: title,
        message: message,
        requiresReset: requiresReset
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
      const data = { date: this.currentDate }
      try {
        await this.GxReservationService.getAvailableSchedules(data).then((response) => {
          this.resSeatsData = response.data
          this.availableDates = this.deepClone(response.data.availableDates)
          console.log('#모든예약현황this.resSeatsData:', this.resSeatsData)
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
        await this.TermService.getTerm('WELLNESS_GX_GUIDE').then((res) => {
          this.customFreeRules.push(res.data.content)
        })
      } catch (err) {
        console.log(err)
      }
      try {
        await this.TermService.getTerm('WELLNESS_GX_TERMS').then((res) => {
          // 형식이 달라짐에 유의
          this.termsOfUse = res.data.content
        })
      } catch (err) {
        console.log(err)
      }
    },

    initializeSeatData() {
      this.dateSelectionCompKey++

      this.initializeSelection() // 선택 초기화
    },

    handleDateSelection(selectedDateTime) {
      if (this.resSeatsData?.classes) {
        this.selectedDate = selectedDateTime ? selectedDateTime.selectedDate : null
        this.reservationDate = this.selectedDate
        this.classes = this.resSeatsData.classes.filter(
          (cls) => !this.selectedDate || cls.classDate === this.selectedDate
        )
        this.classId = ''
        this.startTime = ''
        this.endTime = ''
        this.className = ''
        this.seatSelectionCompKey++ // 좌석 컴포넌트 업데이트
      } else {
        console.log('그냥한번지나감')
      }
    },

    // 이벤트 핸들러 및 주요 로직
    handleProgramSelection(selectedProgram) {
      console.log('#selectedProgram#', selectedProgram)
      if (selectedProgram) {
        this.classId = selectedProgram.classId
        this.reservationDate = selectedProgram.date
        this.startTime = selectedProgram.time
        this.endTime = selectedProgram.endTime
        this.className = selectedProgram.className
      }

      this.isftConfirm = false

      this.$nextTick(() => {
        // this.$refs.signupForm이 존재하는지 확인 후 스크롤 실행
        if (this.$refs.signupForm) {
          this.$refs.signupForm.scrollIntoView({
            behavior: 'smooth', // 부드럽게 스크롤
            block: 'start' // 엘리먼트의 상단을 뷰포트 상단에 맞춤
          })
        }
      })
    },

    keyUpdate() {
      this.seatSelectionCompKey++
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
      const data = { sleeping_reservation_id: this.reservationId }
      try {
        await this.sleepingRoomReservationService
          .getSleepingRoomResevationDetail(data)
          .then((res) => {
            console.log('###fetchReservationDetail===>>', res)
            this.handleProgramSelection({
              id: res.seat,
              number: res.seat,
              status: true,
              type: 'free'
            })

            // --- 여기에 새 로직을 적용합니다 ---
            const usageTime = res.usage_time.substring(0, 5) // 예: "09:00"
            const totalUsageTime = Number(res.total_usage_time / 60) // 예: 1 (시간 단위) 시간단위에서 분단위로 변경됨
            let durationHours
            if (
              (this.selectedSeat > 16 && this.gender == 'Male') ||
              (this.selectedSeat > 14 && this.gender == 'Female')
            ) {
              durationHours = 1 // 기본 1시간
            } else {
              durationHours = 0.5 // 기본 30분
            }

            const generatedTimeSlots = []

            // 입력 값 유효성 검사 (보다 견고하게)
            if (
              usageTime &&
              typeof usageTime === 'string' &&
              usageTime.match(/^\d{2}:\d{2}$/) && // "HH:MM" 형식인지 확인
              !isNaN(totalUsageTime) &&
              totalUsageTime > 0 && // 총 사용 시간은 양수여야 함
              durationHours > 0
            ) {
              // 슬롯 단위 시간도 양수여야 함

              const durationMinutes = durationHours * 60

              // HH:MM 형식의 시간에 분(minutes)을 더하는 헬퍼 함수
              const addMinutesToFormattedTime = (timeStr, minutesToAdd) => {
                const [h, m] = timeStr.split(':').map(Number)
                // timeStr 형식이 이미 검증되었다고 가정합니다.
                // 간단한 시간 계산을 위해 Date 객체 사용 (날짜 변경도 처리 가능)
                const dateObj = new Date() // 기준 날짜는 중요하지 않음 (시간 계산용)
                dateObj.setHours(h, m, 0, 0) // 시, 분 설정
                dateObj.setMinutes(dateObj.getMinutes() + minutesToAdd) // 분 더하기

                const newH = String(dateObj.getHours()).padStart(2, '0')
                const newM = String(dateObj.getMinutes()).padStart(2, '0')
                return `${newH}:${newM}`
              }

              let currentSlotStartTime = usageTime

              // totalUsageTime과 durationHours를 기반으로 최대 슬롯 수를 계산합니다.
              // totalUsageTime이 1로 고정되어 있으므로, maxSlots는 1 또는 2가 됩니다.
              const maxSlots = Math.floor(totalUsageTime / durationHours)
              console.log(
                `총 사용 시간: ${totalUsageTime}시간, 슬롯 단위 시간: ${durationHours}시간, 최대 슬롯 수: ${maxSlots}`
              )
              for (let i = 0; i < maxSlots; i++) {
                if (i === 0) {
                  // 첫 번째 슬롯은 주어진 usageTime 입니다.
                  generatedTimeSlots.push({ id: currentSlotStartTime })
                  this.selectedTimes.push(currentSlotStartTime)
                } else {
                  // 다음 슬롯의 시작 시간 계산
                  // 이전 슬롯의 시작 시간을 기준으로 durationMinutes를 더합니다.
                  const previousSlotStartTime = generatedTimeSlots[generatedTimeSlots.length - 1].id
                  currentSlotStartTime = addMinutesToFormattedTime(
                    previousSlotStartTime,
                    durationMinutes
                  )
                  generatedTimeSlots.push({ id: currentSlotStartTime })
                  this.selectedTimes.push(currentSlotStartTime)
                }
              }
            } else {
              // 입력 값이 유효하지 않은 경우 경고를 로깅할 수 있습니다.
              if (
                !usageTime ||
                typeof usageTime !== 'string' ||
                !usageTime.match(/^\d{2}:\d{2}$/)
              ) {
                console.warn(
                  '제공된 시작 시간(usageTime)이 유효하지 않거나 형식이 올바르지 않습니다:',
                  usageTime
                )
              }
              if (isNaN(totalUsageTime) || totalUsageTime <= 0) {
                console.warn(
                  '제공된 총 사용 시간(totalUsageTime)이 유효한 양수가 아닙니다:',
                  totalUsageTime
                )
              }
              if (!(durationHours > 0)) {
                console.warn(
                  '제공된 슬롯 단위 시간(durationHours)이 유효한 양수가 아닙니다:',
                  durationHours
                )
              }
            }

            // *** 내 예약 시간은 임시로 Availble 처리함 (1시간 예약을 30분 지연 시키는 것을 가능하게 하기 위해서) ***
            // 위에서 생성된 '나의 기존 예약 시간' 목록을 Set으로 만들어 빠른 조회를 가능하게 함.
            // const myReservedSlotIds = new Set(generatedTimeSlots.map((slot) => slot.id))
            // // 전체 시간표(dateSlotData)를 다시 순회하면서, '나의 기존 예약 시간'에 해당하는 슬롯의 status를 true(선택 가능)로 덮어쓴다.
            // this.dateSlotData = this.dateSlotData.map((slot) => {
            //   if (myReservedSlotIds.has(slot.id)) {
            //     return { ...slot, status: true }
            //   }
            //   return slot // 아니면 그대로 반환
            // })

            // 화면에 미리 선택된 것으로 표시합니다.
            this.handleTimeSelection(generatedTimeSlots)

            console.log('generatedTimeSlots===>>', generatedTimeSlots)
          })
      } catch (err) {
        console.log(err)
      }
    },

    // *** 유효성 검사 함수 (새로운 에러 핸들러 사용) ***
    async validateForm() {
      let vcheckData = {
        classId: this.classId,
        className: this.className,
        reservation_date: this.reservationDate,
        start_time: this.startTime,
        tnc: this.$refs.checkbox.checked ? 'checked' : ''
      }

      const { isInvalid, error } = validateGxReservation(vcheckData)

      if (isInvalid) {
        // 유효성 검사 실패 시, 첫 번째 에러 메시지를 모달로 보여줌 (타이틀만 보여줌)
        const firstErrorKey = Object.keys(error)[0]
        this.showErrorModal(this.$t(`VALIDATION.ERROR.${firstErrorKey}`))
        return // 유효성 검사 실패 시 함수 종료
      }
      // 유효성 검사 통과 시, 서버에 보낼 데이터만 정리하여 예약 요청
      delete vcheckData.className // 서버에서는 필요 없음. 아니 반드시 빼야함.
      delete vcheckData.reservation_date // 서버에서는 필요 없음. 아니 반드시 빼야함.
      delete vcheckData.start_time // 서버에서는 필요 없음. 아니 반드시 빼야함.
      delete vcheckData.tnc // 서버에서는 필요 없음. 아니 반드시 빼야함.
      const reservationData = { classId: this.classId }
      this.requestForReservation(reservationData)
    },

    // *** 예약 요청 함수 (async/await 및 새로운 에러 핸들러 적용) ***
    async requestForReservation(data) {
      try {
        let response
        if (this.isEditMode) {
          // 예약 ID가 있으면 (수정) reservation_id를 데이터에 추가
          data.reservation_id = this.reservationId
          //   apiCall = this.GolfReservationService.golfReservationUpdate(data)
        } else {
          response = await this.GxReservationService.gxReservation(data)
        }

        if (response?.data?.error) {
          const error = response.data
          const title = error?.message || this.$t('MODAL.errorTitle')
          const message = error.error.message || this.$t('MODAL.errorMessage')
          // API 오류는 페이지 상태와 데이터가 불일치할 수 있으므로,
          // 모달 확인 시 페이지를 리셋하도록 `requiresReset` 플래그를 true로 설정합니다.
          this.showErrorModal(title, message, true)
          return // 유효성 검사 실패 시 함수 종료
        }

        this.isSuccessConfirm = true
        // gtag 이벤트는 성공 시점에 공통적으로 발생 *** 아래 코드 수정 필요.
        // window.gtag(
        //   'event',
        //   this.reservationId > 0
        //     ? 'Amenties_Sleeping_edit_form'
        //     : 'Amenties_Sleeping_submission_form',
        //   {
        //     event_category:
        //       this.reservationId > 0
        //         ? 'Amenties Sleeping Edit Form Submission'
        //         : 'Amenties Sleeping Form Submission',
        //     event_label: 'Amenties Sleeping Form'
        //   }
        // )
      } catch (err) {
        // 예약 실패 (API 오류)
        const error = err?.response?.data
        const title = error?.message || this.$t('MODAL.errorTitle')
        const message = error?.error?.message || this.$t('MODAL.errorMessage')
        // API 오류는 페이지 상태와 데이터가 불일치할 수 있으므로,
        // 모달 확인 시 페이지를 리셋하도록 `requiresReset` 플래그를 true로 설정합니다.
        this.showErrorModal(title, message, true)
        // gtag 이벤트는 실패 시점에 공통적으로 발생 *** 아래 코드 수정 필요.
        // window.gtag(
        //   'event',
        //   this.reservationId > 0
        //     ? 'Amenties_Sleeping_edit_form_failed'
        //     : 'Amenties_Sleeping_submission_form_failed',
        //   {
        //     event_category:
        //       this.reservationId > 0
        //         ? 'Amenties Sleeping Edit Form Submission Failed'
        //         : 'Amenties Sleeping Form Submission Failed',
        //     event_label: 'Amenties Sleeping Form'
        //   }
        // )

        this.initializeComponentWorkflow(this.reservationId)
      }
    },

    agreeTerms() {
      this.isChecked = true // 동의하고
      this.isTermOpen = false // 모달창 닫기
    },

    // *** 모달을 닫을 때의 리셋 로직을 명확하게 수정 ***
    close() {
      // 에러 모달이 API 오류로 인해 열렸던 경우,
      // 사용자가 확인을 누르면 페이지 데이터를 다시 불러와 초기화합니다.
      if (this.errorModal.requiresReset) {
        this.initializeComponentWorkflow(this.reservationId)
      }
      // 모든 경우에 모달은 닫고, 에러 상태를 초기화합니다.
      this.errorModal = { isOpen: false, title: '', message: '', requiresReset: false }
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
