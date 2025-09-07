<template>
  <div>
    <div>
      <div class="signup-items" v-if="!isPtConfirm">
        <div class="personal-cmnhead flex-heading">
          <h3>{{ $t('FITNESS.PAIDPT.formTitle') }}</h3>
          <div class="important-star"><span>*</span>{{ $t('FITNESS.PAIDPT.requiredText') }}</div>
        </div>
        <div class="col-row col-form-row">
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDPT.labels.name') }} </label>
              <input
                type="text"
                :readonly="true"
                v-model="ptReservationData.name"
                @input="
                  ptReservationData.name = ptReservationData.name.replace(
                    /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                    ''
                  )
                "
                :placeholder="$t('FITNESS.PAIDPT.placeholder.name')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDPT.labels.tenantCompany') }}</label>
              <input
                type="text"
                :readonly="true"
                v-model="ptReservationData.company_name"
                @input="
                  ptReservationData.company_name = ptReservationData.company_name.replace(
                    /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                    ''
                  )
                "
                :placeholder="$t('FITNESS.PAIDPT.placeholder.tenantCompany')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDPT.labels.email') }} <span>*</span></label>
              <input
                type="text"
                v-model="ptReservationData.email"
                @input="
                  ptReservationData.email = ptReservationData.email.replace(
                    /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                    ''
                  )
                "
                :placeholder="$t('FITNESS.PAIDPT.placeholder.email')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDPT.labels.contact') }} <span>*</span></label>
              <input
                type="text"
                onkeypress="return /[0-9]/i.test(event.key)"
                maxlength="11"
                @input="formatContactNumber"
                v-model="contact"
                :placeholder="$t('FITNESS.PAIDPT.placeholder.contact')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDPT.labels.DateUse') }}<span>*</span></label>
              <VueDatePicker
                v-model="ptReservationData.reservation_date"
                :locale="$t('lang.langId')"
                :cancelText="$t('datePicker.cancel')"
                no-disabled-range
                :disabled-dates="disabledDates"
                :disabled-week-days="[6, 0]"
                :selectText="$t('datePicker.select')"
                utc
                :min-date="new Date()"
                :enable-time-picker="false"
                :clearable="false"
                :placeholder="$t('FITNESS.PAIDPT.placeholder.DateUse')"
              ></VueDatePicker>
              <!-- <input type="date" :min="minDate" v-model="ptReservationData.reservation_date" placeholder="YYYY.MM.DD"> -->
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDPT.labels.UsageTime') }}<span>*</span></label>

              <select v-model="ptReservationData.usage_time">
                <option value="" disabled>
                  {{ $t('FITNESS.PAIDPT.placeholder.UsageTime') }}
                </option>
                <option v-for="time in ptTimeList" :key="time.value" :value="time.value">
                  {{ time.value }}
                </option>
              </select>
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
            v-html="$t('FITNESS.PAIDPT.labels.consentText')"
          ></span>
        </div>

        <div class="btn-group mt-60">
          <button type="button" @click="isConfirm = true" class="btn outline outline-red">
            {{ $t('FITNESS.PAIDPT.cancelBtn') }}
          </button>
          <button type="button" @click="validatePtReservForm" class="btn">
            {{ $t('FITNESS.PAIDPT.nextBtn') }}
          </button>
        </div>
      </div>

      <!--------Fitness Reservation_Confirm Paid PT Reservation-->
      <div class="signup-items" v-if="isPtConfirm">
        <div class="personal-cmnhead">
          <h3>{{ $t('FITNESS.PAIDPT.formTitle') }}</h3>
        </div>
        <div class="col-row col-form-row">
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDPT.labels.name') }}</label>
              <p>{{ ptReservationData.name }}</p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDPT.labels.tenantCompany') }}</label>
              <p>{{ ptReservationData.company_name }}</p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDPT.labels.email') }}</label>
              <p>
                <a>{{ ptReservationData.email }}</a>
              </p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDPT.labels.contact') }}</label>
              <p>
                <a>{{ ptReservationData.mobile }}</a>
              </p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDPT.labels.DateUse') }}</label>
              <p>{{ ptReservationData.reservation_date.split('T')[0] }}</p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDPT.labels.UsageTime') }}</label>
              <p>{{ ptReservationData.usage_time }}</p>
            </div>
          </div>
        </div>
        <div class="btn-group mt-60">
          <button type="button" @click="isPtConfirm = false" class="btn outline outline-red">
            {{ $t('FITNESS.PAIDPT.beforeBtn') }}
          </button>
          <button type="button" @click="requestForReservation" class="btn">
            {{ $t('FITNESS.PAIDPT.reservationBtn') }}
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
      <span v-html="$t('FITNESS.PAIDPT.termsUse')"></span>
    </TermsUseModal>
  </div>
</template>

