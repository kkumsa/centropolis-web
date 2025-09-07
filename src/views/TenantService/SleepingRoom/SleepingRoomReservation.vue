<template>
  <InnerBanner :BannerImage="bannerImage" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="executive-lounge-panel cmn-main-gap" ref="titleOfReservation">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('SLEEPINGROOM.title') }}</h2>
        <h4>{{ $t('SLEEPINGROOM.subTitle') }}</h4>
      </div>

      <!-- <div v-if="appEnv == 'dev'">
        DEV MODE ONLY &nbsp;
        <input
          type="radio"
          id="genderMale"
          name="gender"
          value="Male"
          v-model="gender"
          @change="devChange()"
        />
        <label for="genderMale"> M </label>
        <input
          type="radio"
          id="genderFemale"
          name="gender"
          value="Female"
          v-model="gender"
          @change="devChange()"
        />
        <label for="genderFemale"> F </label>
        &nbsp;
        <input type="text" style="width: 140px" v-model="currentDate" @change="devChange()" />
        <input type="text" style="width: 60px" v-model="currentHour" @change="devChange()" />
        <input type="text" style="width: 60px" v-model="currentMinute" @change="devChange()" />
        &nbsp;
        <input type="checkbox" v-model="sleepingRoomBanned" @change="devChange()" />
        좌석 부도 &nbsp;
        <input
          type="text"
          style="width: 50px"
          v-model="userContext.status.sleepingRoomPassRemainingCredits"
          @change="devChange()"
        />
        <input
          type="text"
          style="width: 50px"
          v-model="userContext.status.sleepingRoomPassLastChargedCredits"
          @change="devChange()"
        />
        (Reservation ID: {{ reservationId }})
      </div> -->

      <div>
        <AlertMessage
          v-if="outOfTimeReservation"
          type="danger"
          :show-icon="true"
          :default-radius="2"
          ><b>{{ $t('SLEEPING_ROOM.resevationNotAvailable') }}</b>
          <!-- <br />
          {{ $t('SLEEPING_ROOM.resevationNotAvailableDescription') }} -->
        </AlertMessage>
        <AlertMessage v-if="sleepingRoomBanned" type="danger" :show-icon="true" :default-radius="2"
          ><b>{{ $t('SLEEPING_ROOM.thereIsAccessLimitByNoShow') }}</b> <br />
          {{ formatMobileDate(userContext.status.sleepingRoomBannedCauseDate)
          }}{{ $t('SLEEPING_ROOM.thereIsAccessLimitByNoShowDescriptionCauseDate') }}
          {{ formatMobileDate(userContext.status.sleepingRoomBannedUntil)
          }}{{ $t('SLEEPING_ROOM.thereIsAccessLimitByNoShowDescriptionUntil') }}
        </AlertMessage>
      </div>

      <div style="margin-top: 20px">
        <ReservationGuideAccordion
          :title="$t('SLEEPING_ROOM.reservationInformation')"
          :freeContent="customFreeRules"
          :paidContent="customPaidRules"
          :initiallyOpen="false"
        />
      </div>

      <div>
        <AlertMessage
          v-if="userContext.status.sleepingRoomPassRemainingCredits > 0"
          type="centropolis"
          :show-icon="false"
          :default-radius="2"
          >{{ $t('SLEEPING_ROOM.paidCoupon') }}
          &nbsp;
          <span
            >{{ userContext.status.sleepingRoomPassRemainingCredits
            }}{{ $t('MYPAGE.textPaid') }}</span
          >
          / {{ userContext.status.sleepingRoomPassChargedCredits }}{{ $t('MYPAGE.textPaid') }}
          <span v-if="userContext.status.sleepingRoomPassLastChargedCredits">
            ({{ $t('MYPAGE.MEMBERSHIP.sleepingRoomChargedTicket') }}:
            {{ userContext.status.sleepingRoomPassLastChargedCredits }}{{ $t('MYPAGE.textPaid') }})
          </span>
        </AlertMessage>
        <AlertMessage v-else type="warning" :show-icon="true" :default-radius="2"
          >{{ $t('SLEEPING_ROOM.thereIsNoPaidCoupon') }}
        </AlertMessage>
      </div>

      <div style="background-color: #fbfaf6; margin-top: 20px">
        <SeatSelectionFemale
          v-if="gender === 'Female'"
          :key="seatSelectionCompKey"
          :seats="seatDataFemale"
          :seat-selected="selectedSeat"
          :preview-images="previewImagesFemale"
          :paid-credits="userContext.status.sleepingRoomPassRemainingCredits"
          @seat-selected="handleSeatSelection"
        />

        <SeatSelectionMale
          v-if="gender === 'Male'"
          :key="seatSelectionCompKey"
          :seats="seatDataMale"
          :seat-selected="selectedSeat"
          :preview-images="previewImagesMale"
          :paid-credits="userContext.status.sleepingRoomPassRemainingCredits"
          @seat-selected="handleSeatSelection"
        />
      </div>
      <div style="background-color: #fbfaf6">
        <TimeSelection
          :key="timeSelectionCompKey"
          :time-slots="timeSlotData"
          :current-date="currentDate"
          :current-time="currentTime"
          :gender="gender"
          :seat-selected="selectedSeat"
          :time-selected="selectedTimes"
          @time-selected="handleTimeSelection"
        />
      </div>

      <div>
        <div class="signup-items" v-if="!isftConfirm">
          <div class="personal-cmnhead flex-heading">
            <h3>{{ $t('SLEEPINGROOM.formTitle') }}</h3>
            <div class="important-star"><span>*</span> {{ $t('SLEEPINGROOM.requiredText') }}</div>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('SLEEPINGROOM.labels.seatnumber') }} <span>*</span></label>

                <input
                  type="text"
                  :readonly="true"
                  maxlength="2"
                  v-model="seatDisplayNumber"
                  :placeholder="$t('SLEEPINGROOM.placeholder.seatnumber')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('SLEEPINGROOM.labels.DateUse') }} <span>*</span></label>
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
                  :placeholder="$t('SLEEPINGROOM.placeholder.DateUse')"
                ></VueDatePicker>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('SLEEPINGROOM.labels.UsageTime') }} <span>*</span></label>
                <div style="display: flex; gap: 10px">
                  <select v-model="startTime" disabled>
                    <option value="" disabled>
                      {{ $t('SLEEPINGROOM.placeholder.UsageStartTime') }}
                    </option>
                    <option v-for="time in startTimeData" :key="time.id" :value="time.id">
                      {{ isAmOrPm(time.period) }} {{ time.time }}
                    </option>
                  </select>
                  <select v-if="isPaid" v-model="endTime" disabled>
                    <option value="" disabled>
                      {{ $t('SLEEPINGROOM.placeholder.UsageEndTime') }}
                    </option>
                    <option :value="endTime">
                      {{ getEndTimeForPaid(endTime) }}
                    </option>
                  </select>
                  <select v-else v-model="endTime" disabled>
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
            <div class="col-6"></div>
          </div>
          <div class="form_input_check big-check mt-16 checkbox-align">
            <label>
              <input type="checkbox" ref="checkbox" v-model="isChecked" />
              <span
                class="checkbox-align-txt"
                v-html="$t('SLEEPINGROOM.labels.consentText')"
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
            <button type="button" class="btn" @click="validateSleepingRoomForm">
              {{ $t('SLEEPINGROOM.nextBtn') }}
            </button>
          </div>
        </div>

        <!-------------------Confirm Sleeping Room Reservation------------->
        <div class="signup-items enter-personalinform" v-if="isftConfirm">
          <div class="personal-cmnhead">
            <h3>{{ $t('SLEEPINGROOM.formTitle') }}</h3>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('SLEEPINGROOM.labels.seatnumber') }}</label>
                <p>{{ seatDisplayNumber }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('SLEEPINGROOM.labels.DateUse') }}</label>
                <p>{{ reservationDate }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('SLEEPINGROOM.labels.UsageTime') }}</label>
                <p>{{ getMobilePeriod(startTime, usageTime) }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('SLEEPINGROOM.labels.TotalUsageTime') }}</label>
                <span>
                  {{ usageTime }}
                  {{ $t('SLEEPINGROOM.labels.mintue') }}</span
                >
                <!-- <span style="margin: 5px" v-if="Number(usageTime.toString().split('.')[0]) != 0"
                  >{{ usageTime.toString().split('.')[0] }}
                  {{ $t('SLEEPINGROOM.labels.hour') }}</span
                > -->
                <!-- <span v-if="Number(usageTime.toString().split('.')[1])">
                  {{ Number(usageTime.toString().split('.')[1]) === 5 ? 30 : 0 }}
                  {{ $t('SLEEPINGROOM.labels.mintue') }}</span
                > -->
              </div>
            </div>
          </div>
          <div class="btn-group mt-60">
            <button type="button" @click="isftConfirm = false" class="btn outline outline-red">
              {{ $t('SLEEPINGROOM.beforeBtn') }}
            </button>
            <button
              v-if="reservationId > 0"
              type="button"
              @click="requestForReservation"
              class="btn"
            >
              {{ $t('SLEEPINGROOM.editBtn') }}
            </button>
            <button v-else type="button" @click="requestForReservation" class="btn">
              {{ $t('SLEEPINGROOM.reservationBtn') }}
            </button>
          </div>
        </div>
        <!-------------------Confirm Sleeping Room Reservation end------------->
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
      @confirm="cancelReservationForm(reservationId)"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.cancelReservationTitle') }}</h5>
      <p>{{ $t('CONFIRMATIONMODAL.cancelReservationDescription') }}</p>
    </ConfirmationModal>

    <ReservationSuccessModal
      :isConfirm="isSuccessConfirm"
      :confirmBtn="$t('SLEEPING_ROOM.btnToMypage')"
      :cancelBtn="$t('SLEEPING_ROOM.btnClose')"
      @confirm="$router.push({ name: 'AmenityReservationHistory', query: { tab: 'sleepingRoom' } })"
      @close="isSuccessConfirm = false"
    >
      <h5 v-if="!isEditMode">{{ $t('SLEEPING_ROOM.successMessageTitle') }}</h5>
      <h5 v-else>{{ $t('SLEEPING_ROOM.successEditMessageTitle') }}</h5>
      <p>{{ $t('SLEEPING_ROOM.successMessageDescription') }}</p>
    </ReservationSuccessModal>

    <TermsOfUseModal
      :isConfirm="isTermOpen"
      :confirmBtn="'동의'"
      @confirm="agreeTerms"
      @close="isTermOpen = false"
    >
      <h4 v-html="$t('SLEEPINGROOM.labels.consentText')"></h4>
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
import SleepingRoomReservationService from '@/services/API/SleepingRoomReservationService'
import validateSleepingRoomReservation from '@/validations/validateSleepingRoomReservation'
import TermService from '@/services/API/TermService'
import MypageService from '@/services/API/MypageService'
// 각종 모달
import SimpleModal from '@/components/SimpleModal.vue'
import ConfirmationModal from '@/components/ConfimationModal.vue'
import ReservationSuccessModal from '@/components/ConfimationModal.vue'
import TermsOfUseModal from '@/components/TermsOfUseModal.vue'
// 스토어 & moment
import { store } from '@/store/index'
import moment from 'moment'
// 각종 공통 컴포넌트
import ReservationGuideAccordion from '@/components/amenities/ReservationGuideAccordion.vue'
import Tooltip from '@/components/amenities/Tooltip.vue'
import AlertMessage from '@/components/amenities/AlertMessage.vue'
import SeatSelectionMale from '@/components/amenities/SeatSelectionMale.vue'
import SeatSelectionFemale from '@/components/amenities/SeatSelectionFemale.vue'
import TimeSelection from '@/components/amenities/TimeSelection.vue'
import {
  seatSlotsTemplateMale,
  seatSlotsTemplateFemale,
  timeSlotsTemplateHalfHourly,
  timeSlotsTemplateHourly
} from '@/services/mockData/sleepingRoomBaseData'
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
    SeatSelectionMale,
    SeatSelectionFemale,
    TimeSelection
  },
  watch: {
    isChecked(newValue) {
      if (newValue) {
        localStorage.setItem('sleeping_room_reservation_isChecked', true)
      } else {
        localStorage.removeItem('sleeping_room_reservation_isChecked')
      }
    }
  },
  computed: {
    minDate() {
      // get today's date and format it as yyyy-mm-dd
      const today = new Date().toISOString().split('T')[0]
      return today
    },
    currentLang() {
      const languageStore = useLanguageStore()
      return languageStore.currentLang
    },
    currentTime() {
      return (
        this.currentHour.toString().padStart(2, '0') +
        ':' +
        this.currentMinute.toString().padStart(2, '0')
      )
    },
    usageTime() {
      const startTimeStr = this.startTime
      const endTimeStr = this.endTime

      // 1. startTime 또는 end_time이 비어있으면 0을 반환
      if (startTimeStr === '' || endTimeStr === '') {
        return 0
      }

      try {
        // 2. 시간 문자열을 시간과 분으로 분리하고 숫자로 변환
        const [startHours, startMinutes] = startTimeStr.split(':').map(Number)
        const [endHours, endMinutes] = endTimeStr.split(':').map(Number)

        // 3. 변환된 시간/분 값이 유효한지 확인 (HH: 0-23, MM: 0-59)
        if (
          isNaN(startHours) ||
          isNaN(startMinutes) ||
          isNaN(endHours) ||
          isNaN(endMinutes) ||
          startHours < 0 ||
          startHours > 23 ||
          startMinutes < 0 ||
          startMinutes > 59 ||
          endHours < 0 ||
          endHours > 23 ||
          endMinutes < 0 ||
          endMinutes > 59
        ) {
          console.warn(
            `잘못된 시간 형식입니다. 시작 시간: '${startTimeStr}', 종료 시간: '${endTimeStr}'. HH:MM 형식이어야 합니다.`
          )
          return 0 // 잘못된 형식이면 0 반환
        }

        // 4. 각 시간을 자정부터의 총 분으로 변환
        const startTimeInMinutes = startHours * 60 + startMinutes
        const endTimeInMinutes = endHours * 60 + endMinutes

        // 5. 사용 시간 계산 (종료 시간이 시작 시간보다 이를 경우 0 반환 - 동일일자 기준)
        //    만약 날짜를 넘어가는 시간 계산이 필요하다면 이 로직은 수정되어야 합니다.
        //    (예: end_time이 start_time보다 작을 경우 endTimeInMinutes에 24*60을 더함)
        if (endTimeInMinutes < startTimeInMinutes) {
          console.warn(
            `종료 시간('${endTimeStr}')이 시작 시간('${startTimeStr}')보다 이릅니다 (동일일자 기준). 사용 시간을 0으로 처리합니다.`
          )
          return 0
        }

        if (this.isPaid) {
          // 유료의 경우, 청소시간 10분 차감!!!
          return endTimeInMinutes - startTimeInMinutes - 10 // 무조건 분 단위로 고정 / 60 // 분 단위의 사용 시간 반환 => 시간 전환
        } else {
          return endTimeInMinutes - startTimeInMinutes // 무조건 분 단위로 고정 / 60 // 분 단위의 사용 시간 반환 => 시간 전환
        }
      } catch (error) {
        // split 등에서 예외 발생 시 처리 (예: ':' 문자가 없는 경우)
        console.error(
          `시간 문자열 파싱 중 오류 발생: 시작 시간 ('${startTimeStr}'), 종료 시간 ('${endTimeStr}')`,
          error
        )
        return 0 // 오류 발생 시 0 반환
      }
    },

    outOfTimeReservation() {
      const now = new Date()
      // 오늘이 아니거나, 18시 이후거나, 17시30분 이후인경우, 타임아웃
      if (
        this.currentDate != this.formatDateToYYYYMMDD(now) ||
        this.currentHour > 17 ||
        (this.currentHour == 17 && this.currentMinute > 30)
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
          sleepingRoomBannedStatus: 'n',
          sleepingRoomBannedUntil: '0000-00-00 00:00:00',
          sleepingRoomBannedCauseDate: '0000-00-00',
          sleepingRoomPassRemainingCredits: 0,
          sleepingRoomPassChargedCredits: 0,
          sleepingRoomPassLastChargedCredits: 0
        }
      },
      // API 오류 메시지 모달용
      isOpen: false, // apiError: {} 로 전환
      errorMsg: '',
      errorTitle: '',
      // 약관동의 모달용
      isTermOpen: false,

      gender: '',
      validationIds: '',
      requestStatus: false,

      // loading1: true,
      startTimeData: this.deepClone(timeSlotsTemplateHalfHourly),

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
      seatNumber: '', // handleSeatSelection에서 seatSelected와 함께 업데이트.
      seatDisplayNumber: '',
      formData: new FormData(),

      isPaid: false,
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
      currentTimeWeight: 0, // 지금 시간보다 일정시간을 당겨서 검증한다.
      currentHour: null,
      currentMinute: null,
      customFreeRules: [],
      customPaidRules: [],
      termsOfUse: [],
      previewImagesMale: [],
      previewImagesFemale: [],
      sleepingRoomBanned: false,
      selectedSeat: null,
      selectedTimes: [],
      // 컴포넌트 리렌더링용 key
      seatSelectionCompKey: 1,
      timeSelectionCompKey: 1,
      // 좌석 및 시간 슬롯 데이터
      seatDataMale: seatSlotsTemplateMale,
      seatDataFemale: seatSlotsTemplateFemale,
      // outOfTimeReservation: false, // computed & watch 로 이동
      timeSlotData: this.deepClone(timeSlotsTemplateHalfHourly), // 초기 데이터는 모두 OFF 된 30분 간격 템플릿, 선택 해제시도 동일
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
      this.sleepingRoomReservationService = new SleepingRoomReservationService()
      this.AuthenticationService = new AuthenticationService()
      this.termService = new TermService()
      this.mypageService = new MypageService()
    },

    initializeSelection() {
      // 선택 초기화
      this.selectedSeat = null
      this.selectedTimes = []
      this.seatNumber = ''
      this.seatDisplayNumber = ''
      this.startTime = ''
      this.endTime = ''
      this.isftConfirm = false
    },

    // 모든 컴포넌트 초기화
    async initializeComponentWorkflow(newRouteIdParam) {
      this.isConfirm = false // 모달 hide
      this.isLoading = true
      try {
        this.reservationId = Number(newRouteIdParam) || 0
        this.isEditMode = this.reservationId > 0
        // 현재 날짜 시간 초기화
        this.initializeCurrentTimeAndDate()
        // 모든 필수 데이터를 병렬로 가져옴
        await Promise.all([this.fetchUserContext(), this.fetchCoreApiData(), this.fetchTerms()])
        // 가져온 데이터를 바탕으로 컴포넌트의 초기 상태를 설정
        this.initializeSeatData() // 성별 기준으로 seatMasterList 설정
        this.isChecked = localStorage.getItem('sleeping_room_reservation_isChecked') === 'true' // 한 번 체크를 하면 계속 유지하도록 한다.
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

    cancelReservationForm(reservationId) {
      if (reservationId > 0) {
        this.$router.push({ path: '/my-page/amenity-reservation-history?tab=sleepingRoom' })
      } else {
        this.initializeComponentWorkflow(reservationId)
        if (this.$refs.titleOfReservation) {
          this.$refs.titleOfReservation.scrollIntoView({ behavior: 'smooth' })
        }
      }
    },

    // 사용자 프로필(성별, 이름 등) 설정
    async fetchUserContext() {
      try {
        await this.AuthenticationService.updateProfile().then((response) => {
          console.log('#프로필현황:', response)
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
        // await this.mypageService.getMyBanInfo().then((response) => {
        //   console.log('#BANINFO:', response.data)
        // })
        await this.sleepingRoomReservationService.getSeatAvailabilityList(data).then((response) => {
          console.log('#모든예약현황:', response.data)
          const statusInfo = [
            'sleepingRoomBannedStatus',
            'sleepingRoomBannedUntil',
            'sleepingRoomBannedCauseDate',
            'sleepingRoomPassRemainingCredits',
            'sleepingRoomPassChargedCredits',
            'sleepingRoomPassLastChargedCredits'
          ]
          // 사용자 상태(No-Show 여부, 유료 이용권 개수) 설정
          for (const key in this.userContext.status) {
            if (statusInfo.includes(key)) {
              this.userContext.status[key] = response.data[key]
            }
          }
          // 예약 부도 유무 설정
          this.sleepingRoomBanned =
            this.userContext.status.sleepingRoomBannedStatus == 'y' ? true : false
          this.resSeatsData = response.data.seats_data
        })
      } catch (err) {
        console.log(err)
      }
    },

    // 초기화 관련 메소드
    initializeCurrentTimeAndDate() {
      const now = new Date()
      this.currentDate = this.formatDateToYYYYMMDD(now)
      this.reservationDate = this.currentDate
      // now.setMinutes(now.getMinutes() + this.currentTimeWeight) // 시간 보정이 필요한 경우, 아니면 삭제
      this.currentHour = now.getHours()
      this.currentMinute = now.getMinutes()
    },

    async fetchTerms() {
      try {
        // 1. 서로 연관 없는 API 호출들을 병렬로 동시에 실행
        const [freeGuideRes, paidGuideRes, termsRes] = await Promise.all([
          this.termService.getTerm('NAPROOM_FREE_GUIDE'),
          this.termService.getTerm('NAPROOM_PAID_GUIDE'),
          this.termService.getTerm('NAPROOM_TERMS')
        ])
        // 2. 각 결과를 변수에 할당
        this.customFreeRules.push(freeGuideRes.data.content)
        this.customPaidRules.push(paidGuideRes.data.content)
        this.termsOfUse.push(termsRes.data.content)
        // 3. 반복되는 이미지 호출 로직을 설정 기반으로 변경
        const imageConfigs = [
          { kind: 'sr-male-free', slug: 'seat', alt: '무료 수면실 (남성)' },
          { kind: 'sr-male-paid', slug: 'seat', alt: '유료 수면실 (남성)' },
          { kind: 'sr-female-free', slug: 'seat', alt: '무료 수면실 (여성)' },
          { kind: 'sr-female-paid', slug: 'seat', alt: '유료 수면실 (여성)' }
        ]
        // 4. 이미지 API 호출도 병렬로 처리
        const imageResponses = await Promise.all(
          imageConfigs.map((config) =>
            this.termService.getPreviewImages({ kind: config.kind, slug: config.slug })
          )
        )
        // ✨ 5. 배열들을 초기화합니다.
        this.previewImagesMale = []
        this.previewImagesFemale = []
        // ✨ 6. 모든 응답을 순회하며 'kind'에 따라 적절한 배열에 데이터를 추가합니다.
        imageResponses.forEach((res, index) => {
          const config = imageConfigs[index]
          const images = res.data.list.map((src) => ({
            src,
            alt: config.alt,
            caption: config.alt
          }))

          if (config.kind.startsWith('sr-female-')) {
            this.previewImagesFemale.push(...images)
          } else if (config.kind.startsWith('sr-male-')) {
            this.previewImagesMale.push(...images)
          }
        })
      } catch (err) {
        // 7. 단일 에러 처리 블록으로 모든 에러를 한 번에 처리
        console.error('약관 또는 이미지를 불러오는 중 오류가 발생했습니다:', err)
      }
      console.log('this.previewImagesFemale', this.previewImagesFemale)
      console.log('this.previewImagesMale', this.previewImagesMale)
    },

    initializeSeatData() {
      // 남/여에 따라서 좌석을 초기 세팅한다.
      let seatTemplate =
        this.gender === 'Male'
          ? this.deepClone(seatSlotsTemplateMale)
          : this.deepClone(seatSlotsTemplateFemale)
      // 모든예약현황을 가지고 매칭한다.
      // 1. 좌석 ID를 키로 사용하여 예약 현황 데이터를 빠르게 찾을 수 있도록 그룹화합니다. (성능 최적화)
      const reservationsBySeat = this.resSeatsData.reduce((acc, current) => {
        // 현재 좌석 ID(current.seat)에 해당하는 배열이 없으면 초기화
        if (!acc[current.seat]) {
          acc[current.seat] = []
        }
        // 현재 예약 정보를 해당 좌석 ID 배열에 추가
        acc[current.seat].push(current)
        return acc
      }, {})
      // 2. 좌석 템플릿을 순회하며 새로운 좌석 배열을 생성합니다.
      const updatedSeats = seatTemplate.map((seat) => {
        // 현재 좌석 ID에 해당하는 모든 시간대 예약 정보를 가져옵니다.
        const slotsForThisSeat = reservationsBySeat[seat.id] || []
        // 3. 해당 좌석의 모든 시간대(slots)가 예약 불가능한지('available: false') 확인합니다.
        // 만약 시간대 정보가 하나도 없다면, 기본적으로 예약 가능하다고 가정합니다 (isAllUnavailable = false).
        const isAllUnavailable =
          slotsForThisSeat.length > 0 && slotsForThisSeat.every((slot) => !slot.available)
        // 4. 새로운 좌석 객체를 반환합니다.
        // 모든 시간대가 예약 불가능할 때만 status를 false로 설정하고, 그 외에는 true로 설정합니다.
        return {
          ...seat, // id, number, type 등 기존 속성은 그대로 복사
          status: !isAllUnavailable // isAllUnavailable이 true이면 status는 false가 됨
        }
      })

      const hasNoPaidCredits =
        Number(this.userContext.status.sleepingRoomPassRemainingCredits) === 0
      // 단 한 번의 map 순회로 모든 좌석의 최종 상태를 결정합니다.
      const finalUpdatedSeats = updatedSeats.map((seat) => {
        // 1. 타임아웃 또는 예약 부도로 무료 좌석을 비활성화해야 하는 경우
        if (seat.type === 'free' && (this.outOfTimeReservation || this.sleepingRoomBanned)) {
          // 이미 status가 false라면 그대로 두고, 아니라면 비활성화 처리
          return { ...seat, status: false }
        }
        // 2. 타임아웃 또는 유료 이용권 부족으로 유료 좌석을 비활성화해야 하는 경우
        if (seat.type === 'paid' && (this.outOfTimeReservation || hasNoPaidCredits)) {
          return { ...seat, status: false }
        }
        // 3. 위의 어떤 비활성화 조건에도 해당하지 않으면, 원래 계산된 좌석 상태를 그대로 반환합니다.
        return seat
      })
      // 남/여에 따라사 각 컴포넌트에 주입식 데이터를 처리할 에진다.
      if (this.gender === 'Male') {
        this.seatDataMale = finalUpdatedSeats
      } else {
        this.seatDataFemale = finalUpdatedSeats
      }
      this.initializeSelection() // 선택 초기화
      this.keyUpdate()
    },

    // 이벤트 핸들러 및 주요 로직
    handleSeatSelection(selectedSeatData) {
      //   console.log('selectedSeatData', selectedSeatData)
      if (selectedSeatData && selectedSeatData.id !== null && selectedSeatData.id !== undefined) {
        // const message = `좌석 선택됨: ${JSON.stringify(selectedSeatData, null, 2)}`
        // console.log(message)
        const allReservationData = this.resSeatsData // 예약 데이터 - Mock
        // 1. 실제 예약 데이터에서 선택된 좌석 데이터만 필터
        const filteredSeatsForSelected = allReservationData.filter(
          (item) => item.seat == selectedSeatData.id
        )
        // 2. 기본 타임 템플릿을 선택
        let baseTimeTemplate = this.isHourlySeatType(selectedSeatData.id)
          ? this.deepClone(timeSlotsTemplateHourly)
          : this.deepClone(timeSlotsTemplateHalfHourly)
        // 3. Create availability map
        const availabilityMap = new Map()
        filteredSeatsForSelected.forEach((item) => {
          availabilityMap.set(item.slot, item.available)
        })
        console.log('availabilityMap', availabilityMap)
        // 4. Update status in the chosen template using the map
        const newTimeSlots = baseTimeTemplate.map((item) => ({
          ...item,
          status: availabilityMap.get(item.id) ?? item.status // 맵에 있으면 해당 값, 없으면 템플릿 기본값
        }))
        console.log('newTimeSlots', newTimeSlots)
        // 5. Update the component's reactive data
        this.timeSlotData = newTimeSlots
        this.selectedSeat = selectedSeatData.id
        this.seatNumber = String(selectedSeatData.id)
        this.seatDisplayNumber = String(selectedSeatData.number)
        this.selectedTimes = []
        this.startTime = '' // Clear start time
        this.endTime = '' // Clear end time
        // console.log('Updated timeSlotData:', this.timeSlotData)
      } else {
        // console.log('좌석 선택이 해제되었습니다.')
        this.timeSlotData = this.deepClone(timeSlotsTemplateHalfHourly) // Clear times when seat is deselected
        this.selectedSeat = null
        this.seatNumber = '' // 중복
        this.selectedTimes = []
        this.startTime = '' // Clear start time
        this.endTime = '' // Clear end time
        this.timeSelectionCompKey++ // Also force re-render on deselect
      }
      if (
        (this.gender == 'Male' && this.selectedSeat >= 17 && this.selectedSeat <= 20) ||
        (this.gender == 'Female' && this.selectedSeat >= 35 && this.selectedSeat <= 38)
      ) {
        this.isPaid = true
      } else {
        this.isPaid = false
      }
      this.isftConfirm = false
      this.keyUpdate()
    },

    handleTimeSelection(selectedSlotsArray) {
      if (selectedSlotsArray && selectedSlotsArray.length > 0) {
        // console.log('선택된 시간 슬롯들:', selectedSlotsArray)
        const firstSlotId = selectedSlotsArray[0].id
        this.startTime = firstSlotId
        let durationMinutes = this.isHourlySeatType(this.selectedSeat) ? 60 : 30
        // 유료 좌석이고, 2개 슬롯 선택 시 (일반적으로 1시간 단위 예약에서 2개 슬롯 선택은 없음, 30분 단위 2개 선택 시 1시간)
        if (!this.isHourlySeatType(this.selectedSeat) && selectedSlotsArray.length === 2) {
          durationMinutes = 60 // 30분짜리 두 개 선택하면 1시간
        }
        const [hours, minutes] = firstSlotId.split(':').map(Number)
        const startTimeDate = new Date()
        startTimeDate.setHours(hours, minutes, 0, 0)
        const endTimeDate = new Date(startTimeDate.getTime() + durationMinutes * 60000)

        const endHours = String(endTimeDate.getHours()).padStart(2, '0')
        const endMinutes = String(endTimeDate.getMinutes()).padStart(2, '0')
        this.endTime = `${endHours}:${endMinutes}`
        console.log(
          `#선택 시간: 시작 ${this.startTime}, 종료 ${this.endTime}, ${durationMinutes}분`
        )
      } else {
        console.log('Time selection cleared.')
        this.startTime = ''
        this.endTime = ''
        this.timeSelectionCompKey++
      }
      this.isftConfirm = false
    },

    keyUpdate() {
      this.seatSelectionCompKey++
      this.timeSelectionCompKey++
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
      if (val === 'pm' || val === '') return this.currentLang === 'ko' ? '오후' : 'AM'
      return val // 그 외의 경우 원본 반환
    },
    getEndTimeForPaid(val) {
      // 1. 입력된 시간 문자열 (예: "15:30")에서 시간과 분을 추출합니다.
      const endHourStr = val.substring(0, 2)
      const endMinuteStr = val.substring(3, 5)

      const endHour24 = parseInt(endHourStr, 10)
      const endMinutes = parseInt(endMinuteStr, 10)

      // [수정] Date 객체를 사용하여 안전하게 10분을 뺍니다.
      // 임의의 날짜로 Date 객체를 생성합니다 (날짜는 중요하지 않음).
      const date = new Date()
      // 추출한 시간과 분을 설정합니다.
      date.setHours(endHour24, endMinutes, 0, 0)
      // 설정된 시간에서 10분을 뺍니다. (Date 객체가 시간을 자동으로 보정)
      date.setMinutes(date.getMinutes() - 10)

      // 10분이 빠진 새로운 시간과 분을 가져옵니다.
      const newHour24 = date.getHours()
      const newMinutes = date.getMinutes()

      // 새로운 시간과 분을 기존 포맷터 함수에 전달하여 반환합니다.
      return this.formatTime12Hour(newHour24, newMinutes)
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
        durationInMinutes = this.isPaid ? 50 : 60 // 유료면 50분, 무료는 60분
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

    isHourlySeatType(seatId) {
      if (seatId === null || seatId === undefined) return false // 기본값 (30분)
      // 특정 좌석 ID 이상이면서 성별에 따라 시간 단위가 달라지는 로직
      return (
        (this.gender === 'Male' && Number(seatId) >= 17 && Number(seatId) <= 20) ||
        (this.gender === 'Female' && Number(seatId) >= 35 && Number(seatId) <= 38)
      )
    },

    formatDateToYYYYMMDD(date) {
      if (!(date instanceof Date)) date = new Date(date) // Ensure 'date' is a Date object
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      return `${year}-${month}-${day}`
    },
    formatMobileDate(mobileDate) {
      if (mobileDate) return mobileDate.replaceAll('-', '.')
      return ''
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

    async validateSleepingRoomForm() {
      let vcheckData = {
        seat: this.seatNumber,
        email: this.userContext.profile.email,
        mobile: this.userContext.profile.mobile,
        reservation_date: this.reservationDate,
        start_time: this.startTime,
        usage_time: this.usageTime
      }
      console.log('vcheckData', vcheckData)
      if (this.$refs.checkbox.checked) {
        this.tnc = 'checked'
        vcheckData.tnc = 'checked'
      } else {
        this.tnc = ''
        vcheckData.tnc = ''
      }
      try {
        const { isInvalid, error } = validateSleepingRoomReservation(vcheckData)
        if (isInvalid) {
          this.validationIds = error
          this.requestStatus = false
          this.isOpen = true
          this.errorMsg = ''
        } else {
          this.isftConfirm = true
        }
      } catch (err) {
        console.log(err)
      }
    },

    // 사용안함. 왜냐하면 전체 현황만을 가지고 모두 처리
    // async getAvailableSeat(data) {
    //   try {
    //     this.sleepingRoomReservationService.avaliableSeatByTime(data).then((res) => {
    //       console.log('###avaliableSeatByTime===>>', res)
    //       this.seatListOptions = res.seats_data.filter((el) => el.available)
    //     })
    //   } catch (err) {
    //     console.log(err)
    //   }
    // },

    async fetchReservationDetail() {
      const data = { sleeping_reservation_id: this.reservationId }
      try {
        await this.sleepingRoomReservationService
          .getSleepingRoomResevationDetail(data)
          .then((res) => {
            console.log('#수면실 예약 정보===>>', res)
            this.handleSeatSelection({
              id: res.seat,
              //   display_id: res.display_id, // 사용되지 않음.
              number: res.display_id // 실제 사용됨.
              //   status: true,
              //   type: 'free'
            })

            // --- 여기에 새 로직을 적용합니다 ---
            const usageTime = res.usage_time.substring(0, 5) // 예: "09:00"
            const totalUsageTime = Number(res.total_usage_time) // 예: 1 (시간 단위) 시간단위에서 분단위로 변경됨
            let durationMinutes
            if (
              (this.gender == 'Male' && this.selectedSeat >= 17 && this.selectedSeat <= 20) ||
              (this.gender == 'Female' && this.selectedSeat >= 35 && this.selectedSeat <= 38)
            ) {
              durationMinutes = 50
            } else {
              durationMinutes = 30
            }

            const generatedTimeSlots = []

            // 입력 값 유효성 검사 (보다 견고하게)
            if (
              usageTime &&
              typeof usageTime === 'string' &&
              usageTime.match(/^\d{2}:\d{2}$/) && // "HH:MM" 형식인지 확인
              !isNaN(totalUsageTime) &&
              totalUsageTime > 0 && // 총 사용 시간은 양수여야 함
              durationMinutes > 0
            ) {
              // 슬롯 단위 시간도 양수여야 함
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

              // totalUsageTime과 durationMinutes를 기반으로 최대 슬롯 수를 계산합니다.
              // totalUsageTime이 1로 고정되어 있으므로, maxSlots는 1 또는 2가 됩니다.
              const maxSlots = Math.floor(totalUsageTime / durationMinutes)
              console.log(
                `총 사용 시간: ${totalUsageTime}시간, 슬롯 단위 시간: ${durationMinutes}분, 최대 슬롯 수: ${maxSlots}`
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
              if (!(durationMinutes > 0)) {
                console.warn(
                  '제공된 슬롯 단위 분(durationMinutes)이 유효한 양수가 아닙니다:',
                  durationMinutes
                )
              }
            }

            // *** 내 예약 시간은 임시로 Availble 처리함 (1시간 예약을 30분 지연 시키는 것을 가능하게 하기 위해서) ***
            // 위에서 생성된 '나의 기존 예약 시간' 목록을 Set으로 만들어 빠른 조회를 가능하게 함.
            const myReservedSlotIds = new Set(generatedTimeSlots.map((slot) => slot.id))
            // 전체 시간표(timeSlotData)를 다시 순회하면서, '나의 기존 예약 시간'에 해당하는 슬롯의 status를 true(선택 가능)로 덮어쓴다.
            this.timeSlotData = this.timeSlotData.map((slot) => {
              if (myReservedSlotIds.has(slot.id)) {
                return { ...slot, status: true }
              }
              return slot // 아니면 그대로 반환
            })

            // 화면에 미리 선택된 것으로 표시합니다.
            this.handleTimeSelection(generatedTimeSlots)

            console.log('generatedTimeSlots===>>', generatedTimeSlots)
          })
      } catch (err) {
        console.log(err)
      }
    },

    async requestForReservation() {
      try {
        let data = {
          reservation_date: this.reservationDate,
          start_time: this.startTime,
          usage_hours: this.usageTime, // 이제 무조건 분으로 넘김 * 60, // 백엔드에서 분으로 변경됨!!!
          seat: this.seatNumber
        }
        console.log('data===>>', data)

        let apiCall

        if (this.reservationId > 0) {
          // 예약 ID가 있으면 (수정) reservation_id를 데이터에 추가
          data.reservation_id = this.reservationId
          console.log('Calling sleepingRoomReservationEdit for reservation ID:', this.reservationId)
          apiCall = this.sleepingRoomReservationService.sleepingRoomReservationUpdate(data)
        } else {
          data.email = this.userContext.profile.email
          data.mobile = this.userContext.profile.mobile.replace(/\D/g, '')
          // 예약 ID가 없으면 생성 API 호출
          console.log('Calling sleepingRoomReservation (new reservation)')
          // 생성 시에는 data 객체에서 reservation_id를 제외할 수도 있습니다.
          // API 스펙에 따라 아래와 같이 처리 가능합니다.
          // const createData = { ...data };
          // delete createData.reservation_id;
          // apiCall = this.sleepingRoomReservationService.sleepingRoomReservation(createData);
          apiCall = this.sleepingRoomReservationService.sleepingRoomReservation(data)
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
