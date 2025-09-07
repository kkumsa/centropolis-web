<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />

  <div class="executive-lounge-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('SLEEPINGROOM.title') }}</h2>
        <h4>{{ $t('SLEEPINGROOM.subTitle') }}</h4>
      </div>
      <div class="gx-box" v-if="!isftConfirm" v-html="$t('SLEEPINGROOM.ProgramInformation')"></div>
      <div>
        <div
          class="personal-cmnhead flex-heading personal-subtxt"
          v-if="!isftConfirm && seatAvalabilityData?.length"
        >
          <h3>
            {{ $t('SLEEPINGROOM.seatSelection') }}
            <span v-if="gender === 'Female'"
              >{{ $t('SLEEPINGROOM.seatSelectionValueFemale') }}
            </span>
            <span v-else>{{ $t('SLEEPINGROOM.seatSelectionValueMale') }} </span>
          </h3>
        </div>
        <div
          class="sleeping-roomreserve-boxpanel"
          v-if="!isftConfirm && seatAvalabilityData?.length"
        >
          <div class="sleeping-roomreserve-box reservation-table-block">
            <div class="sleeping-inner">
              <!-- <h6 class="number-count">총 15석</h6> -->
              <div class="reservation-table">
                <div
                  class="fixed-table-row"
                  v-for="(slots, index) in seatAvalabilityData"
                  :key="slots"
                >
                  <div class="fixed-time fr-bor" v-if="slots?.slot">
                    <span v-if="slots?.slot_range != 'Seat'"> {{ slots?.slot_range }}</span>
                    <span v-else> {{ $t('SLEEPINGROOM.labels.seat') }}</span>
                  </div>
                  <div
                    class="reservee-width fr-bor"
                    v-for="seat in slots?.seats"
                    :key="seat.number"
                  >
                    <div class="reserve-td">
                      <div
                        v-if="seatAvalabilityData?.length !== index + 1"
                        :class="
                          Number(seat.number) === Number(seatNumber) &&
                          timeFrame.includes(slots?.slot) &&
                          timeFrame.includes(slots?.slot_range.toString().split('-')[1])
                            ? 'room-tab room-select'
                            : seat.available
                              ? 'room-tab room-availbale'
                              : 'room-tab room-notavailbale'
                        "
                        class="room-tab room-notavailbale"
                      ></div>
                      <div v-if="seatAvalabilityData?.length === index + 1">
                        {{ seat.seatDisplayNumber }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="option-panelcolor">
                <div class="option-color room-select">
                  <span></span> {{ $t('SLEEPINGROOM.Select') }}
                </div>
                <div class="option-color room-availbale">
                  <span></span> {{ $t('SLEEPINGROOM.Available') }}
                </div>
                <div class="option-color room-notavailbale">
                  <span></span> {{ $t('SLEEPINGROOM.Taken') }}
                </div>
              </div>
            </div>
          </div>
          <div class="text-right">
            <button class="refreshMap" @click.prevent="isModalMap = true">
              {{ $t('SLEEPINGROOM.showRefreshMap') }}
            </button>
          </div>

          <div class="border mt-8 mb-60"></div>
        </div>
        <div class="signup-items" v-if="!isftConfirm">
          <div class="personal-cmnhead flex-heading">
            <h3>{{ $t('SLEEPINGROOM.formTitle') }}</h3>
            <div class="important-star"><span>*</span> {{ $t('SLEEPINGROOM.requiredText') }}</div>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('SLEEPINGROOM.labels.name') }} </label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="srReservationData.name"
                  @input="
                    srReservationData.name = srReservationData.name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('SLEEPINGROOM.placeholder.name')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('SLEEPINGROOM.labels.tenantCompany') }}</label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="srReservationData.company_name"
                  @input="
                    srReservationData.company_name = srReservationData.company_name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('SLEEPINGROOM.placeholder.tenantCompany')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('SLEEPINGROOM.labels.email') }} <span>*</span></label>
                <input
                  type="text"
                  v-model="email"
                  @input="
                    email = email.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('SLEEPINGROOM.placeholder.email')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('SLEEPINGROOM.labels.contact') }} <span>*</span></label>
                <input
                  type="text"
                  onkeypress="return /[0-9]/i.test(event.key)"
                  maxlength="11"
                  @input="formatContactNumber"
                  v-model="mobile"
                  :placeholder="$t('SLEEPINGROOM.placeholder.contact')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('SLEEPINGROOM.labels.DateUse') }} <span>*</span></label>
                <VueDatePicker
                  utc
                  :min-date="new Date()"
                  :locale="$t('lang.langId')"
                  :clearable="false"
                  readonly
                  :cancelText="$t('datePicker.cancel')"
                  :selectText="$t('datePicker.select')"
                  :enable-time-picker="false"
                  v-model="reservation_date"
                  :disabled-week-days="[6, 0]"
                  :placeholder="$t('SLEEPINGROOM.placeholder.DateUse')"
                ></VueDatePicker>
                <!-- <input type="date" placeholder="YYYY.MM.DD"> -->
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('SLEEPINGROOM.labels.UsageTime') }} <span>*</span></label>
                <select v-model="start_time" @change="onChange">
                  <option value="" disabled>
                    {{ $t('SLEEPINGROOM.placeholder.UsageTime') }}
                  </option>
                  <option v-for="start_time in startTimeData" :key="start_time" :value="start_time">
                    {{ start_time }}
                  </option>
                </select>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('SLEEPINGROOM.labels.TotalUsageTime') }} <span>*</span></label>
                <select
                  v-model="usage_time"
                  :disabled="!start_time"
                  @change="onChange"
                  :style="{ cursor: !start_time ? 'default' : 'pointer' }"
                >
                  <option value="" disabled>
                    {{ $t('SLEEPINGROOM.placeholder.TotalUsageTime') }}
                  </option>
                  <option
                    v-for="usage_time in usageTimeData"
                    :key="usage_time.value"
                    :value="usage_time.value"
                  >
                    {{ usage_time.text }}
                  </option>
                </select>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('SLEEPINGROOM.labels.seatnumber') }} <span>*</span></label>
                <select
                  v-model="seatNumber"
                  :disabled="!(start_time && usage_time && reservation_date)"
                  :style="{
                    cursor: !(start_time && usage_time && reservation_date) ? 'default' : 'pointer'
                  }"
                >
                  <option value="" disabled>
                    {{ $t('SLEEPINGROOM.placeholder.seatnumber') }}
                  </option>
                  <option v-for="seat in seatListOptions" :key="seat" :value="seat.seat">
                    {{ seat.display_id }}
                  </option>
                </select>
                <!-- <input type="text" :readonly="true" v-model="seat"
                                    :placeholder="$t('SLEEPINGROOM.placeholder.seatnumber')"> -->
              </div>
            </div>
          </div>
          <div class="form_input_check big-check mt-16 checkbox-align">
            <label>
              <input type="checkbox" ref="checkbox" value="check" />
              <span></span>
            </label>
            <span
              class="checkbox-align-txt"
              @click="openTermsBox"
              v-html="$t('SLEEPINGROOM.labels.consentText')"
            ></span>
          </div>
          <!-- <div class="form_input_check big-check mt-16">
                        <label>
                            <input type="checkbox" ref="checkbox" value="check" />
                            <span>{{ $t('SLEEPINGROOM.labels.consentText') }}</span>
                        </label>
                    </div> -->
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
                <label>{{ $t('SLEEPINGROOM.labels.name') }}</label>
                <p>{{ srReservationData.name }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('SLEEPINGROOM.labels.tenantCompany') }}</label>
                <p>{{ srReservationData.company_name }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('SLEEPINGROOM.labels.email') }}</label>
                <p>
                  <a>{{ email }}</a>
                </p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('SLEEPINGROOM.labels.contact') }}</label>
                <p>
                  <a>{{ mobile }}</a>
                </p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('SLEEPINGROOM.labels.DateUse') }}</label>
                <p>{{ reservation_date }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('SLEEPINGROOM.labels.UsageTime') }}</label>
                <p>{{ start_time }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('SLEEPINGROOM.labels.TotalUsageTime') }}</label>
                <span style="margin: 5px" v-if="Number(usage_time.toString().split('.')[0]) != 0"
                  >{{ usage_time.toString().split('.')[0] }}
                  {{ $t('SLEEPINGROOM.labels.hour') }}</span
                >
                <span v-if="Number(usage_time.toString().split('.')[1])">
                  {{ Number(usage_time.toString().split('.')[1]) === 5 ? 30 : 0 }}
                  {{ $t('SLEEPINGROOM.labels.mintue') }}</span
                >
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('SLEEPINGROOM.labels.seatnumber') }}</label>
                <p>{{ seatDisplayNumber }}</p>
              </div>
            </div>
          </div>
          <div class="btn-group mt-60">
            <button type="button" @click="isftConfirm = false" class="btn outline outline-red">
              {{ $t('SLEEPINGROOM.beforeBtn') }}
            </button>
            <button type="button" @click="requestForReservation" class="btn">
              {{ $t('SLEEPINGROOM.reservationBtn') }}
            </button>
          </div>
        </div>
        <!-------------------Confirm Sleeping Room Reservation end------------->
      </div>
    </div>

    <ImageLightBox :isOpen="isModalMap" @close="isModalMap = false">
      <div class="container">
        <div class="locationImage text-center">
          <img v-if="gender === 'Male'" src="@/assets/images/refresh_map_male.png" />
          <img v-if="gender === 'Female'" src="@/assets/images/refresh_map_female.png" />
        </div>
      </div>
    </ImageLightBox>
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
      @confirm="$router.push({ name: 'TenantServiceHome' })"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.cancelReservationTitle') }}</h5>
      <p>{{ $t('CONFIRMATIONMODAL.cancelReservationDescription') }}</p>
    </ConfirmationModal>
    <TermsUseModal :isOpen="isTermOpen" @close="isTermOpen = false">
      <span v-html="$t('SLEEPINGROOM.termsUse')"></span>
    </TermsUseModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import SleepingRoomReservationService from '../../../services/API/SleepingRoomReservationService'
