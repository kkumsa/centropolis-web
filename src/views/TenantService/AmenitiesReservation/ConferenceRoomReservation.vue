<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="conference-room-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.title') }}</h2>
        <h4>{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.subTitle') }}</h4>
      </div>
      <div
        class="gx-box"
        v-if="!isftConfirm"
        v-html="$t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.ProgramInformation')"
      ></div>
      <FullCalendar
        :options="calendarOptions"
        v-if="calendarData && Object.keys(calendarData)?.length"
        :key="key"
      >
      </FullCalendar>
      <FullCalendar
        :options="calendarOptions"
        v-if="calendarData && !Object.keys(calendarData)?.length"
      >
      </FullCalendar>
      <div class="executive-lounge-panel">
        <div class="signup-items" v-if="!isftConfirm">
          <div class="personal-cmnhead flex-heading mt-100">
            <h3>
              {{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.formTitle') }}
            </h3>
            <div class="important-star">
              <span>*</span>{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.requiredText') }}
            </div>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.name') }} </label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="crReservationData.name"
                  @input="
                    crReservationData.name = crReservationData.name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.name')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.tenantCompany')
                }}</label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="crReservationData.company_name"
                  @input="
                    crReservationData.company_name = crReservationData.company_name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="
                    $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.tenantCompany')
                  "
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label
                  >{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.email') }}
                  <span>*</span></label
                >
                <input
                  type="text"
                  v-model="email"
                  @input="
                    email = email.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.email')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label
                  >{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.contact') }}
                  <span>*</span></label
                >
                <input
                  type="text"
                  onkeypress="return /[0-9]/i.test(event.key)"
                  maxlength="11"
                  v-model="mobile"
                  @input="formatContactNumber"
                  :placeholder="
                    $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.contact')
                  "
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label
                  >{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.dateUse') }}
                  <span>*</span></label
                >
                <VueDatePicker
                  utc
                  :min-date="new Date()"
                  :enable-time-picker="false"
                  :locale="$t('lang.langId')"
                  :cancelText="$t('datePicker.cancel')"
                  :disabled-week-days="[6, 0]"
                  :clearable="false"
                  :selectText="$t('datePicker.select')"
                  v-model="reservation_date"
                  :placeholder="
                    $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.dateUse')
                  "
                >
                </VueDatePicker>
                <!-- <input type="date" placeholder="YYYY.MM.DD"> -->
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label
                  >{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.usageTime') }}
                  <span>*</span></label
                >
                <div class="col-row col-form-row time-zone">
                  <div class="col-6">
                    <select v-model="start_time">
                      <option disabled value="">
                        {{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.startTime') }}
                      </option>
                      <option
                        v-for="start_time in startTimeData"
                        :key="start_time"
                        :value="start_time"
                      >
                        {{ start_time }}
                      </option>
                    </select>
                  </div>
                  <div class="symbol-bar">~</div>
                  <div class="col-6">
                    <select
                      v-model="end_time"
                      :disabled="!start_time"
                      :style="{ cursor: start_time ? 'pointer' : 'default' }"
                    >
                      <option disabled value="">
                        {{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.endTime') }}
                      </option>
                      <option
                        v-for="end_time in startTimeData"
                        :disabled="
                          Number(end_time.split(':')[0]) <= Number(start_time.split(':')[0])
                        "
                        :key="end_time"
                        :value="end_time"
                      >
                        {{ end_time }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label
                  >{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.meetingPackage') }}
                  <span>*</span>
                  <div class="tooltip">
                    <img src="@/assets/icons/tooltip_circle.svg" />
                    <ul class="tooltiptext complaient_category">
                      <li>
                        {{
                          $t(
                            'TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.toolTipDescriptionMeetingPackageOne'
                          )
                        }}
                      </li>
                      <li>
                        {{
                          $t(
                            'TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.toolTipDescriptionMeetingPackageTwo'
                          )
                        }}
                      </li>
                      <li>
                        {{
                          $t(
                            'TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.toolTipDescriptionMeetingPackageThree'
                          )
                        }}
                      </li>
                    </ul>
                  </div>
                </label>
                <div class="col-row col-form-row time-zone">
                  <div class="col-12">
                    <select v-model="selectedPackage">
                      <option disabled value="">
                        {{
                          $t(
                            'TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.meetingPackage'
                          )
                        }}
                      </option>
                      <option
                        v-for="meeting in meetingPackageList"
                        :key="meeting.package_id"
                        :value="meeting.package_id"
                      >
                        {{ meeting.package_id ? meeting.package_name : $t(meeting.package_name) }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label
                  >{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.conferenceRoom') }}
                  <span>*</span>
                </label>
                <div class="col-row col-form-row time-zone">
                  <div class="col-12">
                    <select v-model="selectedConferenceRoom">
                      <option disabled value="">
                        {{
                          $t(
                            'TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.conferenceRoom'
                          )
                        }}
                      </option>
                      <option
                        v-for="room in conferenceRoomList"
                        :key="room.value"
                        :value="room.value"
                      >
                        {{ room.text }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-12">
              <div class="form-group">
                <label
                  >{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.equipments') }}
                  <span>*</span>
                  <div class="tooltip">
                    <img src="@/assets/icons/tooltip_circle.svg" />
                    <ul class="tooltiptext complaient_category">
                      <li>
                        {{
                          $t(
                            'TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.toolTipDescriptionParticipantsEquipments'
                          )
                        }}
                      </li>
                    </ul>
                  </div>
                </label>
                <div class="form-group">
                  <ul class="radio-list">
                    <li>
                      <label class="radio-input">
                        <input
                          type="radio"
                          v-model="isRequest"
                          name="isRequest"
                          value="request"
                          id="request"
                        />
                        <span>{{
                          $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.request')
                        }}</span>
                        <span class="checkmark"></span>
                      </label>
                    </li>
                    <li>
                      <label class="radio-input">
                        <input
                          type="radio"
                          v-model="isRequest"
                          name="isRequest"
                          value=""
                          @input="equipments = []"
                          id="no_request"
                        />
                        <span>{{
                          $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.noRequest')
                        }}</span>
                        <span class="checkmark"></span>
                      </label>
                    </li>
                  </ul>
                </div>
                <ul class="checkbox-list">
                  <li
                    class="form_input_check checkbox-align-box big-check mt-16"
                    v-for="equipment in equipmentsList"
                    :key="equipment.value"
                  >
                    <label>
                      <input
                        type="checkbox"
                        :disabled="!isRequest"
                        :checked="equipments.includes(equipment.value)"
                        ref="checkbox"
                        :value="equipment.value"
                        @change="selectEquipments(equipment.value)"
                      />
                      <span :class="!isRequest ? 'disabled' : ''">{{ equipment.text }}</span>
                    </label>
                  </li>
                </ul>
              </div>
            </div>
            <div class="col-12">
              <div class="form-group">
                <label
                  >{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.detail') }}
                  <span>*</span></label
                >
                <textarea
                  v-model="description"
                  @input="
                    description = description.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.detail')"
                ></textarea>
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
              v-html="$t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.consentText')"
              @click="openTermsBox"
            ></span>
          </div>
          <div class="btn-group mt-60">
            <button type="button" class="btn outline outline-red" @click="isConfirm = true">
              {{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.cancelBtn') }}
            </button>
            <button type="button" class="btn" @click="validateConferenceRoomForm">
              {{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.nextBtn') }}
            </button>
          </div>
        </div>

        <!-------------------Confirm Conference Room Reservation------------->
        <div class="signup-items enter-personalinform" v-if="isftConfirm">
          <div class="personal-cmnhead">
            <h3>
              {{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.formTitle') }}
            </h3>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.labels.name')
                }}</label>
                <p>{{ crReservationData.name }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.labels.tenantCompany')
                }}</label>
                <p>{{ crReservationData.company_name }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.labels.email')
                }}</label>
                <p>
                  <a>{{ email }}</a>
                </p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.labels.contact')
                }}</label>
                <p>
                  <a>{{ mobile }}</a>
                </p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.labels.dateUse')
                }}</label>
                <p>{{ reservation_date.split('T')[0] }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.labels.usageTime')
                }}</label>
                <p>{{ start_time }} ~ {{ end_time }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.labels.meetingPackage')
                }}</label>
                <p>
                  {{
                    meetingPackageList.find((el) => el.package_id === selectedPackage).package_id
                      ? meetingPackageList.find((el) => el.package_id === selectedPackage)
                          .package_name
                      : $t(
                          meetingPackageList.find((el) => el.package_id === selectedPackage)
                            .package_name
                        )
                  }}
                </p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.labels.conferenceRoom')
                }}</label>
                <p>
                  {{ conferenceRoomList.find((el) => el.value === selectedConferenceRoom).text }}
                </p>
              </div>
            </div>
            <div class="col-12">
              <div class="form-group reservation-result">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.equipments')
                }}</label>
                <span v-for="(equipment, index) in equipments" :key="equipment"
                  >{{
                    equipmentsList?.length
                      ? equipmentsList.find((el) => el.value === equipment).text
                      : equipment
                  }}
                  <span v-if="equipments?.length !== index + 1">,</span></span
                >
                <span v-if="!isRequest">{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.noRequest')
                }}</span>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.labels.detail')
                }}</label>
                <p>{{ description }}</p>
              </div>
            </div>
          </div>
          <div class="btn-group mt-60">
            <button type="button" @click="isftConfirm = false" class="btn outline outline-red">
              {{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.beforeBtn') }}
            </button>
            <button type="button" @click="requestForReservation" class="btn">
              {{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.CONFIRMPAGE.reservationBtn') }}
            </button>
          </div>
        </div>
        <!-------------------Confirm Sleeping Room Reservation end------------->
      </div>
    </div>

    <SimpleModal :isOpen="isOpen" :btnName="$t('MODAL.Check')" @close="close">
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
      <span v-html="$t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.termsUse')"></span>
    </TermsUseModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ConferenceRoomReservationService from '../../../services/API/ConferenceRoomReservationService'
import validateConferenceRoomReservation from '../../../validations/validateConferenceRoomReservation'
import SimpleModal from '@/components/SimpleModal.vue'
import TermsUseModal from '@/components/TermsUseModal.vue'
import ConfirmationModal from '../../../components/ConfimationModal.vue'
import BannerImage from '@/assets/images/amenities-banner.jpg'
import AuthenticationService from '../../../services/API/AuthenticationSevice'
import { store } from '@/store/index'
import AmenitiesService from '../../../services/API/AmenitiesService'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'

export default {
  name: 'ConferenceRoomReservation',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal,
    ConfirmationModal,
    FullCalendar,
    TermsUseModal
  },

  data() {
    return {
      key: 0,
      isTermOpen: false,
      banner: BannerImage,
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
          navigate: '',
          isChild: 'TenantServiceHome'
        }
      ],
      startTimeData: [],
      usageTimeData: [],
      seatAvalabilityData: [],
      isftConfirm: false,
      email: '',
      mobile: '',
      reservation_date: '',
      start_time: '',
      end_time: '',
      description: '',
      tnc: '',
      formData: new FormData(),
      validationIds: '',
      errorMsg: '',
      errorTitle: '',
      isOpen: false,
      btnName: '',
      isConfirm: false,
      requestStatus: false,
      selectedPackage: '',
      selectedConferenceRoom: '',
      crReservationData: {
        name: '',
        company_name: ''
      },
      meetingPackageList: [],
      conferenceRoomList: [],
      calendarOptions: {
        plugins: [dayGridPlugin, timeGridPlugin],
        headerToolbar: {
          right: ''
        },
        initialView: 'dayGridMonth',
        locale: '',
        // locale="lang == 'KO' ? 'ko' : 'en'"
        initialEvents: [],
        // editable: true,
        dayMaxEvents: true
      },
      equipments: [],
      equipmentsList: [],
      isRequest: 'request',
      calendarData: null
    }
  },
  watch: {
    getLangId(val) {
      this.updateProfileData()
      this.startTimeList()
      this.gettingMeetingPackage()
      this.gettingConferenceRoom()
      this.getEquipmentsList()
      this.getRoomSchedule()
      // this.calendarOptions = {};
      this.calendarOptions.locale = val
      if (Number(this.$route.params.id)) {
        this.getDetailbyId()
      }
    }
  },
  computed: {
    // minDate() {
    //     // get today's date and format it as yyyy-mm-dd
    //     const today = new Date();
    //     today.setDate(today.getDate() + 14);
    //     return today.toDateString();
    // },
    getLangId() {
      return store.getLangId
    }
  },

  created() {
    this.conferenceRoomReservationService = new ConferenceRoomReservationService()
    this.AmenitiesService = new AmenitiesService()
    this.AuthenticationService = new AuthenticationService()
    this.startTimeList()
    this.updateProfileData()
    this.gettingMeetingPackage()
    this.gettingConferenceRoom()
    this.getRoomSchedule()
    this.getEquipmentsList()
    this.calendarOptions.locale = this.$t('lang.langId')
    if (Number(this.$route.params.id)) {
      this.getDetailbyId()
    }
  },

  methods: {
    async getDetailbyId() {
      try {
        this.AmenitiesService.getConferencDetail({
          conference_id: this.$route.params.id
        }).then((res) => {
          console.log('res', res)
          this.crReservationData.name = res.name
          this.crReservationData.company_name = res.company_name
          this.email = res.email
          this.mobile = res.mobile
          this.equipments = res.equipments_values.map((el) => el.value)
          this.selectedPackage = res.package_id
          this.selectedConferenceRoom = res.desired_conference_hall_id
          this.description = res.description
          this.reservation_date = res.reservation_date
          this.start_time = res.usage_time.split('~')[0].trim()
          this.end_time = res.usage_time.split('~')[1].trim()
          this.formatContactNumber()
        })
      } catch (err) {
        console.log(err)
      }
    },
    selectEquipments(value) {
      try {
        if (this.equipments.includes(value)) {
          const index = this.equipments.indexOf(value)
          this.equipments.splice(index, 1)
          console.log('remove', value, index, this.equipments)
        } else {
          this.equipments.push(value)
        }
      } catch (err) {
        console.log('err', err)
      }
    },
    openTermsBox(event) {
      if (event.target.tagName.toLowerCase() === 'u') {
        this.isTermOpen = true
      }
    },
    async getRoomSchedule() {
      try {
        // this.calendarData = null
        this.calendarOptions.initialEvents = []
        this.conferenceRoomReservationService.getConferenceRoomSchedule().then((res) => {
          console.log('res===>>>', res.data.inquiry_data)
          this.calendarData = res.data.inquiry_data
          Object.entries(res.data.inquiry_data).forEach((currentValue) => {
            console.log(currentValue[1])
            currentValue[1].forEach((el) => {
              this.calendarOptions.initialEvents.push({
                title: el.conference_hall,
                start: el.reservation_date_start_time,
                end: el.reservation_date_end_time
              })
            })
          })
          this.key++
          console.log(this.calendarOptions, 'this.calendarOption...............')
        })
      } catch (err) {
        console.log(err)
      }
    },
    async getEquipmentsList() {
      try {
        this.conferenceRoomReservationService.getConferenceRoomEquipments().then((res) => {
          console.log('equipments', res.data.data)
          this.equipmentsList = res?.data.data
        })
      } catch (err) {
        console.log(err)
      }
    },
    async gettingMeetingPackage() {
      try {
        this.conferenceRoomReservationService.getMeetingConference().then((res) => {
          this.meetingPackageList = res?.data.data
          this.meetingPackageList.unshift({
            package_id: 0,
            package_name: 'MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.NoPackage'
          })
        })
      } catch (err) {
        console.log(err)
      }
    },
    async gettingConferenceRoom() {
      try {
        this.conferenceRoomReservationService.getConferenceRoom().then((res) => {
          console.log(res, 'res==>>')
          this.conferenceRoomList = res?.data.data
        })
      } catch (err) {
        console.log(err)
      }
    },
    formatContactNumber() {
      // Assuming you want the format (XXX) XXX-XXXX for a US phone number
      const phoneNumber = this.mobile.replace(/\D/g, '') // Remove any non-numeric characters
      const formattedPhoneNumber = phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      this.mobile = formattedPhoneNumber
      return formattedPhoneNumber
    },

    async validateConferenceRoomForm() {
      let vcheckData = {
        email: this.email,
        mobile: this.mobile,
        reservation_date: this.reservation_date,
        start_time: this.start_time,
        end_time: this.end_time,
        description: this.description,
        selectedPackage: this.selectedPackage,
        selectedConferenceRoom: this.selectedConferenceRoom,
        equipments: this.equipments,
        isRequest: this.isRequest
      }
      if (this.$refs.checkbox.checked) {
        this.tnc = 'checked'
        vcheckData.tnc = 'checked'
      } else {
        this.tnc = ''
        vcheckData.tnc = ''
      }
      try {
        const { isInvalid, error } = validateConferenceRoomReservation(vcheckData)
        if (isInvalid) {
          this.isOpen = true
          this.validationIds = error
          this.requestStatus = false
          this.errorMsg = ''
        } else {
          this.isftConfirm = true
        }
      } catch (err) {
        console.log(err)
      }
    },

    async startTimeList() {
      try {
        this.conferenceRoomReservationService.getStartTimeList().then((res) => {
          this.startTimeData = res.data.schedule
          console.log(this.startTimeData)
        })
      } catch (err) {
        console.log(err)
      }
    },

    async requestForReservation() {
      try {
        if (Number(this.$route.params.id)) {
          const data = {
            reservation_id: this.$route.params.id,
            email: this.email,
            mobile: this.mobile.replace(/\D/g, ''),
            reservation_date: this.reservation_date.split('T')[0],
            start_time: this.start_time,
            end_time: this.end_time,
            description: this.description,
            package_id: this.selectedPackage,
            desired_conference_hall_id: this.selectedConferenceRoom,
            equipments: this.equipments
          }
          this.conferenceRoomReservationService
            .updateConferenceRoom(data)
            .then((res) => {
              console.log(res)
              this.isOpen = true
              this.requestStatus = true
              this.validationIds = ''
              this.errorTitle = res.data.title
              this.errorMsg = res.data.message || 'Something went wrong'
              window.gtag('event', 'Amenties_Conference_update_form', {
                event_category: 'Amenties Conference Form Updation',
                event_label: 'Amenties Conference Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.isOpen = true
              this.requestStatus = false
              this.validationIds = ''
              this.errorTitle = error?.title
              this.errorMsg = error?.message
              window.gtag('event', 'Amenties_Conference_update_form_failed', {
                event_category: 'Amenties Conference Form Updation Failed',
                event_label: 'Amenties Conference Form'
              })
            })
        } else {
          const data = {
            email: this.email,
            mobile: this.mobile.replace(/\D/g, ''),
            reservation_date: this.reservation_date.split('T')[0],
            start_time: this.start_time,
            end_time: this.end_time,
            description: this.description,
            package_id: this.selectedPackage,
            desired_conference_hall_id: this.selectedConferenceRoom,
            equipments: this.equipments
          }
          this.conferenceRoomReservationService
            .conferenceRoomReservation(data)
            .then((res) => {
              console.log(res)
              this.isOpen = true
              this.requestStatus = true
              this.validationIds = ''
              this.errorTitle = res.title
              this.errorMsg = res.message || 'Something went wrong'
              window.gtag('event', 'Amenties_Conference_submission_form', {
                event_category: 'Amenties Conference Form Submission',
                event_label: 'Amenties Conference Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.isOpen = true
              this.requestStatus = false
              this.validationIds = ''
              this.errorTitle = error?.title
              this.errorMsg = error?.message
              window.gtag('event', 'Amenties_Conference_submission_form_failed', {
                event_category: 'Amenties Conference Form Submission Failed',
                event_label: 'Amenties Conference Form'
              })
            })
        }
      } catch (err) {
        console.log(err)
      }
    },

    close() {
      try {
        if (Object.keys(this.validationIds)?.length || !this.requestStatus) {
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
          const userInfo = ['name', 'company_name']
          for (const key in this.crReservationData) {
            if (userInfo.includes(key)) {
              this.crReservationData[key] = response[key]
            }
          }
          this.email = response?.email
          this.mobile = response?.mobile
          this.formatContactNumber()
        })
      } catch (err) {
        console.log(err)
      }
    }
  }
}
</script>
