<template>
  <div>
    <div class="personal-cmnhead" v-if="!isftConfirm && seatList?.length">
      <h3>{{ $t('FITNESS.FITNESS.title') }}</h3>
    </div>
    <div class="sleeping-roomreserve-boxpanel" v-if="!isftConfirm && seatList?.length">
      <div class="sleeping-roomreserve-box">
        <div class="sleeping-roomreserve-boxscroll">
          <div class="roomreserve-row" :key="key">
            <div class="roomreserve-col" v-for="seat in seatList" :key="seat.seat">
              <div class="room-tab room-notavailbale" v-if="!seat.available || seat.block">
                {{ seat.seat }}
              </div>
              <div
                v-else-if="Number(seat.seat) <= 20"
                :class="seat.isActive ? 'room-tab room-select' : 'room-tab room-availbale'"
                @click="selectSeat(seat)"
              >
                {{ seat.seat }}
              </div>
              <div
                v-else-if="Number(seat.seat) > 20"
                :class="seat.isActive ? 'room-tab locker-select' : 'room-tab locker-availbale '"
                @click="selectSeat(seat)"
              >
                {{ seat.seat }}
              </div>
            </div>
          </div>

          <div class="option-panelcolor">
            <div class="option-color room-availbale">
              <span></span>{{ $t('FITNESS.FITNESS.Available') }}
            </div>
            <div class="option-color locker-availbale">
              <span></span>{{ $t('FITNESS.FITNESS.AvailableLocker') }}
            </div>
            <div class="option-color room-select">
              <span></span>{{ $t('FITNESS.FITNESS.Select') }}
            </div>
            <div class="option-color locker-select">
              <span></span>{{ $t('FITNESS.FITNESS.SelectLocker') }}
            </div>
            <div class="option-color room-notavailbale">
              <span></span>{{ $t('FITNESS.FITNESS.Taken') }}
            </div>
          </div>
        </div>
      </div>

      <div class="border mt-60"></div>
    </div>

    <div>
      <div class="signup-items enter-personalinform" v-if="!isftConfirm">
        <div class="personal-cmnhead flex-heading">
          <h3>{{ $t('FITNESS.FITNESS.formTitle') }}</h3>
          <div class="important-star"><span>*</span>{{ $t('FITNESS.FITNESS.requiredText') }}</div>
        </div>
        <div class="col-row col-form-row">
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.FITNESS.labels.name') }} </label>
              <input
                type="text"
                :readonly="true"
                v-model="ftReservationData.name"
                :placeholder="$t('FITNESS.FITNESS.placeholder.name')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.FITNESS.labels.tenantCompany') }}</label>
              <input
                type="text"
                :readonly="true"
                v-model="ftReservationData.company_name"
                :placeholder="$t('FITNESS.FITNESS.placeholder.tenantCompany')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.FITNESS.labels.email') }} <span>*</span></label>
              <input
                type="email"
                v-model="ftReservationData.email"
                :placeholder="$t('FITNESS.FITNESS.placeholder.email')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.FITNESS.labels.contact') }} <span>*</span></label>
              <input
                type="text"
                onkeypress="return /[0-9]/i.test(event.key)"
                maxlength="11"
                @input="formatContactNumber"
                v-model="contact"
                :placeholder="$t('FITNESS.FITNESS.placeholder.contact')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.FITNESS.labels.DateUse') }}<span>*</span></label>
              <VueDatePicker
                v-model="ftReservationData.reservation_date"
                :locale="$t('lang.langId')"
                :cancelText="$t('datePicker.cancel')"
                :disabled-week-days="[6, 0]"
                :clearable="false"
                :selectText="$t('datePicker.select')"
                @update:model-value="checkSeats"
                @closed="checkSeats"
                utc
                :min-date="new Date()"
                :enable-time-picker="false"
                :placeholder="$t('FITNESS.FITNESS.placeholder.DateUse')"
              ></VueDatePicker>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.FITNESS.labels.UsageTime') }}<span>*</span></label>
              <select v-model="ftReservationData.start_time" @change="checkSeats">
                <option value="" disabled>
                  {{ $t('FITNESS.FITNESS.placeholder.UsageTime') }}
                </option>
                <option v-for="time in periodList" :key="time.value">
                  {{ time.text }}
                </option>
              </select>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.FITNESS.labels.TotalUsageTime') }}<span>*</span></label>

              <select v-model="ftReservationData.usage_hours" @change="checkSeats">
                <option value="" disabled>
                  {{ $t('FITNESS.FITNESS.placeholder.TotalUsageTime') }}
                </option>
                <option v-for="useTime in usageList" :key="useTime.value" :value="useTime.value">
                  {{ useTime.text }}
                </option>
              </select>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.FITNESS.labels.seatnumber') }}<span>*</span> </label>
              <input
                type="text"
                :readonly="true"
                v-model="ftReservationData.seat"
                :placeholder="$t('FITNESS.FITNESS.placeholder.seatnumber')"
              />
            </div>
          </div>
        </div>
        <div class="form_input_check big-check mt-16 checkbox-align">
          <label>
            <input type="checkbox" ref="checkbox" value="check" />
            <span v-html="$t('FITNESS.FITNESS.labels.consentText')"></span>
          </label>
          <span class="checkbox-align-txt" @click="isTermOpen = true"
            ><u>{{ $t('FITNESS.FITNESS.labels.reservationRules') }}</u></span
          >
        </div>
        <div class="btn-group mt-60">
          <button type="button" @click="isConfirm = true" class="btn outline outline-red">
            {{ $t('FITNESS.FITNESS.cancelBtn') }}
          </button>
          <button type="button" @click="validateftReservForm" class="btn">
            {{ $t('FITNESS.FITNESS.nextBtn') }}
          </button>
        </div>
      </div>

      <!-------------------Confirm Fitness Reservation------------->
      <div class="signup-items enter-personalinform" v-if="isftConfirm">
        <div class="personal-cmnhead">
          <h3>{{ $t('FITNESS.FITNESS.formTitle') }}</h3>
        </div>
        <div class="col-row col-form-row">
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.FITNESS.labels.name') }}</label>
              <p>{{ ftReservationData.name }}</p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.FITNESS.labels.tenantCompany') }}</label>
              <p>{{ ftReservationData.company_name }}</p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.FITNESS.labels.email') }}</label>
              <p>
                <a>{{ ftReservationData.email }}</a>
              </p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.FITNESS.labels.contact') }}</label>
              <p>
                <a>{{ ftReservationData.mobile }}</a>
              </p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.FITNESS.labels.DateUse') }}</label>
              <p>{{ ftReservationData.reservation_date.split('T')[0] }}</p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.FITNESS.labels.UsageTime') }}</label>
              <p>{{ ftReservationData.start_time }}</p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.FITNESS.labels.TotalUsageTime') }}</label>
              <span style="margin: 5px"
                >{{ ftReservationData.usage_hours.toString().split('.')[0] }}
                {{ $t('FITNESS.FITNESS.hour') }}</span
              >
              <span>
                {{ Number(ftReservationData.usage_hours.toString().split('.')[1]) === 5 ? 30 : 0 }}
                {{ $t('FITNESS.FITNESS.mintue') }}</span
              >
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.FITNESS.labels.seatnumber') }}</label>
              <p>{{ ftReservationData.seat }}</p>
            </div>
          </div>
        </div>
        <div class="btn-group mt-60">
          <button type="button" @click="isftConfirm = false" class="btn outline outline-red">
            {{ $t('FITNESS.FITNESS.beforeBtn') }}
          </button>
          <button type="button" @click="requestForReservation" class="btn">
            {{ $t('FITNESS.FITNESS.reservationBtn') }}
          </button>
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
      @confirm="$router.push({ name: 'TenantServiceHome' })"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.cancelReservationTitle') }}</h5>
      <p>{{ $t('CONFIRMATIONMODAL.cancelReservationDescription') }}</p>
    </ConfirmationModal>
    <TermsUseModal :isOpen="isTermOpen" @close="isTermOpen = false">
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
    </TermsUseModal>
  </div>