<script>
import AmenitiesService from '../../../services/API/AmenitiesService'
import validatePtReservationForm from '../../../validations/validatePtReservationForm'
import SimpleModal from '../../../components/SimpleModal.vue'
import TermsUseModal from '../../../components/TermsUseModal.vue'
import ConfirmationModal from '../../../components/ConfimationModal.vue'
import { store } from '@/store/index'
import AuthenticationService from '../../../services/API/AuthenticationSevice'
export default {
  name: 'ConfirmProgramGxReservation',
  components: {
    SimpleModal,
    ConfirmationModal,
    TermsUseModal
  },
  props: ['ptData'],
  computed: {
    minDate() {
      // get today's date and format it as yyyy-mm-dd
      const today = new Date().toISOString().split('T')[0]
      return today
    },
    disabledDates() {
      return [new Date()]
    },
    getLangId() {
      return store.getLangId
    }
  },
  watch: {
    'ptReservationData.usage_time'(val) {
      this.setStartEndTime(val)
    },
    getLangId() {
      this.updateProfileData()
    }
  },
  data() {
    return {
      isTermOpen: false,
      isConfirm: false,
      requestStatus: false,
      validationIds: '',
      contact: '',
      ptReservationData: {
        name: '',
        company_name: '',
        email: '',
        mobile: '',
        usage_time: '',
        reservation_date: '',
        start_time: '',
        end_time: ''
      },
      errorMsg: '',
      errorTitle: '',
      isOpen: false,
      isAgree: '',
      isPtConfirm: false,
      isReservationInfoConfirm: false,
      ptTimeList: []
    }
  },
  methods: {
    openTermsBox(event) {
      if (event.target.tagName.toLowerCase() === 'u') {
        this.isTermOpen = true
      }
    },
    formatContactNumber() {
      // Assuming you want the format (XXX) XXX-XXXX for a US phone number
      const phoneNumber = this.contact.replace(/\D/g, '') // Remove any non-numeric characters
      const formattedPhoneNumber = phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      this.contact = formattedPhoneNumber
      return formattedPhoneNumber
    },
    setStartEndTime(val) {
      try {
        const selectedTime = this.ptTimeList.find((el) => el.value === val)
        console.log('selectedTime', selectedTime, val)
        this.ptReservationData.start_time = selectedTime?.start_time || val.split('~')[0].trim()
        this.ptReservationData.end_time = selectedTime?.end_time || val.split('~')[1].trim()
        console.log(
          'this.ptReservationData.start_time',
          this.ptReservationData.start_time,
          this.ptReservationData.end_time
        )
      } catch (err) {
        console.log(err)
      }
    },
    async validatePtReservForm() {
      try {
        if (this.$refs.checkbox.checked) {
          this.isAgree = 'checked'
        } else {
          this.isAgree = ''
        }
        this.ptReservationData.mobile = this.contact
        const { isInvalid, error } = validatePtReservationForm(this.ptReservationData, {
          isAgree: this.isAgree
        })
        if (isInvalid) {
          this.isOpen = true
          this.validationIds = error
          this.requestStatus = false
          this.errorMsg = ''
        } else {
          this.isPtConfirm = true
        }
      } catch (err) {
        console.log(err)
      }
    },
    async requestForReservation() {
      try {
        let data = {
          email: this.ptReservationData.email,
          mobile: this.contact.replace(/\D/g, ''),
          start_time: this.ptReservationData.start_time,
          end_time: this.ptReservationData.end_time,
          reservation_date: this.ptReservationData.reservation_date.split('T')[0]
        }
        if (Number(this.$route.params.id)) {
          data.reservation_id = this.$route.params.id
          this.AmenitiesService.updatePaidPt(data)
            .then((res) => {
              this.validationIds = ''
              this.requestStatus = true
              this.isOpen = true
              this.errorTitle = res.title
              this.errorMsg = res.message || 'Something went wrong'
              window.gtag('event', 'Amenties_Fitness_PT_update_form', {
                event_category: 'Amenties Fitness PT Form updation',
                event_label: 'Amenties Fitness PT Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.isOpen = true
              this.validationIds = ''
              this.errorTitle = error?.title
              this.errorMsg = error?.message
              window.gtag('event', 'Amenties_Fitness_PT_update_form_failed', {
                event_category: 'Amenties Fitness PT Form updation failed',
                event_label: 'Amenties Fitness PT Form'
              })
            })
        } else {
          this.AmenitiesService.ptReservation(data)
            .then((res) => {
              this.validationIds = ''
              this.requestStatus = true
              this.isOpen = true
              this.errorTitle = res.title
              this.errorMsg = res.message || 'Something went wrong'
              window.gtag('event', 'Amenties_Fitness_PT_submission_form', {
                event_category: 'Amenties Fitness PT Form submission',
                event_label: 'Amenties Fitness PT Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.isOpen = true
              this.validationIds = ''
              this.errorTitle = error?.title
              this.errorMsg = error?.message
              window.gtag('event', 'Amenties_Fitness_PT_submission_form_failed', {
                event_category: 'Amenties Fitness PT Form submission failed',
                event_label: 'Amenties Fitness PT Form'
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
          // this.isPtConfirm = false
          // this.isOpen = false
        }
      } catch (err) {
        console.log(err)
      }
    },
    getptTimeList() {
      try {
        this.AmenitiesService.getptTimeList().then((res) => {
          this.ptTimeList = res.data
        })
      } catch (err) {
        console.log(err)
      }
    },
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then((response) => {
          const userInfo = ['name', 'email', 'mobile', 'company_name']
          for (const key in this.ptReservationData) {
            if (userInfo.includes(key)) {
              this.ptReservationData[key] = response[key]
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
    this.updateProfileData(), this.getptTimeList()
    if (Number(this.$route.params.id)) {
      this.ptReservationData = this.ptData
    }
  }
}
</script>