import validateSleepingRoomReservation from '../../../validations/validateSleepingRoomReservation'
import SimpleModal from '@/components/SimpleModal.vue'
import ImageLightBox from '@/components/ImageLightBox.vue'
import TermsUseModal from '@/components/TermsUseModal.vue'
import ConfirmationModal from '../../../components/ConfimationModal.vue'
import BannerImage from '@/assets/images/amenities-banner.jpg'
import AuthenticationService from '../../../services/API/AuthenticationSevice'
import { store } from '@/store/index'
import moment from 'moment'

export default {
  name: 'SleepingRoomReservation',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal,
    ConfirmationModal,
    ImageLightBox,
    TermsUseModal
  },

  watch: {
    // reservation_date(val) {
    //     if(val) {
    //         this.seatAvalabilityList({ date: val.split('T')[0]})
    //         this.onChange()
    //     }

    // },
    getLangId() {
      this.startTimeList()
      this.usageTimeList()
      this.updateProfileData()
    }
  },

  data() {
    return {
      isTermOpen: false,
      banner: BannerImage,
      gender: localStorage.getItem('gender') === 'f' ? 'Female' : 'Male',
      validationIds: '',
      requestStatus: false,
      isModalMap: false,
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'tenantService',
          navigate: 'TenantServiceHome',
          isChild: 'Home'
        },
        {
          name: 'amenity',
          navigate: 'AmenitiesHome',
          isChild: 'SleepingRoomReservation'
        }
      ],
      loading1: true,
      startTimeData: [],
      usageTimeData: [],
      seatAvalabilityData: [],
      isftConfirm: false,
      name: '',
      tnc: '',
      company_name: '',
      email: localStorage.getItem('email'),
      mobile: localStorage.getItem('mobile'),
      reservation_date: '',
      start_time: '',
      usage_time: '',
      seatNumber: '',
      seatDisplayNumber: '',
      formData: new FormData(),
      errorMsg: '',
      errorTitle: '',
      isOpen: false,
      isConfirm: false,
      seatListOptions: [],
      srReservationData: {
        name: '',
        company_name: '',
        gender: ''
      },
      is_seat_reserved: false,
      resSeatsData: []
    }
  },

  computed: {
    minDate() {
      // get today's date and format it as yyyy-mm-dd
      const today = new Date().toISOString().split('T')[0]
      return today
    },
    getLangId() {
      return store.getLangId
    },
    endTime() {
      if (this.start_time.split(':')[1] === '30' && !Number.isInteger(Number(this.usage_time))) {
        return (
          Number(this.usage_time.toString().split('.')[0]) +
          1 +
          Number(this.start_time.split(':')[0]) +
          ':' +
          '00'
        )
      } else if (
        this.start_time.split(':')[1] === '30' &&
        Number.isInteger(Number(this.usage_time))
      ) {
        return (
          Number(this.usage_time.toString().split('.')[0]) +
          Number(this.start_time.split(':')[0]) +
          ':' +
          '30'
        )
      } else if (
        this.start_time.split(':')[1] === '00' &&
        !Number.isInteger(Number(this.usage_time))
      ) {
        return (
          Number(this.usage_time.toString().split('.')[0]) +
          Number(this.start_time.split(':')[0]) +
          ':' +
          '30'
        )
      } else if (
        this.start_time.split(':')[1] === '00' &&
        Number.isInteger(Number(this.usage_time))
      ) {
        return (
          Number(this.usage_time.toString().split('.')[0]) +
          Number(this.start_time.split(':')[0]) +
          ':' +
          '00'
        )
      } else {
        return 0
      }
    },
    timeFrame() {
      let frame = []
      let currentTime = this.start_time
      // this.seatAvalabilityData.map(el => {
      //     if(el?.slot.toString().split('-')[0] === this.start_time.toString() || el?.slot.toString().split('-')[1] === this.endTime.toString() )
      //         frame.push(el.slot)
      // })
      // 9:30 - 10:30 [9:30:00, 10:00:00, 10:30:00, 11:00:00]
      while (Number(currentTime.split(':')[0]) <= Number(this.endTime.split(':')[0])) {
        if (Number(currentTime.split(':')[0]) === Number(this.endTime.split(':')[0])) {
          if (Number(currentTime.split(':')[1]) > Number(this.endTime.split(':')[1])) {
            break
          } else if (Number(currentTime.split(':')[1]) === Number(this.endTime.split(':')[1])) {
            if (currentTime.split(':')[0].toString().length < 2) {
              frame.push('0' + currentTime)
            } else {
              frame.push(currentTime)
            }
            if (Number(currentTime.split(':')[1])) {
              currentTime = Number(currentTime.split(':')[0]) + 1 + ':' + '00'
            } else {
              currentTime = Number(currentTime.split(':')[0]) + ':' + '30'
            }
          } else {
            if (currentTime.split(':')[0].toString().length < 2) {
              frame.push('0' + currentTime)
            } else {
              frame.push(currentTime)
            }
            if (Number(currentTime.split(':')[1])) {
              currentTime = Number(currentTime.split(':')[0]) + 1 + ':' + '00'
            } else {
              currentTime = Number(currentTime.split(':')[0]) + ':' + '30'
            }
          }
        } else {
          if (currentTime.split(':')[0].toString().length < 2) {
            frame.push('0' + currentTime)
          } else {
            frame.push(currentTime)
          }
          if (Number(currentTime.split(':')[1])) {
            currentTime = Number(currentTime.split(':')[0]) + 1 + ':' + '00'
          } else {
            currentTime = Number(currentTime.split(':')[0]) + ':' + '30'
          }
        }
      }

      return frame
    }
  },

  created() {
    this.sleepingRoomReservationService = new SleepingRoomReservationService()
    this.AuthenticationService = new AuthenticationService()
    this.seatAvalabilityList({ date: moment().format('YYYY-MM-DD') })
    this.updateProfileData(), this.startTimeList()
    // this.usageTimeList()
    this.reservation_date = new Date()
    this.reservation_date = this.formatDateToYYYYMMDD(this.reservation_date)
  },

  methods: {
    handleSeatSelection(selectedSeatData) {
      if (selectedSeatData) {
        // 좌석 객체가 전달된 경우 (좌석 선택 시)
        const message = `좌석 선택됨: ${JSON.stringify(selectedSeatData, null, 2)}`
        console.log(message)
        const filteredSeats = this.resSeatsData.filter((item) => item.seat == selectedSeatData.id)
        let temporaryTimes
        if (selectedSeatData.id > 16) {
          temporaryTimes = [
            { id: '09:00', time: '9:00', status: false, period: 'am' },
            { id: '10:00', time: '10:00', status: false, period: 'am' },
            { id: '11:00', time: '11:00', status: false, period: 'am' },
            { id: '12:00', time: '12:00', status: false, period: 'pm' },
            { id: '13:00', time: '1:00', status: false, period: 'pm' },
            { id: '14:00', time: '2:00', status: false, period: 'pm' },
            { id: '15:00', time: '3:00', status: false, period: 'pm' },
            { id: '16:00', time: '4:00', status: false, period: 'pm' },
            { id: '17:00', time: '5:00', status: false, period: 'pm' }
          ]
        } else {
          temporaryTimes = [
            { id: '09:00', time: '9:00', status: false, period: 'am' },
            { id: '09:30', time: '9:30', status: false, period: 'am' },
            { id: '10:00', time: '10:00', status: false, period: 'am' },
            { id: '10:30', time: '10:30', status: false, period: 'am' },
            { id: '11:00', time: '11:00', status: false, period: 'am' },
            { id: '11:30', time: '11:30', status: false, period: 'am' },
            { id: '12:00', time: '12:00', status: false, period: 'pm' },
            { id: '12:30', time: '12:30', status: false, period: 'pm' },
            { id: '13:00', time: '1:00', status: false, period: 'pm' },
            { id: '13:30', time: '1:30', status: false, period: 'pm' },
            { id: '14:00', time: '2:00', status: false, period: 'pm' },
            { id: '14:30', time: '2:30', status: false, period: 'pm' },
            { id: '15:00', time: '3:00', status: false, period: 'pm' },
            { id: '15:30', time: '3:30', status: false, period: 'pm' },
            { id: '16:00', time: '4:00', status: false, period: 'pm' },
            { id: '16:30', time: '4:30', status: false, period: 'pm' },
            { id: '17:00', time: '5:00', status: false, period: 'pm' },
            { id: '17:30', time: '5:30', status: false, period: 'pm' }
          ]
        }

        const newSampleTimes = temporaryTimes.map((item) => {
          const foundEntry = filteredSeats.find((etem) => etem.slot == item.id)
          item.status = foundEntry?.available ?? false
          return item
        })
        this.sampleTimes = newSampleTimes
        this.timeSelectionCompKey++ // 키 갱신해서 리로드
        console.log('sampleTimes', this.sampleTimes)
      } else {
        // null이 전달된 경우 (선택 해제 시)
        console.log('좌석 선택이 해제되었습니다.')
      }
    },
    handleTimeSelection(selectedSlotsArray) {
      if (selectedSlotsArray && selectedSlotsArray.length > 0) {
        console.log('선택된 시간 슬롯들:', selectedSlotsArray)
        if (selectedSlotsArray.length === 1) {
          console.log(`시간 선택됨: ${selectedSlotsArray[0].time}`)
        } else {
          // length === 2
          console.log(`시간 선택됨: ${selectedSlotsArray[0].time} 및 ${selectedSlotsArray[1].time}`)
        }
      } else {
        console.log('시간 선택이 해제되었습니다.')
      }
    },
    openTermsBox(event) {
      if (event.target.tagName.toLowerCase() === 'u') {
        this.isTermOpen = true
      }
    },
    formatDateToYYYYMMDD(date) {
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0') // Month is zero-based, so we add 1
      const day = String(date.getDate()).padStart(2, '0')

      return `${year}-${month}-${day}`
    },
    formatContactNumber() {
      // Assuming you want the format (XXX) XXX-XXXX for a US phone number
      const phoneNumber = this.mobile.replace(/\D/g, '') // Remove any non-numeric characters
      const formattedPhoneNumber = phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      this.mobile = formattedPhoneNumber
      return formattedPhoneNumber
    },
    // selectSeat(seat, index) {
    //     try {
    //         this.seatAvalabilityData?.forEach((el, index) => {

    //             const existIndex = el.seats.findIndex(el => el.isActive === true)
    //             if (existIndex !== -1 && index !== -1) {
    //                 this.seatAvalabilityData[index].seats[existIndex].isActive = false;
    //             }
    //         })
    //         const seatIndex = this.seatAvalabilityData[index]?.seats.findIndex(el => el.number === seat?.number);
    //         this.seatAvalabilityData[index].seats[seatIndex].isActive = !this.seatAvalabilityData[index].seats[seatIndex].isActive;
    //         this.seat = seat.number;
    //     } catch (err) {
    //         console.log(err)
    //     }

    // },
    async onChange() {
      this.seatNumber = ''
      this.seatDisplayNumber = ''
      //   this.usageTimeList()
      console.log('dhddhd')
      if (this.start_time && this.usage_time) {
        const data = {
          date: this.reservation_date,
          start_time: this.start_time,
          usage_time: this.usage_time
        }
        console.log('data===>>>>', data)
        this.getAvailableSeat(data)
      }
    },

    async validateSleepingRoomForm() {
      let vcheckData = {
        seat: this.seatNumber,
        email: this.email,
        mobile: this.mobile,
        reservation_date: this.reservation_date,
        start_time: this.start_time,
        usage_time: this.usage_time
      }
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
          //this.reservation_date=this.reservation_date.split('T')[0]
          //this.$store.dispatch({
          //    type: 'TenantService/setReservationExecutiveFormData',
          //value: this.executiveLoungeForm
          //})
          //this.$router.push({ name: 'ConfirmSleepingRoomReservation' })
          // <div :class="start_time !== slots.slot.split(':')[0] + ':' + slots.slot.split(':')[1] ? 'fixed-time fr-bor': 'fixed-time fr-bor hoverSelected'"><span v-if="slots.slot.split(':')?.length > 1"> {{ slots.slot.split(':')[0] + ':' + slots.slot.split(':')[1] }}</span> <span v-else> {{ $t(`SLEEPINGROOM.${slots.slot}`) }}</span></div>
          // <div :class="start_time !== slots.slot.split(':')[0] + ':' + slots.slot.split(':')[1] || !seat.available ? 'reservee-width fr-bor': 'reservee-width fr-bor hoverSelected'" v-for="seat in slots.seats" :key="seat.number">
        }
      } catch (err) {
        console.log(err)
      }
    },

    async startTimeList() {
      try {
        this.sleepingRoomReservationService.getStartTimeList().then((res) => {
          this.startTimeData = res.data.schedule
          const indexToDelete = this.startTimeData.indexOf('18:00')
          if (indexToDelete !== -1) this.startTimeData.splice(indexToDelete, 1)
        })
      } catch (err) {
        console.log(err)
      }
    },

    async usageTimeList() {
      try {
        const data = {
          reservation_date: this.reservation_date,
          start_time: this.start_time
        }
        this.sleepingRoomReservationService.getUsageTimeList(data).then((res) => {
          this.usageTimeData = res.data.data
          console.log(this.usageTimeData)
        })
      } catch (err) {
        console.log(err)
      }
    },

    async getAvailableSeat(data) {
      try {
        this.sleepingRoomReservationService.avaliableSeatByTime(data).then((res) => {
          console.log('data===>>', res)
          this.seatListOptions = res.seats_data.filter((el) => el.available)
        })
      } catch (err) {
        console.log(err)
      }
    },

    async seatAvalabilityList(data) {
      try {
        this.sleepingRoomReservationService.getSeatAvailablabilityList(data).then((res) => {
          // this.seatAvalabilityData = res.data.seats_data
          this.resSeatsData = res.data.seats_data

          let fixedSeats = [...new Set(res.data.seats_data.map((el) => el.seat))].map((el) => {
            return { number: el.toString() }
          })
          let transformedData = res.data.seats_data.reduce((acc, entry) => {
            const { slot, seat, display_id, available, slot_range } = entry
            const existingSlot = acc.find((item) => item.slot === slot)
            // console.log('sss', existingSlot, acc.length , slot)
            if (existingSlot) {
              existingSlot.seats.push({
                number: seat.toString(),
                display_id: display_id,
                available: available
              })
            } else {
              acc.push({
                slot: slot,
                slot_range: slot_range,
                seats: [
                  {
                    number: seat.toString(),
                    display_id: display_id,
                    available: available
                  }
                ]
              })
            }

            return acc
          }, [])

          console.log('transformData', transformedData)

          transformedData.push({
            slot: 'Seat',
            slot_range: 'Seat',
            seats: fixedSeats
          })
          this.seatAvalabilityData = transformedData
        })
      } catch (err) {
        console.log(err)
      }
    },

    async requestForReservation() {
      try {
        let data = {
          email: this.email,
          mobile: this.mobile.replace(/\D/g, ''),
          reservation_date: this.reservation_date,
          start_time: this.start_time,
          usage_hours: this.usage_time,
          seat: this.seatNumber
        }
        this.sleepingRoomReservationService
          .sleepingRoomReservation(data)
          .then((res) => {
            this.requestStatus = true
            this.validationIds = ''
            this.isOpen = true
            this.errorTitle = res.title
            this.errorMsg = res.message || 'Something went wrong'
            window.gtag('event', 'Amenties_Sleeping_submission_form', {
              event_category: 'Amenties Sleeping Form Submission',
              event_label: 'Amenties Sleeping Form'
            })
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
            window.gtag('event', 'Amenties_Sleeping_submission_form_failed', {
              event_category: 'Amenties Sleeping Form Submission Failed',
              event_label: 'Amenties Sleeping Form'
            })
            if (error?.is_seat_reserved) {
              this.seatAvalabilityList({ date: moment().format('YYYY-MM-DD') })
              this.startTimeList()
              //   this.usageTimeList()
              this.seatNumber = ''
              this.seatDisplayNumber = ''
              this.start_time = ''
              this.usage_time = ''
              this.is_seat_reserved = true
            }
          })
      } catch (err) {
        console.log(err)
      }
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
          // this.isftConfirm = false
          // this.isOpen = false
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
            this.mobile = response['mobile']
            this.formatContactNumber()
          }
        })
      } catch (err) {
        console.log(err)
      }
    }
  }
}
</script>
