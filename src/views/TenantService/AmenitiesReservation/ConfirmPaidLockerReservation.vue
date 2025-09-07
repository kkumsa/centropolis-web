<template>
  <div>
    <div>
      <div class="signup-items" v-if="!isPaidConfirm">
        <div class="personal-cmnhead flex-heading">
          <h3>{{ $t('FITNESS.PAIDLOCKER.formTitle') }}</h3>
          <div class="important-star">
            <span>*</span> {{ $t('FITNESS.PAIDLOCKER.requiredText') }}
          </div>
        </div>
        <div class="col-row col-form-row">
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.name') }} </label>
              <input
                type="text"
                :readonly="true"
                v-model="paidLockerReservationData.name"
                @input="
                  paidLockerReservationData.name = paidLockerReservationData.name.replace(
                    /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                    ''
                  )
                "
                :placeholder="$t('FITNESS.PAIDLOCKER.placeholder.name')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.tenantCompany') }}</label>
              <input
                type="text"
                :readonly="true"
                v-model="paidLockerReservationData.company_name"
                @input="
                  paidLockerReservationData.company_name =
                    paidLockerReservationData.company_name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                "
                :placeholder="$t('FITNESS.PAIDLOCKER.placeholder.tenantCompany')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.email') }} <span>*</span></label>
              <input
                type="text"
                v-model="paidLockerReservationData.email"
                @input="
                  paidLockerReservationData.email = paidLockerReservationData.email.replace(
                    /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                    ''
                  )
                "
                :placeholder="$t('FITNESS.PAIDLOCKER.placeholder.email')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.contact') }} <span>*</span></label>
              <input
                type="text"
                onkeypress="return /[0-9]/i.test(event.key)"
                maxlength="11"
                v-model="contact"
                @input="formatContactNumber"
                :placeholder="$t('FITNESS.PAIDLOCKER.placeholder.contact')"
              />
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.startDate') }}<span>*</span></label>
              <VueDatePicker
                v-model="paidLockerReservationData.start_date"
                :locale="$t('lang.langId')"
                :cancelText="$t('datePicker.cancel')"
                no-disabled-range
                :disabled-dates="disabledDates"
                :clearable="false"
                :selectText="$t('datePicker.select')"
                utc
                :min-date="new Date()"
                :enable-time-picker="false"
                :disabled-week-days="[6, 0]"
                :placeholder="$t('FITNESS.PAIDLOCKER.placeholder.startDate')"
              >
              </VueDatePicker>
              <!-- <input type="date" v-model="paidLockerReservationData.start_date" :min="minDate" placeholder="YYYY.MM.DD"> -->
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.periodTime') }}<span>*</span></label>

              <select v-model="paidLockerReservationData.used_months">
                <option value="" disabled>
                  {{ $t('FITNESS.PAIDLOCKER.placeholder.periodTime') }}
                </option>
                <option v-for="period in paidPeriod" :key="period.value" :value="period.value">
                  {{ period.text }}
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
            v-html="$t('FITNESS.PAIDLOCKER.labels.consentText')"
          ></span>
        </div>
        <div class="btn-group mt-60">
          <button type="button" @click="isConfirm = true" class="btn outline outline-red">
            {{ $t('FITNESS.PAIDLOCKER.cancelBtn') }}
          </button>
          <button type="button" @click="validatePaidReservForm" class="btn">
            {{ $t('FITNESS.PAIDLOCKER.nextBtn') }}
          </button>
        </div>
      </div>
      <!--------------------Fitness Reservation_Paid Locker Reservation Confirmation------------->
      <div class="signup-items" v-if="isPaidConfirm">
        <div class="personal-cmnhead">
          <h3>{{ $t('FITNESS.PAIDLOCKER.formTitle') }}</h3>
        </div>
        <div class="col-row col-form-row">
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.name') }}</label>
              <p>{{ paidLockerReservationData.name }}</p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.tenantCompany') }}</label>
              <p>{{ paidLockerReservationData.company_name }}</p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.email') }}</label>
              <p>
                <a>{{ paidLockerReservationData.email }}</a>
              </p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.contact') }}</label>
              <p>
                <a>{{ paidLockerReservationData.mobile }}</a>
              </p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.startDate') }}</label>
              <p>{{ paidLockerReservationData.start_date.split('T')[0] }}</p>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group reservation-result">
              <label>{{ $t('FITNESS.PAIDLOCKER.labels.periodTime') }}</label>
              <p>
                {{ paidLockerReservationData.used_months }}
                {{ $t('FITNESS.PAIDLOCKER.labels.month') }}
              </p>
            </div>
          </div>
        </div>
        <div class="btn-group mt-60">
          <button type="button" @click="isPaidConfirm = false" class="btn outline outline-red">
            {{ $t('FITNESS.PAIDLOCKER.beforeBtn') }}
          </button>
          <button type="button" @click="requestForReservation" class="btn">
            {{ $t('FITNESS.PAIDLOCKER.reservationBtn') }}
          </button>
        </div>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.Check`)" @close="close">
      <div v-if="errorTitle">
        <div v-if="errorTitle === 'temp'">
          <h5>{{ $t('MODAL.tempDescription') }}</h5>
        </div>
        <div v-else>
          <h5>{{ errorTitle }}</h5>
          <p v-if="errorMsg">{{ errorMsg }}</p>
        </div>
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
      <span v-html="$t('FITNESS.PAIDLOCKER.termsUse')"></span>
    </TermsUseModal>
  </div>
</template>

<script>
import AmenitiesService from '../../../services/API/AmenitiesService'
import validatePaidLockerReservation from '../../../validations/validatePaidLockerReservation'
import SimpleModal from '../../../components/SimpleModal.vue'
import TermsUseModal from '../../../components/TermsUseModal.vue'
import ConfirmationModal from '../../../components/ConfimationModal.vue'
import AuthenticationService from '../../../services/API/AuthenticationSevice'
import { store } from '../../../store/index'
export default {
  name: 'ConfirmPaidLockerReservation',
  components: {
    SimpleModal,
    ConfirmationModal,
    TermsUseModal
  },
  props: ['lockerData'],
  watch: {
    getLangId() {
      this.updateProfileData()
      this.getPaidPeriod()
    }
  },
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
  data() {
    return {
      isTermOpen: false,
      isConfirm: false,
      requestStatus: false,
      validationIds: '',
      contact: '',
      paidLockerReservationData: {
        name: '',
        company_name: '',
        email: '',
        mobile: '',
        used_months: '',
        start_date: ''
      },
      errorMsg: '',
      errorTitle: '',
      isOpen: false,
      isAgree: '',
      isPaidConfirm: false,
      paidPeriod: []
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
    validatePaidReservForm() {
      try {
        if (this.$refs.checkbox.checked) {
          this.isAgree = 'checked'
        } else {
          this.isAgree = ''
        }
        this.paidLockerReservationData.mobile = this.contact
        const { isInvalid, error } = validatePaidLockerReservation(this.paidLockerReservationData, {
          isAgree: this.isAgree
        })
        if (isInvalid) {
          this.isOpen = true
          this.requestStatus = false
          this.validationIds = error
          this.errorMsg = ''
        } else {
          this.isPaidConfirm = true
        }
      } catch (err) {
        console.log(err)
      }
    },
    async requestForReservation() {
      try {
        if (Number(this.$route.params.id)) {
          const data = {
            reservation_id: this.$route.params.id,
            email: this.paidLockerReservationData.email,
            mobile: this.contact.replace(/\D/g, ''),
            used_months: this.paidLockerReservationData.used_months,
            start_date: this.paidLockerReservationData.start_date.split('T')[0]
          }
          this.AmenitiesService.updatePaidLocker(data)
            .then((res) => {
              this.requestStatus = true
              this.validationIds = ''
              this.isOpen = true
              this.errorTitle = res.title
              this.errorMsg = res.message || 'Something went wrong'
              window.gtag('event', 'Amenties_Fitness_PaidLocker_update_form', {
                event_category: 'Amenties Fitness PaidLocker Form updation',
                event_label: 'Amenties Fitness PaidLocker Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.isOpen = true
              this.requestStatus = false
              this.validationIds = ''
              this.errorTitle = error?.title
              this.errorMsg = error?.message
              window.gtag('event', 'Amenties_Fitness_PaidLocker_update_form_failed', {
                event_category: 'Amenties Fitness PaidLocker Form updation failed',
                event_label: 'Amenties Fitness PaidLocker Form'
              })
            })
        } else {
          this.isOpen = true
          this.errorTitle = 'temp'
          // let data = {
          //     email: this.paidLockerReservationData.email,
          //     mobile: this.contact.replace(/\D/g, ''),
          //     used_months: this.paidLockerReservationData.used_months,
          //     start_date: this.paidLockerReservationData.start_date.split('T')[0]
          // }
          // this.AmenitiesService.paidLockerReservation(data).then((res) => {
          //     this.requestStatus = true
          //     this.validationIds = ''
          //     this.isOpen = true
          //     this.errorTitle = res.title
          //     this.errorMsg = res.message || 'Something went wrong'
          // window.gtag('event', 'Amenties_Fitness_PaidLocker_Submission_form', {
          //          event_category: 'Amenties Fitness PaidLocker Form Submission',
          //          event_label: 'Amenties Fitness PaidLocker Form',
          //     });
          // }).catch((err) => {
          //     const error = err?.response?.data
          //     this.isOpen = true
          //     this.requestStatus = false
          //     this.validationIds = ''
          //     this.errorTitle = error?.title
          //     this.errorMsg = error?.message
          // window.gtag('event', 'Amenties_Fitness_PaidLocker_Submission_form_failed', {
          //          event_category: 'Amenties Fitness PaidLocker Form Submission failed',
          //          event_label: 'Amenties Fitness PaidLocker Form',
          //     });
          // })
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
    getPaidPeriod() {
      try {
        this.AmenitiesService.getpaidPeriodList().then((res) => {
          this.paidPeriod = res.data
        })
      } catch (err) {
        console.log(err)
      }
    },
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then((response) => {
          const userInfo = ['name', 'email', 'mobile', 'company_name']
          for (const key in this.paidLockerReservationData) {
            if (userInfo.includes(key)) {
              this.paidLockerReservationData[key] = response[key]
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
    this.updateProfileData(), this.getPaidPeriod()
    if (Number(this.$route.params.id)) {
      this.paidLockerReservationData = this.lockerData
    }
  }
}
</script>
