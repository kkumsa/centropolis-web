<template>
  <InnerBanner :BannerImage="bannerImage" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="executive-lounge-panel cmn-main-gap" ref="titleOfReservation">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('CONFERENCE_ROOM.reservationTitle') }}</h2>
        <h4>{{ $t('CONFERENCE_ROOM.reservationSubTitle') }}</h4>
      </div>

      <div>
        <AlertMessage
          v-if="outOfTimeReservation"
          type="danger"
          :show-icon="true"
          :default-radius="2"
          ><b>{{ $t('CONFERENCE_ROOM.resevationNotAvailable') }}</b>
        </AlertMessage>
        <AlertMessage v-if="refreshRoomBanned" type="danger" :show-icon="true" :default-radius="2"
          ><b>{{ $t('CONFERENCE_ROOM.thereIsAccessLimitByNoShow') }}</b> <br />
          {{ formatMobileDate(userContext.status.refreshRoomBannedCauseDate)
          }}{{ $t('CONFERENCE_ROOM.thereIsAccessLimitByNoShowDescriptionCauseDate') }}
          {{ formatMobileDate(userContext.status.refreshRoomBannedUntil)
          }}{{ $t('CONFERENCE_ROOM.thereIsAccessLimitByNoShowDescriptionUntil') }}
        </AlertMessage>
      </div>

      <div style="margin-top: 20px">
        <ReservationGuideAccordion
          :title="$t('CONFERENCE_ROOM.reservationInformation')"
          :freeContent="customFreeRules"
          :paidContent="customPaidRules"
          :initiallyOpen="false"
        />
      </div>
      <div class="reservation-grid">
        <div class="reservation-box text-center">
          <h4>{{ $t('CONFERENCE_ROOM.selecteConferenceRoom') }}</h4>
          <div class="form-group">
            <div>
              <GalleryEmbeded
                :imageList="conferenceRoomImages"
                v-model:currentIndex="selectedConferenceRoom"
              />
            </div>
            <select v-model="selectedConferenceRoom">
              <option disabled value="0">
                {{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.conferenceRoom') }}
              </option>
              <option
                v-for="(room, index) in conferenceRoomList"
                :key="room.conference_combo_id"
                :value="index"
              >
                {{ room.room_name }}
              </option>
            </select>
          </div>
        </div>
        <div class="reservation-box text-center" :key="compKey">
          <h4>{{ $t('CONFERENCE_ROOM.viewConferenceRoomLocation') }}</h4>
          <div v-html="svgComponentFile" ref="svgComponentFile"></div>
          <!-- <br /> -->
          <div class="info-box">
            {{ $t('CONFERENCE_ROOM.titleRoomInformation') }}
            <div v-if="selectedConferenceRoomCapacity">
              {{ $t('CONFERENCE_ROOM.avaiableCapacity') }}: {{ selectedConferenceRoomCapacity }}
            </div>
            <div v-if="selectedConferenceRoomPrice">
              {{ $t('CONFERENCE_ROOM.avaiablePrice') }}: {{ selectedConferenceRoomPrice }}
            </div>
          </div>
        </div>
      </div>

      <div class="reservation-grid">
        <div class="reservation-box">
          <DateSelectionConferece
            :key="dateSelectionCompKey"
            :startDateSelected="startDate"
            :endDateSelected="endDate"
            :current-lang="currentLang"
            @date-selected="handleDateSelection"
          />
        </div>
        <div class="reservation-box">
          <TimeSelectionConference
            :key="timeSelectionCompKey"
            :time-slots="timeSlotData"
            :time-selected="selectedTimes"
            :current-lang="currentLang"
            @time-selected="handleTimeSelection"
          />
          <div class="info-box">
            <span
              >{{ $t('CONFERENCE_ROOM.availableFreeReservationHours') }}: <b>{{ free_hours }}</b
              >{{ $t('CONFERENCE_ROOM.labels.hours') }}</span
            >
            <ul class="checkbox-list">
              <li class="form_input_check checkbox-align-box big-check mt-0">
                <label>
                  <input type="checkbox" :checked="use_free_hours" :value="use_free_hours" />
                  <span>&nbsp;{{ $t('CONFERENCE_ROOM.useFreeReservationHours') }}</span>
                </label>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="reservation-grid grid-box">
        {{ $t('CONFERENCE_ROOM.titleEquipments') }}
        <ul class="checkbox-list">
          <li
            class="form_input_check checkbox-align-box big-check mt-16"
            v-for="equipment in conferenceEquipmentsList"
            :key="equipment"
          >
            <label>
              <input
                type="checkbox"
                :checked="equipments.includes(equipment)"
                ref="checkbox"
                :value="equipment"
                @change="selectEquipments(equipment)"
              />
              <span>{{ getEquipmentDisplayName(equipment) }}</span>
            </label>
          </li>
        </ul>
      </div>

      <div class="reservation-grid grid-box">
        {{ $t('CONFERENCE_ROOM.titleAttendees') }}
        <div>
          <Multiselect
            style="height: 52px"
            mode="tags"
            :close-on-select="true"
            v-model="employees"
            :placeholder="dynamicPlaceholder"
            :options="employeesList"
          ></Multiselect>
          <!-- class="custom-multiselect" -->
          <div v-if="employees && employees.length > 0" class="selected-tags-container">
            <div v-for="(employee, index) in employees" :key="index" class="selected-tag">
              {{ showEmployeeName(employee) }}
              <span @click="removeEmployee(index)">×</span>
            </div>
          </div>
        </div>
      </div>

      <!-------------------예약정보------------->
      <div style="margin-top: 50px">
        <div class="signup-items" v-if="!isftConfirm">
          <div class="personal-cmnhead flex-heading">
            <h3>{{ $t('CONFERENCE_ROOM.formTitle') }}</h3>
            <div class="important-star">
              <span>*</span> {{ $t('CONFERENCE_ROOM.requiredText') }}
            </div>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.tenantCompany')
                }}</label>
                <input type="text" :readonly="true" v-model="userContext.profile.company_name" />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.name') }}</label>
                <input type="text" :readonly="true" v-model="userContext.profile.name" />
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
                <label>{{ $t('CONFERENCE_ROOM.labels.roomNumber') }} <span>*</span></label>

                <input
                  type="text"
                  :readonly="true"
                  maxlength="2"
                  v-model="selectedConferenceRoomLabel"
                  :placeholder="$t('CONFERENCE_ROOM.placeholder.roomNumber')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CONFERENCE_ROOM.labels.DateUse') }} <span>*</span></label>
                <div style="display: flex; gap: 10px">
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
                    v-model="startDate"
                    :disabled-week-days="[6, 0]"
                    :placeholder="$t('CONFERENCE_ROOM.placeholder.UsageStartDate')"
                  ></VueDatePicker>
                  ~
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
                    v-model="endDate"
                    :disabled-week-days="[6, 0]"
                    :placeholder="$t('CONFERENCE_ROOM.placeholder.UsageEndDate')"
                  ></VueDatePicker>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CONFERENCE_ROOM.labels.UsageTime') }} <span>*</span></label>
                <div style="display: flex; gap: 10px">
                  <select v-model="startTime" disabled>
                    <option value="" disabled>
                      {{ $t('CONFERENCE_ROOM.placeholder.UsageStartTime') }}
                    </option>
                    <option v-for="time in startTimeData" :key="time.id" :value="time.id">
                      {{ isAmOrPm(time.period) }} {{ time.time }}
                    </option>
                  </select>
                  ~
                  <select v-if="isPaid" v-model="endTime" disabled>
                    <option value="" disabled>
                      {{ $t('CONFERENCE_ROOM.placeholder.UsageEndTime') }}
                    </option>
                    <option :value="endTime">
                      {{ getEndTimeForPaid(endTime) }}
                    </option>
                  </select>
                  <select v-else v-model="endTime" disabled>
                    <option value="" disabled>
                      {{ $t('CONFERENCE_ROOM.placeholder.UsageEndTime') }}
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
                <label>{{ $t('CONFERENCE_ROOM.labels.detail') }} <span>*</span></label>
                <input
                  type="text"
                  v-model="detail"
                  @change="getConferenceRoomCalc()"
                  :placeholder="$t('CONFERENCE_ROOM.placeholder.detail')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CONFERENCE_ROOM.labels.attendees') }} <span>*</span></label>
                <div class="input-wrapper">
                  <input
                    ref="attendeesInput"
                    type="text"
                    onkeypress="return /[0-9]/i.test(event.key)"
                    @focus="selectAllText"
                    v-model="attendees"
                    :placeholder="$t('CONFERENCE_ROOM.placeholder.attendees')"
                  />
                  <span class="unit">{{ $t('CONFERENCE_ROOM.labels.attendeeUnit') }}</span>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CONFERENCE_ROOM.labels.paymentMethod') }} <span>*</span></label>
                <select v-model="selectedPaymentMethod" @change="getConferenceRoomCalc()">
                  <option disabled value="">
                    {{ $t('CONFERENCE_ROOM.placeholder.paymentMethod') }}
                  </option>
                  <option
                    v-for="payment in paymentMethodList"
                    :key="payment.value"
                    :value="payment.value"
                  >
                    {{ payment.text }}
                  </option>
                </select>
              </div>
            </div>
            <div class="col-12">
              <div class="form-group">
                <label
                  >{{ $t('CONFERENCE_ROOM.labels.paymentMethod') }}
                  <span>(*표시 정보를 다 채우세요)</span></label
                >
                <table class="styled-table" v-if="calcItems">
                  <thead>
                    <tr>
                      <th>항목</th>
                      <th>가격</th>
                      <th>항목 합계</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="item in calcItems?.items" :key="item">
                      <td>{{ item.item }}</td>
                      <td>{{ item.expression }}</td>
                      <td>{{ item.subtotal }}</td>
                    </tr>
                    <tr class="total-row">
                      <td>합계</td>
                      <td></td>
                      <td>{{ calcItems?.total }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="form_input_check big-check mt-16 checkbox-align">
            <label>
              <input type="checkbox" ref="checkbox" v-model="isChecked" />
              <span
                class="checkbox-align-txt"
                v-html="$t('CONFERENCE_ROOM.labels.consentText')"
              ></span>
            </label>
            &nbsp;&nbsp;
            <span class="checkbox-align-txt" @click="openTermsBox"
              >{{ $t('CONFERENCE_ROOM.labels.consentTextMore') }} &nbsp;&nbsp;></span
            >
          </div>

          <div class="btn-group mt-60">
            <button type="button" class="btn outline outline-red" @click="isConfirm = true">
              {{ $t('CONFERENCE_ROOM.cancelBtn') }}
            </button>
            <button type="button" class="btn" @click="validateConferenceRoomForm">
              {{ $t('CONFERENCE_ROOM.nextBtn') }}
            </button>
          </div>
        </div>

        <!-------------------예약정보확인------------->
        <div class="signup-items enter-personalinform" v-if="isftConfirm">
          <div class="personal-cmnhead flex-heading">
            <h3>{{ $t('CONFERENCE_ROOM.formTitle') }}</h3>
            <div class="important-star">
              <span>*</span> {{ $t('CONFERENCE_ROOM.requiredText') }}
            </div>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group">
                <label>{{
                  $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.tenantCompany')
                }}</label>
                <p>{{ userContext.profile.company_name }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.name') }} </label>
                <p>{{ userContext.profile.name }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label
                  >{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.email') }}
                  <span>*</span></label
                >
                {{ email }}
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label
                  >{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.labels.contact') }}
                  <span>*</span></label
                >
                {{ mobile }}
              </div>
            </div>

            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CONFERENCE_ROOM.labels.roomNumber') }} <span>*</span></label>
                {{ selectedConferenceRoomLabel }}
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CONFERENCE_ROOM.labels.DateUse') }} <span>*</span></label>
                {{ startDate }} ~ {{ endDate }}
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CONFERENCE_ROOM.labels.UsageTime') }} <span>*</span></label>
                {{ startTime }} ~ {{ endTime }}
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CONFERENCE_ROOM.labels.detail') }} <span>*</span></label>
                {{ detail }}
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CONFERENCE_ROOM.labels.attendees') }} <span>*</span></label>
                {{ attendees }}
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CONFERENCE_ROOM.labels.paymentMethod') }} <span>*</span></label>
                {{ payment_method }}
              </div>
            </div>
          </div>

          <table class="styled-table" v-if="calcItems">
            <thead>
              <tr>
                <th>항목</th>
                <th>가격</th>
                <th>항목 합계</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in calcItems?.items" :key="item">
                <td>{{ item.item }}</td>
                <td>{{ item.expression }}</td>
                <td>{{ item.subtotal }}</td>
              </tr>
              <tr class="total-row">
                <td>합계</td>
                <td></td>
                <td>{{ calcItems?.total }}</td>
              </tr>
            </tbody>
          </table>

          <div class="btn-group mt-60">
            <button type="button" @click="isftConfirm = false" class="btn outline outline-red">
              {{ $t('CONFERENCE_ROOM.beforeBtn') }}
            </button>
            <button
              v-if="reservationId > 0"
              type="button"
              @click="requestForReservation"
              class="btn"
            >
              {{ $t('CONFERENCE_ROOM.editBtn') }}
            </button>
            <button v-else type="button" @click="requestForReservation" class="btn">
              {{ $t('CONFERENCE_ROOM.reservationBtn') }}
            </button>
          </div>
        </div>
        <!-------------------Confirm Refresh Room Reservation end------------->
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
      :confirmBtn="$t('CONFERENCE_ROOM.btnToMypage')"
      :cancelBtn="$t('CONFERENCE_ROOM.btnClose')"
      @confirm="
        $router.push({ name: 'AmenityReservationHistory', query: { tab: 'conferenceRoom' } })
      "
      @close="isSuccessConfirm = false"
    >
      <h5 v-if="!isEditMode">{{ $t('CONFERENCE_ROOM.successMessageTitle') }}</h5>
      <h5 v-else>{{ $t('CONFERENCE_ROOM.successEditMessageTitle') }}</h5>
      <p>{{ $t('CONFERENCE_ROOM.successMessageDescription') }}</p>
    </ReservationSuccessModal>

    <TermsOfUseModal
      :isConfirm="isTermOpen"
      :confirmBtn="'동의'"
      @confirm="agreeTerms"
      @close="isTermOpen = false"
    >
      <h4 v-html="$t('CONFERENCE_ROOM.labels.consentText')"></h4>
      <p v-html="termsOfUse"></p>
    </TermsOfUseModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import BannerImage from '@/assets/images/amenities-banner.jpg'
import Breadcrumb from '@/components/Breadcrumb.vue'
import Gallery from '@/components/Gallery.vue'
import GalleryEmbeded from '@/components/GalleryEmbeded.vue'
// 서비스 & Validation
import AuthenticationService from '@/services/API/AuthenticationSevice'
import ConferenceRoomReservationServiceV2 from '@/services/API/ConferenceRoomReservationServiceV2'
import validateConferenceRoomReservationV2 from '@/validations/validateConferenceRoomReservationV2'
import EmployeesService from '@/services/API/EmployeesService'
import TermService from '@/services/API/TermService'
import MypageService from '@/services/API/MypageService'
// 각종 모달
import SimpleModal from '@/components/SimpleModal.vue'
import ConfirmationModal from '@/components/ConfimationModal.vue'
import ReservationSuccessModal from '@/components/ConfimationModal.vue'
import TermsOfUseModal from '@/components/TermsOfUseModal.vue'
// 스토어 & moment
// import { store } from '@/store/index'
// import moment from 'moment'
// 각종 공통 컴포넌트
import ReservationGuideAccordion from '@/components/amenities/ReservationGuideAccordion.vue'
import AlertMessage from '@/components/amenities/AlertMessage.vue'
import DateSelectionConferece from '@/components/amenities/DateSelectionConferece.vue'
import SeatSelectionRefresh from '@/components/amenities/SeatSelectionRefresh.vue'
import TimeSelectionConference from '@/components/amenities/TimeSelectionConference.vue'
import Multiselect from '@vueform/multiselect'
import { timeSlotsTemplateHourlyConference } from '@/services/mockData/sleepingRoomBaseData'
import { useLanguageStore } from '@/store/languageStore'
import ConferenceRoomSvg from '@/assets/svgs/conference-room.svg?raw'
// import SvgSelector from '@/components/SvgSelector.vue'
export default {
  name: 'ConferenceRoomReservation',
  components: {
    InnerBanner,
    Breadcrumb,
    Gallery,
    GalleryEmbeded,
    SimpleModal,
    ConfirmationModal,
    ReservationSuccessModal,
    TermsOfUseModal,
    ReservationGuideAccordion,
    AlertMessage,
    DateSelectionConferece,
    SeatSelectionRefresh,
    TimeSelectionConference,
    Multiselect,
    ConferenceRoomSvg
    // SvgSelector
  },
  watch: {
    startDate(newValue) {
      // 2. startDate가 유효한 값으로 설정되면, Vue가 DOM을 업데이트할 때까지 기다립니다.
      if (newValue && this.sTime && this.eTime) {
        this.$nextTick(() => {
          // 3. DOM 업데이트 후, selectedTimes를 설정하고 TimeSelectionConference를 리렌더링합니다.
          // 이 시점에서는 fetchReservationDetail에서 가져온 start_time과 end_time이 data에 이미 할당되어 있습니다.
          this.selectedTimes = this.generateSelectedTimes(this.sTime, this.eTime)
          this.startTime = this.sTime
          this.endTime = this.eTime
          this.timeSelectionCompKey++
          this.sTime = null
          this.eTime = null
          this.getConferenceRoomCalc()
        })
      }
    },

    selectedConferenceRoom(theValue) {
      const item = this.conferenceRoomImages.find((el, index) => index === theValue)
      const etem = this.conferenceRoomList.find((el, index) => index === theValue)
      this.setActiveRoom(item?.rooms)
      this.activeRoomIds = item?.rooms
      this.selectedConferenceRoomId = etem?.conference_combo_id
      this.free_hours = etem?.free_unit
      this.attendees = etem?.capacity
      this.conferenceEquipmentsList = etem?.equipment
      this.selectedConferenceRoomCapacity = etem?.capacity ?? ''
      this.selectedConferenceRoomDescription = etem?.special_notes ?? ''
      this.selectedConferenceRoomLabel = etem?.room_name ?? ''
      this.selectedConferenceRoomPrice = etem?.price_per_hour ?? ''
      if (!this.isFirst) {
        this.startDate = ''
        this.endDate = ''
        this.startTime = ''
        this.endTime = ''
        this.selectedTimes = []
        this.dateSelectionCompKey++
        this.timeSelectionCompKey++
      } else {
        this.isFirst = false
      }
      this.getConferenceRoomCalc()
    },
    isChecked(newValue) {
      if (newValue) {
        localStorage.setItem('conference_room_reservation_isChecked', true)
      } else {
        localStorage.removeItem('conference_room_reservation_isChecked')
      }
    },
    currentLang(newValue) {
      if (newValue == 'ko') {
        this.paymentMethodList = this.paymentMethodList_ko
      } else {
        this.paymentMethodList = this.paymentMethodList_en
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
    dynamicPlaceholder() {
      const count = this.employees.length
      if (count === 0) {
        return '참석자를 선택하세요'
      } else {
        // 마지막으로 선택된 항목의 ID를 가져옵니다.
        const lastSelectedId = this.employees[count - 1]
        // ID를 이용해 원본 리스트에서 해당 직원 객체를 찾습니다.
        const lastSelectedEmployee = this.employeesList.find((emp) => emp.value === lastSelectedId)
        // 객체에서 이름을 반환하거나, 객체를 찾지 못하면 기본값 반환
        return lastSelectedEmployee ? lastSelectedEmployee.label : '참석자를 선택하세요'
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
        { name: 'amenity', navigate: 'AmenitiesHome', isChild: 'ConferenceRoomReservation' }
      ],
      isLoading: false,
      isEditMode: false, // 예약 수정 모드 여부
      isFirst: false,
      userId: localStorage.getItem('user_id') || null,
      userContext: {
        profile: {
          name: null,
          company_name: null,
          email: null,
          mobile: null
        },
        status: {
          refreshRoomBannedStatus: 'n',
          refreshRoomBannedUntil: '0000-00-00 00:00:00',
          refreshRoomBannedCauseDate: '0000-00-00',
          refreshRoomPassRemainingCredits: 0,
          refreshRoomPassChargedCredits: 0,
          refreshRoomPassLastChargedCredits: 0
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
      startTimeData: this.deepClone(timeSlotsTemplateHourlyConference),

      isftConfirm: false,
      // 사용자 정보 (API로부터 업데이트 될 수 있음)
      name: '', // updateProfileData에서 srReservationData로 업데이트. 직접 사용 여부 확인.
      tnc: '', // 이용약관 동의 여부
      company_name: '', // updateProfileData에서 srReservationData로 업데이트. 직접 사용 여부 확인.
      email: localStorage.getItem('email'),
      mobile: localStorage.getItem('mobile'),
      // 예약 정보
      reservationDate: '',
      startDate: '',
      endDate: '',
      startTime: '',
      endTime: '',
      seatNumber: '', // handleSeatSelection에서 seatSelected와 함께 업데이트.
      //   seatDisplayNumber: '',
      detail: '',
      free_hours: 0,
      use_free_hours: false,
      formData: new FormData(),

      isPaid: false,
      isConfirm: false,
      isSuccessConfirm: false,

      svgComponentFile: ConferenceRoomSvg,
      svgRoomIds: ['conf-1', 'conf-2', 'conf-3', 'vip', 'boardroom', 'meeting', 'video-conf'],
      activeRoomIds: [],
      conferenceRoomImages: [],

      conferenceRoomList: [],
      employeesList: [],
      employees: [],
      conferenceEquipmentsList: [],
      equipments_en: [],
      equipments_ko: [],
      equipments: [],
      selectedConferenceRoom: 0,
      selectedConferenceRoomId: 0,
      selectedConferenceRoomLabel: null,
      selectedConferenceRoomCapacity: null,
      selectedConferenceRoomPrice: null,
      selectedConferenceRoomDescription: null,
      paymentMethodList: [],
      paymentMethodList_ko: [
        { value: 'card', text: '카드' },
        { value: 'bank', text: '현금' }
      ],
      paymentMethodList_en: [
        { value: 'card', text: 'Card' },
        { value: 'bank', text: 'Cash' }
      ],
      selectedPaymentMethod: '',
      attendees: 0,

      calcItems: null,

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
      previewImagesRefresh: [],
      refreshRoomBanned: false,
      selectedSeat: null,
      selectedTimes: [],
      sTime: null,
      eTime: null,
      // 컴포넌트 리렌더링용 key
      dateSelectionCompKey: 1,
      timeSelectionCompKey: 1,
      compKey: 1,
      //   // 좌석 및 시간 슬롯 데이터
      //   seatDataRefresh: seatSlotsTemplateRefresh,
      // outOfTimeReservation: false, // computed & watch 로 이동
      timeSlotData: this.deepClone(timeSlotsTemplateHourlyConference), // 초기 데이터는 모두 OFF 된 30분 간격 템플릿, 선택 해제시도 동일
      isChecked: false, // 이용약관 체크박스

      ACTIVE_COLOR: '#B57762', // 활성 상태 색상
      INACTIVE_COLOR: '#E0E0E0', // 비활성 상태 색상 (다른 라운지와 동일하게)
      FONT_ACTIVE_COLOR: '#FFFFFF', // 활성 상태 색상
      FONT_INACTIVE_COLOR: '#A4A4A4', // 비활성 상태 색상 (다른 라운지와 동일하게)

      appEnv: import.meta.env.MODE // 임시
    }
  },
  async created() {
    // 서비스 초기화
    await this.initializeServices()
    // 모든 컴포넌트 초기화
    await this.initializeComponentWorkflow(this.$route.params.id)
  },
  mounted() {
    // this.setActiveRoom(['conf-1'])
    // this.compKey++
  },
  methods: {
    deepClone(obj) {
      // 깊은 복사
      return JSON.parse(JSON.stringify(obj))
    },
    /**
     * 장비의 영어 이름을 받아 현재 언어에 맞는 표시 이름을 반환합니다.
     * @param {string} equipmentEn - 영어로 된 장비 이름 (예: 'Projector')
     * @returns {string} - 현재 언어에 맞는 장비 이름
     */
    getEquipmentDisplayName(equipmentEn) {
      // 1. 현재 언어가 'kr'이 아니면, 받은 영어 이름을 그대로 반환합니다.
      //   console.log('getEquipmentDisplayName', equipmentEn, this.currentLang)
      if (this.currentLang !== 'ko') {
        return equipmentEn
      }
      // 2. 영어 이름 배열에서 현재 장비의 인덱스를 찾습니다.
      const index = this.equipments_en.indexOf(equipmentEn)
      // 3. 인덱스를 찾았고, 한국어 배열에도 해당 인덱스가 유효하면
      //    한국어 이름을 반환합니다.
      if (index !== -1 && this.equipments_ko[index]) {
        return this.equipments_ko[index]
      }
      // 4. 한국어 번역을 찾지 못하면, 안전하게 원래 영어 이름을 반환합니다.
      return equipmentEn
    },

    /**
     * 특정 회의실을 활성화하고 나머지는 비활성화하는 함수
     * @param {string | null} selectedRoomId - 활성화할 회의실의 ID
     */
    setActiveRoom(selectedRoomIds = []) {
      const self = this

      if (selectedRoomIds && selectedRoomIds.length > 0) {
        // 선택된 ID가 있을 때: 활성/비활성 처리
        self.svgRoomIds.forEach((id) => {
          const roomElement = document.getElementById(id)
          const textElement = document.getElementsByClassName(id)[0] // 텍스트 요소

          if (roomElement) {
            if (selectedRoomIds.includes(id)) {
              roomElement.setAttribute('fill', self.ACTIVE_COLOR)
              if (textElement) textElement.setAttribute('fill', self.FONT_ACTIVE_COLOR)
            } else {
              roomElement.setAttribute('fill', self.INACTIVE_COLOR)
              if (textElement) textElement.setAttribute('fill', self.FONT_INACTIVE_COLOR)
            }
          }
        })
      } else {
        // 👇 --- 수정된 부분 ---
        // 선택된 ID가 없을 때: 모든 룸을 비활성 처리
        self.svgRoomIds.forEach((id) => {
          const roomElement = document.getElementById(id)
          const textElement = document.getElementsByClassName(id)[0] // 텍스트 요소

          if (roomElement) {
            roomElement.setAttribute('fill', self.INACTIVE_COLOR)
            if (textElement) textElement.setAttribute('fill', self.FONT_INACTIVE_COLOR)
          }
        })
        // 👆 --- 수정된 부분 ---
      }
    },

    setEquipments(equipments) {
      const self = this
      self.conferenceEquipmentsList = equipments
    },

    async initializeServices() {
      this.conferenceRoomReservationServiceV2 = new ConferenceRoomReservationServiceV2()
      this.AuthenticationService = new AuthenticationService()
      this.termService = new TermService()
      this.mypageService = new MypageService()
      this.employeesService = new EmployeesService()
      await this.getConferenceRooms()
      await this.requestEmployeeList()
    },

    initializeSelection() {
      // 선택 초기화
      this.selectedSeat = null
      this.selectedTimes = []
      this.seatNumber = ''
      //   this.seatDisplayNumber = ''
      this.startDate = ''
      this.endDate = ''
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
        await Promise.all([this.fetchUserContext(), this.fetchTerms()])
        // 가져온 데이터를 바탕으로 컴포넌트의 초기 상태를 설정
        // this.initializeSeatData() // 성별 기준으로 seatMasterList 설정
        this.isChecked = localStorage.getItem('conference_room_reservation_isChecked') === 'true' // 한 번 체크를 하면 계속 유지하도록 한다.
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
        this.$router.push({ path: '/my-page/amenity-reservation-history?tab=conferenceRoom' })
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
          const profileInfo = ['name', 'company_name', 'email', 'mobile']
          for (const key in this.userContext.profile) {
            if (profileInfo.includes(key)) {
              this.userContext.profile[key] =
                key == 'mobile' ? this.formatContactNumber(response[key]) : response[key]
            }
          }
          console.log('###userContext:', this.userContext)
        })
      } catch (err) {
        console.log(err)
      }
    },

    // 모든예약현황: 오늘 날짜의 모든 좌석/시간대별 예약 가능 여부
    // async fetchCoreApiData() {
    //   const data = { date: this.currentDate }
    //   try {
    //     // await this.mypageService.getMyBanInfo().then((response) => {
    //     //   console.log('#BANINFO:', response.data)
    //     // })
    //     await this.refreshRoomReservationService.getSeatAvailabilityList(data).then((response) => {
    //       console.log('#모든예약현황:', response.data)
    //       const statusInfo = [
    //         'refreshRoomBannedStatus',
    //         'refreshRoomBannedUntil',
    //         'refreshRoomBannedCauseDate',
    //         'refreshRoomPassRemainingCredits',
    //         'refreshRoomPassChargedCredits',
    //         'refreshRoomPassLastChargedCredits'
    //       ]
    //       // 사용자 상태(No-Show 여부, 유료 이용권 개수) 설정
    //       for (const key in this.userContext.status) {
    //         if (statusInfo.includes(key)) {
    //           this.userContext.status[key] = response.data[key]
    //         }
    //       }
    //       // 예약 부도 유무 설정
    //       this.refreshRoomBanned =
    //         this.userContext.status.refreshRoomBannedStatus == 'y' ? true : false
    //       this.resSeatsData = response.data.seats_data
    //     })
    //   } catch (err) {
    //     console.log(err)
    //   }
    // },

    // 초기화 관련 메소드
    initializeCurrentTimeAndDate() {
      const now = new Date()
      this.currentDate = this.formatDateToYYYYMMDD(now)
      this.reservationDate = this.currentDate
      if (this.currentLang == 'ko') {
        this.paymentMethodList = this.paymentMethodList_ko
      } else {
        this.paymentMethodList = this.paymentMethodList_en
      }
      // now.setMinutes(now.getMinutes() + this.currentTimeWeight) // 시간 보정이 필요한 경우, 아니면 삭제
      this.currentHour = now.getHours()
      this.currentMinute = now.getMinutes()
    },

    async fetchTerms() {
      try {
        // 1. 서로 연관 없는 API 호출들을 병렬로 동시에 실행
        const [freeGuideRes, termsRes] = await Promise.all([
          this.termService.getTerm('REFRESH_GUIDE'),
          this.termService.getTerm('REFRESH_TERMS')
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
            this.termService.getPreviewImages({ kind: config.kind, slug: config.slug })
          )
        )
        // ✨ 5. 배열들을 초기화합니다.
        this.previewImagesRefresh = []

        // ✨ 6. 모든 응답을 순회하며 'kind'에 따라 적절한 배열에 데이터를 추가합니다.
        imageResponses.forEach((res, index) => {
          const config = imageConfigs[index]
          const images = res.data.list.map((src) => ({
            src,
            alt: config.alt,
            caption: config.alt
          }))

          this.previewImagesRefresh.push(...images)
        })
      } catch (err) {
        // 7. 단일 에러 처리 블록으로 모든 에러를 한 번에 처리
        console.error('약관 또는 이미지를 불러오는 중 오류가 발생했습니다:', err)
      }
    },

    initializeSeatData() {
      this.initializeSelection() // 선택 초기화
      this.keyUpdate()
    },

    // 이벤트 핸들러 및 주요 로직
    async handleDateSelection(selectedDates) {
      if (selectedDates) {
        console.log('#handleDateSelection', selectedDates.startDate, selectedDates.endDate)
        this.startDate = selectedDates.startDate
        this.endDate = selectedDates.endDate
        this.selectedTimes = []
        this.startTime = '' // Clear start time
        this.endTime = '' // Clear end time

        const tempArray = await this.getConferenceRoomReservationAvailableTimes()
        console.log('Updated tempArray:', tempArray)
        this.timeSlotData = this.transformTimeSlots(tempArray)
        this.getConferenceRoomCalc()
      } else {
        // console.log('좌석 선택이 해제되었습니다.')
        this.startDate = '' // Clear start time
        this.endDate = '' // Clear end time
        this.startTime = '' // Clear start time
        this.endTime = '' // Clear end time
        // this.timeSelectionCompKey++ // Also force re-render on deselect
      }

      this.isftConfirm = false
      this.timeSelectionCompKey++
    },

    handleTimeSelection(selectedSlotsArray) {
      // Check if the received array is valid and has content
      if (selectedSlotsArray && selectedSlotsArray.length > 0) {
        console.log('Selected time slots:', selectedSlotsArray)

        // 1. Sort the array by time to reliably find the start and end points
        const sortedSlots = selectedSlotsArray.sort((a, b) => {
          const timeA = a.id.split(':').map(Number)
          const timeB = b.id.split(':').map(Number)
          return timeA[0] * 60 + timeA[1] - (timeB[0] * 60 + timeB[1])
        })

        // 2. The start time is the ID of the first slot in the sorted array
        this.startTime = sortedSlots[0].id

        // 3. The end time is calculated from the *last* slot in the sorted array
        const lastSlot = sortedSlots[sortedSlots.length - 1]
        const [lastHours, lastMinutes] = lastSlot.id.split(':').map(Number)

        const lastSlotTime = new Date()
        lastSlotTime.setHours(lastHours, lastMinutes, 0, 0)

        // Add the duration of one slot (assuming 60 minutes) to find the end time
        const endTimeDate = new Date(lastSlotTime.getTime() + 60 * 60000)

        const endHours = String(endTimeDate.getHours()).padStart(2, '0')
        const endMinutes = String(endTimeDate.getMinutes()).padStart(2, '0')
        this.endTime = `${endHours}:${endMinutes}`

        // Calculate total duration based on the number of selected slots
        const totalDuration = sortedSlots.length * 60
        this.getConferenceRoomCalc()
        console.log(
          `#Selected Time: Start ${this.startTime}, End ${this.endTime}, ${totalDuration} minutes`
        )
      } else {
        // Handle the case where the selection is cleared
        console.log('Time selection cleared.')
        this.startTime = ''
        this.endTime = ''
        // this.timeSelectionCompKey++; // You can keep this if it's used for re-rendering
      }
      // this.isftConfirm = false; // Keep this if it's part of your component's logic
    },

    keyUpdate() {
      this.dateSelectionCompKey++
      this.timeSelectionCompKey++
    },
    devChange() {
      this.initializeSeatData()
    },
    openTermsBox() {
      this.isTermOpen = true
    },
    transformTimeSlots(sourceData = []) {
      // 1. map()을 이용해 원본 데이터를 새로운 포맷으로 변환합니다.
      const transformedData = sourceData.map((slot) => {
        // start_time에서 시간(hour)과 분(minute)을 추출합니다.
        const [hourStr, minuteStr] = slot.start_time.split(':')
        const hour = parseInt(hourStr, 10)

        // period (am/pm)와 12시간제 시간(time)을 계산합니다.
        let period = ''
        let displayHour = 0

        if (hour < 12) {
          period = 'am'
          displayHour = hour === 0 ? 12 : hour // 0시는 12시로 표시
        } else {
          period = 'pm'
          displayHour = hour === 12 ? 12 : hour - 12 // 12시는 그대로, 13시부터는 -12
        }

        // 새로운 형식의 객체를 반환합니다.
        return {
          id: slot.start_time,
          time: `${displayHour}:${minuteStr}`,
          status: slot.available,
          period: period
        }
      })

      // 2. 마지막에 end_time 역할을 하는 객체를 추가합니다.
      transformedData.push({
        id: '00:00',
        time: '12:00',
        status: false,
        period: ''
      })

      return transformedData
    },
    isAmOrPm(val) {
      // val이 "am" 또는 "pm" 문자열일 것으로 예상
      if (val === 'am' || val === '') return this.currentLang === 'ko' ? '오전' : 'AM'
      if (val === 'pm') return this.currentLang === 'ko' ? '오후' : 'AM'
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
    // formatToNumber() {
    //   // attendees 모델의 값에서 숫자가 아닌 모든 문자를 제거합니다.
    //   this.attendees = this.attendees.replace(/[^0-9]/g, '')
    // },
    selectAllText() {
      // $refs를 통해 input DOM 요소에 접근하여 select() 함수를 호출합니다.
      this.$refs.attendeesInput.select()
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

      durationInMinutes = durationValue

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

    // async gettingConferenceRoom() {
    //   try {
    //     this.conferenceRoomReservationService.getConferenceRoom().then((res) => {
    //       console.log('#rooms', res?.data.data)
    //       this.conferenceRoomList = res?.data.data
    //     })
    //   } catch (err) {
    //     console.log(err)
    //   }
    // },
    async getConferenceRooms() {
      try {
        await this.conferenceRoomReservationServiceV2.getConferenceRooms().then((res) => {
          console.log('#res', res)
          console.log('#conferenceRoomList', res?.data.conference_combos)
          console.log('#svgRoomIds', res?.data.conference_rooms)

          this.conferenceRoomList = res?.data.conference_combos
          this.svgRoomIds = res?.data.conference_rooms
          this.equipments_en = res?.data.equipment_en
          this.equipments_ko = res?.data.equipment_ko

          const placeholderRoom = {
            capacity: 0,
            conference_combo_id: 0, // 또는 null
            equipment: [],
            free_unit: 0,
            previews: [],
            price_per_hour: 0,
            room_name: this.$t(
              'TENANTSERVICEHOME.tabs.conferenceRoom.PAGE.placeholder.conferenceRoom'
            ), // 기본 텍스트
            rooms: [],
            special_notes: ''
          }

          this.conferenceRoomList.unshift(placeholderRoom)
          this.conferenceRoomImages = []
          //   this.conferenceRoomImages = [
          //     {
          //       id: 0,
          //       src: '/src/assets/images/amenities/map_conference_room_00_mobile.png', // 기본 안내 이미지
          //       rooms: [],
          //       caption: '회의실을 선택해주세요',
          //       description: 'Please select a conference room'
          //     }
          //   ]
          this.conferenceRoomList.forEach((room, index) => {
            // 3. 각 회의실에 대한 이미지 객체를 새로 만들어
            const imageObject = {
              id: index, // Gallery 인덱스를 위해 1부터 시작
              src: room.previews && room.previews.length > 0 ? room.previews[0] : '', // 첫 번째 미리보기 이미지 사용
              rooms: room.rooms,
              caption: room.room_name,
              description: room.special_notes || '' // 설명 추가
            }

            // 4. conferenceRoomImages 배열에 push 합니다.
            this.conferenceRoomImages.push(imageObject)
          })
        })
      } catch (err) {
        console.log(err)
      }
    },
    async getConferenceRoomCalc() {
      const data = {
        conference_combo_id: this.selectedConferenceRoomId,
        email: this.email,
        mobile: this.mobile,
        description: this.detail,
        attendance: this.attendees,
        use_free_hours: this.use_free_hours,
        payment_method: this.selectedPaymentMethod,
        start_date: this.startDate,
        end_date: this.endDate,
        start_time: this.startTime,
        end_time: this.endTime,
        attendance_ids: this.employees,
        equipments: this.equipments
      }
      const requiredFields = [
        data.conference_combo_id,
        data.description,
        data.attendance,
        data.start_date,
        data.end_date,
        data.attendance_ids,
        data.equipments,
        data.start_time,
        data.end_time
      ]
      if (requiredFields.some((field) => !field)) {
        this.calcItems = null
        console.log('#getConferenceRoomCalc: 필수 입력값이 누락되었습니다.', data)
        return
      }
      try {
        await this.conferenceRoomReservationServiceV2.getConferenceRoomCalc(data).then((res) => {
          this.calcItems = res.data
          console.log('#getConferenceRoomCalc: done:', this.calcItems)
        })
      } catch (err) {
        this.calcItems = null // 에러 발생 시 결과 초기화
      }
    },
    async requestEmployeeList() {
      try {
        await this.conferenceRoomReservationServiceV2.getCompanyMembers().then((res) => {
          console.log('#employeesList', res?.data.list)
          this.employeesList = res?.data.list.map((user) => {
            return {
              value: user.user_id, // value는 user_id로
              label: user.name // label은 name으로
            }
          })
        })
      } catch (err) {
        console.log(err)
      }
    },

    async getConferenceRoomReservationAvailableTimes() {
      try {
        const data = {
          original_reservation_id: this.reservationId,
          conference_combo_id: this.selectedConferenceRoomId,
          start_date: this.startDate,
          end_date: this.endDate
        }
        const res =
          await this.conferenceRoomReservationServiceV2.getConferenceRoomReservationAvailableTimes(
            data
          )
        return res?.data.time_slots || []
      } catch (err) {
        console.log(err)
        return []
      }
    },

    generateSelectedTimes(startTimeStr, endTimeStr) {
      const selectedSlots = []
      if (!startTimeStr || !endTimeStr) {
        return selectedSlots
      }

      const [startHours, startMinutes] = startTimeStr.split(':').map(Number)
      const [endHours, endMinutes] = endTimeStr.split(':').map(Number)

      let current = new Date()
      current.setHours(startHours, startMinutes, 0, 0)

      const end = new Date()
      end.setHours(endHours, endMinutes, 0, 0)

      // 시작 시간이 종료 시간보다 크거나 같으면 빈 배열 반환 (예외 처리)
      if (current.getTime() >= end.getTime()) {
        console.warn('시작 시간이 종료 시간보다 늦거나 같습니다. 시간 슬롯을 생성할 수 없습니다.')
        return selectedSlots
      }

      // 1시간 간격으로 반복하여 시간 슬롯 생성
      while (current.getTime() < end.getTime()) {
        const id = `${String(current.getHours()).padStart(2, '0')}:${String(current.getMinutes()).padStart(2, '0')}`

        const period = this.isAmOrPm(current.getHours() >= 12 ? 'pm' : 'am')

        let displayHour = current.getHours() % 12
        displayHour = displayHour === 0 ? 12 : displayHour // 0시를 12시로 표시
        const displayTime = `${displayHour}:${String(current.getMinutes()).padStart(2, '0')}`

        selectedSlots.push({
          id,
          period: this.isAmOrPm(current.getHours() >= 12 ? 'pm' : 'am'),
          status: true,
          time: `${displayHour}:${String(current.getMinutes()).padStart(2, '0')}`
        })

        // 1시간 증가
        current.setHours(current.getHours() + 1)
      }

      return selectedSlots
    },
    // async getEquipmentsList() {
    //   try {
    //     this.conferenceRoomReservationService.getConferenceRoomEquipments().then((res) => {
    //       console.log('#conferenceEquipmentsList', res?.data.data)
    //       this.conferenceEquipmentsList = res?.data.data
    //     })
    //   } catch (err) {
    //     console.log(err)
    //   }
    // },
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
    async validateConferenceRoomForm() {
      let vcheckData = {
        conference_combo_id: this.selectedConferenceRoomId,
        email: this.email,
        mobile: this.mobile,
        description: this.detail,
        attendance: this.attendees,
        use_free_hours: this.use_free_hours,
        payment_method: this.selectedPaymentMethod,
        start_date: this.startDate,
        end_date: this.endDate,
        start_time: this.startTime,
        end_time: this.endTime,
        attendance_ids: this.employees,
        equipments: this.equipments
      }
      console.log('#vcheckData', vcheckData)
      if (this.$refs.checkbox.checked) {
        this.tnc = 'checked'
        vcheckData.tnc = 'checked'
      } else {
        this.tnc = ''
        vcheckData.tnc = ''
      }
      try {
        const { isInvalid, error } = validateConferenceRoomReservationV2(vcheckData)
        console.log('#isInvalid', isInvalid)
        console.log('#error', error)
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

    async fetchReservationDetail() {
      const data = { conference_combo_reservation_id: this.reservationId }
      try {
        await this.mypageService.getConferenceRoomReservationDetail(data).then((res) => {
          console.log('###예약 정보===>>', res?.data)
          this.reservationId = res?.data.conference_combo_reservation_id
          this.selectedConferenceRoomId = res?.data.conference_combo_id
          this.email = res?.data.email
          this.mobile = res?.data.mobile
          this.detail = res?.data.description
          this.attendees = res?.data.attendance
          this.selectedPaymentMethod = res?.data.payment_method
          this.employees = res?.data.attendance_ids
          this.equipments = res?.data.equipments
          this.startDate = res?.data.start_date
          this.endDate = res?.data.end_date
          this.sTime = res?.data.start_time
          this.eTime = res?.data.end_time

          //   this.employees = res?.data.attendance_ids
          //     // 1. 각 이름(label)을 순회하며
          //     .map((label) => {
          //       // 2. employeesList에서 해당 이름을 가진 객체를 찾습니다.
          //       const employee = this.employeesList.find((emp) => emp.label === label)
          //       // 3. 객체를 찾았으면 value를 반환하고, 없으면 null을 반환합니다.
          //       return employee ? employee.value : null
          //     })
          //     // 4. 찾지 못한 null 값은 배열에서 제거합니다.
          //     .filter((value) => value !== null)
          this.isFirst = true
          this.selectedConferenceRoom =
            this.conferenceRoomList.findIndex(
              (room) => room.conference_combo_id === this.selectedConferenceRoomId
            ) + 1

          console.log(
            '#selectedConferenceRoom',
            this.selectedConferenceRoom,
            this.conferenceRoomList[this.selectedConferenceRoom]
          )
          this.dateSelectionCompKey++
        })
        // 화면에 미리 선택된 것으로 표시합니다.
        //   this.handleTimeSelection(generatedTimeSlots)

        // console.log('generatedTimeSlots===>>', generatedTimeSlots)
      } catch (err) {
        console.log(err)
      }
    },

    async requestForReservation() {
      try {
        let data = {
          conference_combo_id: this.selectedConferenceRoomId,
          email: this.email,
          mobile: this.mobile,
          description: this.detail,
          attendance: this.attendees,
          use_free_hours: this.use_free_hours,
          payment_method: this.selectedPaymentMethod,
          start_date: this.startDate,
          end_date: this.endDate,
          start_time: this.startTime,
          end_time: this.endTime,
          attendance_ids: this.employees,
          equipments: this.equipments
        }
        console.log('#data===>>', data)

        let apiCall

        if (this.reservationId > 0) {
          // 예약 ID가 있으면 (수정) reservation_id를 데이터에 추가
          data.conference_combo_reservation_id = this.reservationId
          data.use_free_hours = this.use_free_hours
          apiCall = this.mypageService.setConferenceRoomReservationUpdate(data)
        } else {
          // 예약 ID가 없으면 생성 API 호출
          data.use_free_hours = false
          apiCall = this.conferenceRoomReservationServiceV2.setConferenceRoomReservation(data)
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
                ? 'Amenties_Refresh_edit_form'
                : 'Amenties_Refresh_submission_form',
              {
                event_category:
                  this.reservationId > 0
                    ? 'Amenties Refresh Edit Form Submission'
                    : 'Amenties Refresh Form Submission',
                event_label: 'Amenties Refresh Form'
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
                ? 'Amenties_Refresh_edit_form_failed'
                : 'Amenties_Refresh_submission_form_failed',
              {
                event_category:
                  this.reservationId > 0
                    ? 'Amenties Refresh Edit Form Submission Failed'
                    : 'Amenties Refresh Form Submission Failed',
                event_label: 'Amenties Refresh Form'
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
    showEmployeeName(userId) {
      return this.employeesList.find((emp) => emp.value === userId)?.label || ''
    },
    removeEmployee(index) {
      this.employees.splice(index, 1)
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
    }
  }
}
</script>

<style scoped>
.reservation-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  width: 100%;
  align-items: stretch;
  margin-top: 20px;
  margin-bottom: 0px;
}
.grid-box {
  background: #faf9f5;
  border-radius: 2px;
  padding: 30px 24px;
  min-height: 100px;
  height: 100%;
}

.reservation-box {
  background: #faf9f5;
  border-radius: 2px;
  padding: 40px 24px;
  min-height: 100px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.reservation-box h4 {
  font-size: 1.5rem;
  margin-bottom: 10px;
}

.info-box {
  margin-top: 10px;
  padding: 30px 30px 30px 30px;
  display: flex;
  background-color: #f6f3ea;
  justify-content: space-between;
}

.input-wrapper {
  position: relative; /* 자식 요소의 position: absolute 기준이 됨 */
  width: 100%;
}

/* input 요소 스타일 */
.input-wrapper input {
  width: 100%;
  padding-right: 35px; /* '명' 텍스트가 들어갈 공간 확보 */
  box-sizing: border-box; /* padding이 너비에 영향을 주지 않도록 설정 */
}

/* '명' 텍스트 스타일 */
.unit {
  position: absolute; /* 부모 요소(.input-wrapper) 기준으로 위치 설정 */
  right: 12px; /* 오른쪽에서 12px 떨어진 위치 */
  top: 50%; /* 위에서 50% 떨어진 위치 */
  transform: translateY(-50%); /* Y축으로 -50% 이동하여 세로 중앙 정렬 */
  color: #888; /* 텍스트 색상 (선택 사항) */
  pointer-events: none; /* '명' 텍스트가 클릭되지 않도록 설정 */
}

/* 테이블 전체적인 디자인 */
.styled-table {
  width: 100%; /* 요청하신 너비 100% */
  border-collapse: collapse; /* 테두리 한 줄로 합치기 */
  margin: 5px 0px 25px 0px; /* 테이블 위아래 여백 */
  font-size: 1em;
  font-family: sans-serif; /* 깔끔한 기본 폰트 */
  min-width: 400px;
  border-radius: 1px; /* 모서리 둥글게 */
  overflow: hidden; /* 둥근 모서리 적용을 위해 */
}

/* 테이블 헤더(제목 행) 스타일 */
.styled-table thead tr {
  background-color: #b9644c; /* 세련된 헤더 배경색 */
  color: #ffffff; /* 헤더 글자 흰색 */
  text-align: left; /* 텍스트 왼쪽 정렬 */
}

/* 테이블의 모든 셀(칸) 스타일 */
.styled-table th,
.styled-table td {
  padding: 12px 15px; /* 셀 내부 여백 */
}

/* 테이블 바디(내용 행) 스타일 */
.styled-table tbody tr {
  border-bottom: 1px solid #dddddd; /* 행 사이 구분선 */
}

/* 짝수 번째 행 배경색 (줄무늬 효과) */
.styled-table tbody tr:nth-of-type(even) {
  background-color: #f6f6f6;
}

/* 마지막 행은 흰색 배경 유지 */
.styled-table tbody tr:last-of-type {
  border-bottom: 2px solid #4a5568; /* 마지막 행 강조선 */
}

/* 마우스를 올렸을 때 행 스타일 */
.styled-table tbody tr:not(.total-row):hover {
  background-color: #e1e1e1; /* 하이라이트 효과 */
}

/* 모바일 버전 */
@media (max-width: 1024px) {
  .reservation-grid {
    grid-template-columns: 1fr;
  }
  .reservation-box {
    padding: 20px 12px; /* 패딩 축소 */
    min-width: 0; /* min-width 강제 해제 */
  }
  .reservation-box h4 {
    font-size: 1.3rem;
  }
}
</style>
<style src="@vueform/multiselect/themes/default.css"></style>
<style scoped>
/*
  :deep() 선택자는 scoped style을 사용하는 컴포넌트가
  자식 컴포넌트(Multiselect)의 내부 스타일을
  수정할 수 있게 해줍니다.
*/

/* 컴포넌트 내부의 기본 태그를 숨깁니다. */
.custom-multiselect :deep(.multiselect-tag) {
  display: none !important; /* 기본 태그를 숨김 */
}

/* 검색을 위한 input 요소가 항상 공간을 차지하도록 설정 */
.custom-multiselect :deep(.multiselect-tags-search) {
  flex-grow: 1; /* 다른 태그들이 있어도 남은 공간을 모두 차지 */
  min-width: 200px; /* 최소 너비를 지정하여 플레이스홀더가 보일 공간을 확보 */
}

/* 플레이스홀더가 항상 보이도록 강제합니다. */
.custom-multiselect :deep(.multiselect-tags-search::placeholder) {
  opacity: 1;
  color: #9ca3af;
}

/* 아래는 이미지와 유사한 UI를 만들기 위한 스타일 */
.selected-tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px; /* 태그 간의 간격 */
  margin-top: 8px; /* 입력창과 태그 사이의 간격 */
}

.selected-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  background-color: #fff; /* 태그 배경색 */
  border: 1px solid silver;
  border-radius: 16px; /* 둥근 모양 */
  padding: 4px 12px;
  font-size: 14px;
  color: #333;
}

.selected-tag span {
  cursor: pointer;
  color: #777;
  font-weight: bold;
}
</style>