</template>

<script>
import AmenitiesService from '../../../services/API/AmenitiesService'
import ConfirmationModal from '../../../components/ConfimationModal.vue'
import SimpleModal from '../../../components/SimpleModal.vue'
import TermsUseModal from '../../../components/TermsUseModal.vue'
import validateFitnessReservation from '../../../validations/validateFitnessReservation'
import AuthenticationService from '../../../services/API/AuthenticationSevice'
import { store } from '@/store/index'
export default {
  name: 'ConfirmFitnessReservation',
  components: {
    ConfirmationModal,
    SimpleModal,
    TermsUseModal
  },
  watch: {
    getLangId() {
      this.updateProfileData()
      this.getFitSchedule()
      this.getFitUsageTime()
    }
  },
  data() {
    return {
      isTermOpen: false,
      key: 1,
      errorMsg: '',
      errorTitle: '',
      validationIds: '',
      requestStatus: '',
      isOpen: false,
      isConfirm: false,
      isAgree: '',
      periodList: [],
      usageList: [],
      seatList: [],
      isftConfirm: false,
      seats: [],
      contact: '',
      ftReservationData: {
        name: '',
        company_name: '',
        email: '',
        mobile: '',
        usage_hours: '',
        start_time: '',
        reservation_date: '',
        seat: ''
      }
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
    }
  },
  methods: {
    formatContactNumber() {
      // Assuming you want the format (XXX) XXX-XXXX for a US phone number
      const phoneNumber = this.contact.replace(/\D/g, '') // Remove any non-numeric characters
      const formattedPhoneNumber = phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      this.contact = formattedPhoneNumber
      return formattedPhoneNumber
    },
    selectSeat(seatNumber) {
      try {
        const existIndex = this.seatList.findIndex((el) => el.isActive === true)
        if (existIndex !== -1) {
          this.seatList[existIndex].isActive = false
        }

        const Index = this.seatList?.findIndex((el) => el.seat === seatNumber.seat)
        this.seatList[Index].isActive = !this.seatList[Index].isActive
        this.ftReservationData.seat = seatNumber.seat
      } catch (err) {
        console.log(err)
      }
    },
    async requestForReservation() {
      try {
        let data = {
          email: this.ftReservationData.email,
          mobile: this.contact.replace(/\D/g, ''),
          reservation_date: this.ftReservationData.reservation_date.split('T')[0],
          start_time: this.ftReservationData.start_time,
          usage_hours: this.ftReservationData.usage_hours,
          seat: this.ftReservationData.seat
        }
        this.AmenitiesService.fitnessReservation(data)
          .then((res) => {
            this.isOpen = true
            this.requestStatus = true
            this.validationIds = ''
            this.errorTitle = res.title
            this.errorMsg = res.message || 'Something went wrong'
            window.gtag('event', 'Amenties_Fitness_fitness_update_form', {
              event_category: 'Amenties Fitness fitness Form updation',
              event_label: 'Amenties Fitness fitness Form'
            })
          })
          .catch((err) => {
            const error = err?.response?.data
            this.requestStatus = false
            this.isOpen = true
            this.validationIds = ''
            this.errorTitle = error?.title
            this.errorMsg = error?.message
            window.gtag('event', 'Amenties_Fitness_fitness_update_form_failed', {
              event_category: 'Amenties Fitness fitness Form updation failed',
              event_label: 'Amenties Fitness fitness Form'
            })
          })
      } catch (err) {
        console.log(err)
      }
    },
    close() {
      try {
        if (Object.keys(this.validationIds)?.length || !this.requestStatus) {
          this.isOpen = false
        } else {
          this.$router.push({
            name: 'AmenityReservationHistory',
            params: { tab: 'fitness' }
          })
          // this.isftConfirm = false
          // this.isOpen = false
        }
      } catch (err) {
        console.log(err)
      }
    },
    validateftReservForm() {
      try {
        if (this.$refs.checkbox.checked) {
          this.isAgree = 'checked'
        } else {
          this.isAgree = ''
        }
        this.ftReservationData.mobile = this.contact
        const { isInvalid, error } = validateFitnessReservation(this.ftReservationData, {
          isAgree: this.isAgree
        })
        if (isInvalid) {
          this.requestStatus = false
          this.validationIds = error
          this.isOpen = true
          this.errorMsg = ''
        } else {
          this.isftConfirm = true
        }
      } catch (err) {
        console.log(err)
      }
    },
    checkSeats() {
      try {
        this.ftReservationData.seat = ''
        this.key++
        if (
          this.ftReservationData.reservation_date.split('T')[0] &&
          this.ftReservationData.usage_hours &&
          this.ftReservationData.start_time
        ) {
          const data = {
            date: this.ftReservationData.reservation_date.split('T')[0],
            start_time: this.ftReservationData.start_time,
            usage_time: this.ftReservationData.usage_hours
          }
          this.getSeats(data)
        }
      } catch (err) {
        console.log(err)
      }
    },
    async getSeats(data) {
      try {
        this.AmenitiesService.getSeatAvailibility(data).then((res) => {
          this.seatList = res?.seats_data.map((el) => ({
            ...el,
            isActive: false
          }))
        })
      } catch (err) {
        console.log(err)
      }
    },
    async getFitSchedule() {
      try {
        this.AmenitiesService.getFitnessSchedule().then((res) => {
          this.periodList = res?.schedule.map((el) => {
            return { text: el, value: el }
          })
        })
      } catch (err) {
        console.log(err)
      }
    },
    async getFitUsageTime() {
      try {
        this.AmenitiesService.getFitnessUsageTime().then((res) => {
          this.usageList = res?.data
        })
      } catch (err) {
        console.log(err)
      }
    },
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then((response) => {
          const userInfo = ['name', 'email', 'mobile', 'company_name']
          for (const key in this.ftReservationData) {
            if (userInfo.includes(key)) {
              this.ftReservationData[key] = response[key]
            }
            this.contact = response['mobile']
            this.formatContactNumber()
          }
        })
      } catch (err) {
        console.log(err)
      }
    }
  },
  created() {
    this.AmenitiesService = new AmenitiesService()
    this.AuthenticationService = new AuthenticationService()
    this.updateProfileData(), this.getFitSchedule()
    this.getFitUsageTime()
  }
}
</script>
