<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="tenant-service-home-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('REQUESTHEATCOOL.title') }}</h2>
        <h4>{{ $t('REQUESTHEATCOOL.subTitle') }}</h4>
      </div>
      <div class="gx-box" v-html="$t('REQUESTHEATCOOL.ProgramInformation')"></div>
      <div>
        <div class="signup-items">
          <div class="personal-cmnhead flex-heading">
            <h3>{{ $t('REQUESTHEATCOOL.formTitle') }}</h3>
            <div class="important-star">
              <span>*</span>{{ $t('REQUESTHEATCOOL.RequirdFormMsg') }}
            </div>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTHEATCOOL.label.name') }}</label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="requestCoolingHeatingForm.name"
                  @input="
                    requestCoolingHeatingForm.name = requestCoolingHeatingForm.name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('REQUESTHEATCOOL.placeholder.name')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTHEATCOOL.label.tenantCompany') }}</label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="requestCoolingHeatingForm.company_name"
                  @input="
                    requestCoolingHeatingForm.company_name =
                      requestCoolingHeatingForm.company_name.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                  "
                  :placeholder="$t('REQUESTHEATCOOL.placeholder.SelectcompanyName')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTHEATCOOL.label.email') }}<span>*</span></label>
                <input
                  type="text"
                  v-model="requestCoolingHeatingForm.email"
                  @input="
                    requestCoolingHeatingForm.email = requestCoolingHeatingForm.email.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('REQUESTHEATCOOL.placeholder.email')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTHEATCOOL.label.contactNo') }}<span>*</span></label>
                <input
                  type="text"
                  onkeypress="return /[0-9]/i.test(event.key)"
                  maxlength="11"
                  v-model="contact"
                  @input="formatContactNumber"
                  :placeholder="$t('REQUESTHEATCOOL.placeholder.contactNo')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTHEATCOOL.label.dateApplication') }}<span>*</span> </label>
                <VueDatePicker
                  v-model="requestCoolingHeatingForm.application_date"
                  :locale="$t('lang.langId')"
                  :cancelText="$t('datePicker.cancel')"
                  :selectText="$t('datePicker.select')"
                  utc
                  :min-date="new Date()"
                  :max-date="maxDate"
                  :enable-time-picker="false"
                  :clearable="false"
                  :placeholder="$t('REQUESTHEATCOOL.placeholder.dateApplication')"
                ></VueDatePicker>
                <!-- <input type="date" :min="minDate" v-model="requestCoolingHeatingForm.application_date"
                                    format="YYYY-MM-YY" placeholder="YYYY-MM-DD"> -->
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTHEATCOOL.label.applicationFloor') }}<span>*</span> </label>
                <multiselect
                  style="height: 52px"
                  mode="tags"
                  v-model="requestCoolingHeatingForm.floors"
                  :placeholder="$t('REQUESTHEATCOOL.placeholder.applicationFloor')"
                  :options="floorList"
                >
                </multiselect>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>
                  {{ $t('REQUESTHEATCOOL.label.airCoolHeatSelection') }}<span>*</span>
                </label>
                <select v-model="requestCoolingHeatingForm.type">
                  <option value="" disabled>
                    {{ $t('REQUESTHEATCOOL.placeholder.airCoolHeatSelection') }}
                  </option>
                  <option v-for="ven in ventalationTypes" :key="ven.value" :value="ven.value">
                    {{ ven.text }}
                  </option>
                </select>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTHEATCOOL.label.uptime') }}<span>*</span> </label>
                <select
                  v-model="requestCoolingHeatingForm.start_time"
                  :disabled="!requestCoolingHeatingForm?.application_date"
                >
                  <option value="" disabled>
                    {{ $t('REQUESTHEATCOOL.placeholder.uptime') }}
                  </option>
                  <option
                    v-for="slot in timeSlots"
                    :key="slot"
                    :value="slot"
                    :disabled="
                      new Date(
                        0,
                        0,
                        0,
                        kstTime.toString().split(':')[0],
                        kstTime.toString().split(':')[1]
                      ) > new Date(0, 0, 0, slot.split(':')[0], slot.split(':')[1]) &&
                      isCurrentDate(requestCoolingHeatingForm.application_date)
                    "
                  >
                    {{ slot }}
                  </option>
                </select>
              </div>
            </div>
            <div class="col-12">
              <div class="form-group">
                <label>{{ $t('REQUESTHEATCOOL.label.usageTime') }}<span>*</span> </label>
                <select
                  v-model="requestCoolingHeatingForm.usage_hour"
                  :disabled="!requestCoolingHeatingForm?.start_time"
                >
                  <option value="" disabled>
                    {{ $t('REQUESTHEATCOOL.placeholder.usageTime') }}
                  </option>
                  <option
                    v-for="period in timeSlots"
                    :key="period"
                    :value="period"
                    :disabled="
                      new Date(
                        0,
                        0,
                        0,
                        requestCoolingHeatingForm.start_time.split(':')[0],
                        requestCoolingHeatingForm.start_time.split(':')[1]
                      ) >= new Date(0, 0, 0, period.split(':')[0], period.split(':')[1])
                    "
                  >
                    {{ period }}
                  </option>
                </select>
              </div>
            </div>
            <div class="col-12">
              <div class="form-group mb-0">
                <label>{{ $t('REQUESTHEATCOOL.label.request') }}</label>
                <textarea
                  v-model="requestCoolingHeatingForm.description"
                  @input="
                    requestCoolingHeatingForm.description =
                      requestCoolingHeatingForm.description.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                  "
                  :placeholder="$t('REQUESTHEATCOOL.placeholder.request')"
                ></textarea>
              </div>
            </div>
          </div>
          <div class="btn-group mt-60">
            <button type="button" @click="requestCoolingHeating" class="btn">
              {{ $t('REQUESTHEATCOOL.applybtn') }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.${btnName}`)" @close="close">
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
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import VocService from '@/services/API/VocService.js'
import CompanyService from '@/services/API/CompanyService.js'
import SimpleModal from '@/components/SimpleModal.vue'
import validateRequestCoolingHeating from '@/validations/validateRequestCoolingHeating'
import Multiselect from '@vueform/multiselect'
import BannerImage from '@/assets/images/amenities-banner.jpg'
import AuthenticationService from '@/services/API/AuthenticationSevice'
import { store } from '@/store/index'

export default {
  name: 'RequestForHeatingAndCooling',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal,
    Multiselect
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
    maxDate() {
      // Create a new Date object
      var today = new Date()

      // Get the date after one month
      var futureDate = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate())

      console.log(futureDate)
      return futureDate
    },
    kstTime() {
      // Create a new Date object
      var now = new Date()
      // Get the current time in KST
      var options = { timeZone: 'Asia/Seoul', hour12: false }
      var currentTime = now.toLocaleString('en-US', options).split(',')[1]
      console.log('currentTime=====>>>>>>', currentTime.split(':')[0].trim())
      return currentTime
    }
  },
  watch: {
    getLangId() {
      this.updateProfileData()
      this.getLightoutTimeSlots()
      this.getPeriodList()
      this.getFloorById()
      this.getVentalationTypes()
    }
  },
  data() {
    return {
      banner: BannerImage,
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'tenantService',
          navigate: 'VocHome',
          isChild: 'Home'
        },
        {
          name: 'facilityManagement',
          navigate: '',
          isChild: 'Tenant Service'
        }
      ],
      validationIds: '',
      requestStatus: false,
      selectedFile: null,
      errorMsg: '',
      errorTitle: '',
      btnName: '',
      isOpen: false,
      contact: '',
      requestCoolingHeatingForm: {
        name: '',
        email: '',
        mobile: '',
        type: '',
        company_name: '',
        application_date: '',
        floors: null,
        start_time: '',
        usage_hour: '',
        description: ''
      },
      timeSlots: [],
      floorList: [],
      usageList: [],
      ventalationTypes: []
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
    isCurrentDate(date) {
      const currentDate = new Date()
      const inputDate = new Date(date)

      // Get the year, month, and day of the current date
      const currentYear = currentDate.getFullYear()
      const currentMonth = currentDate.getMonth()
      const currentDay = currentDate.getDate()

      // Get the year, month, and day of the input date
      const inputYear = inputDate.getFullYear()
      const inputMonth = inputDate.getMonth()
      const inputDay = inputDate.getDate()

      // Compare year, month, and day to check if it's the current date
      return currentYear === inputYear && currentMonth === inputMonth && currentDay === inputDay
    },
    async getVentalationTypes() {
      try {
        await this.VocService.getVentalationTypes().then((res) => {
          console.log('res', res)
          this.ventalationTypes = res.data
        })
      } catch (err) {
        console.log('err', err)
      }
    },
    async getLightoutTimeSlots() {
      try {
        await this.VocService.getLightOutTimeSlots().then((res) => {
          console.log('res', res)
          this.timeSlots = res.data
        })
      } catch (err) {
        console.log('err', err)
      }
    },
    async getPeriodList() {
      try {
        await this.VocService.getUsagePeriodList().then((res) => {
          console.log('res', res)
          this.usageList = res.data
        })
      } catch (err) {
        console.log('err', err)
      }
    },
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then((response) => {
          const userInfo = ['name', 'email', 'mobile', 'company_name']
          for (const key in this.requestCoolingHeatingForm) {
            if (userInfo.includes(key)) {
              this.requestCoolingHeatingForm[key] = response[key]
            }
            this.contact = response['mobile']
            this.formatContactNumber()
          }
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestCoolingHeating() {
      try {
        this.requestCoolingHeatingForm.mobile = this.contact
        const { isInvalid, error } = validateRequestCoolingHeating(this.requestCoolingHeatingForm)
        if (isInvalid) {
          this.btnName = 'Check'
          this.requestStatus = false
          this.isOpen = true
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this

          const data = {
            email: this.requestCoolingHeatingForm.email,
            application_start_date: this.requestCoolingHeatingForm.application_date.split('T')[0],
            description: this.requestCoolingHeatingForm.description,
            type: this.requestCoolingHeatingForm.type,
            start_time: this.requestCoolingHeatingForm.start_time,
            end_time: this.requestCoolingHeatingForm.usage_hour.toString(),
            floors: this.requestCoolingHeatingForm.floors,
            contact: this.contact.replace(/\D/g, '')
          }
          this.VocService.requestCoolingHeating(data)
            .then((res) => {
              console.log('response', res)
              this.btnName = 'Check'
              this.requestStatus = true
              this.isOpen = true
              ;(this.validationIds = ''), (this.errorTitle = res.title)
              this.errorMsg = res.message
              window.gtag('event', 'VOC_Request_Cooling_Heating_submission_Form', {
                event_category: 'Voc Request cooling heating submission',
                event_label: 'Voc request cooling heating Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.requestStatus = false
              this.btnName = 'Check'
              this.validationIds = ''
              self.isOpen = true
              self.errorTitle = error?.title
              self.errorMsg = error?.message
              window.gtag('event', 'VOC_Request_Cooling_Heating_submission_Form_Failed', {
                event_category: 'Voc Request cooling heating submission failed',
                event_label: 'Voc request cooling heating Form'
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
          this.$router.push({ name: 'VocHome' })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async getFloorById() {
      try {
        const company_id = localStorage.getItem('company_id')
        this.CompanyService.getFloorById({ company_id })
          .then((res) => {
            this.floorList = res.data.map((el) => {
              return { label: el.floor, value: el.floor }
            })
          })
          .catch((err) => {
            console.log(err)
          })
      } catch (err) {
        console.log(err)
      }
    }
  },
  created() {
    this.VocService = new VocService()
    this.CompanyService = new CompanyService()
    this.AuthenticationService = new AuthenticationService()
    this.updateProfileData()
    this.getLightoutTimeSlots()
    this.getPeriodList()
    this.getFloorById()
    this.getVentalationTypes()
  }
}
</script>

<style src="@vueform/multiselect/themes/default.css">
::v-deep .multiselect {
  min-height: 52px !important;
}
</style>
