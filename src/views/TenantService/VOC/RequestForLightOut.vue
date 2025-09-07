<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="tenant-service-home-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('REQUESTLIGHTOUT.title') }}</h2>
        <h4>{{ $t('REQUESTLIGHTOUT.subTitle') }}</h4>
      </div>
      <div class="gx-box" v-html="$t('REQUESTLIGHTOUT.ProgramInformation')"></div>
      <div>
        <div class="signup-items">
          <div class="personal-cmnhead flex-heading">
            <h3>{{ $t('REQUESTLIGHTOUT.formTitle') }}</h3>
            <div class="important-star">
              <span>*</span> {{ $t('REQUESTLIGHTOUT.RequirdFormMsg') }}
            </div>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTLIGHTOUT.label.name') }}</label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="requestLightoutForm.name"
                  @input="
                    requestLightoutForm.name = requestLightoutForm.name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('REQUESTLIGHTOUT.placeholder.name')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTLIGHTOUT.label.tenantCompany') }}</label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="requestLightoutForm.company_name"
                  @input="
                    requestLightoutForm.company_name = requestLightoutForm.company_name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('REQUESTLIGHTOUT.placeholder.SelectcompanyName')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTLIGHTOUT.label.email') }} <span>*</span></label>
                <input
                  type="text"
                  v-model="requestLightoutForm.email"
                  @input="
                    requestLightoutForm.email = requestLightoutForm.email.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('REQUESTLIGHTOUT.placeholder.email')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTLIGHTOUT.label.contactNo') }} <span>*</span></label>
                <input
                  type="text"
                  onkeypress="return /[0-9]/i.test(event.key)"
                  maxlength="11"
                  v-model="contact"
                  @input="formatContactNumber"
                  :placeholder="$t('REQUESTLIGHTOUT.placeholder.contactNo')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTLIGHTOUT.label.dateApplication') }}<span>*</span> </label>
                <VueDatePicker
                  v-model="requestLightoutForm.application_date"
                  :locale="$t('lang.langId')"
                  utc
                  :cancelText="$t('datePicker.cancel')"
                  :selectText="$t('datePicker.select')"
                  :min-date="new Date()"
                  :max-date="maxDate"
                  :enable-time-picker="false"
                  :clearable="false"
                  :placeholder="$t('REQUESTLIGHTOUT.placeholder.dateApplication')"
                ></VueDatePicker>
                <!-- <input type="date" :min="minDate" v-model="requestLightoutForm.application_date" format="YYYY-MM-DD"
                                    placeholder="YYYY-MM-DD"> -->
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTLIGHTOUT.label.applicationFloor') }}<span>*</span> </label>
                <multiselect
                  style="height: 52px"
                  mode="tags"
                  v-model="requestLightoutForm.floors"
                  :options="floorList"
                  :placeholder="$t('REQUESTLIGHTOUT.placeholder.applicationFloor')"
                >
                </multiselect>
                <!-- <select v-model="requestLightoutForm.floors">
                                    <option>Select floors</option>
                                    <option v-for="floor in floorList" :key="floor" :value="floor.floor">{{ floor.floor }}
                                    </option>
                                </select> -->
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label> {{ $t('REQUESTLIGHTOUT.label.lightStartTime') }}<span>*</span> </label>
                <select
                  v-model="requestLightoutForm.start_time"
                  :disabled="!requestLightoutForm?.application_date"
                >
                  <option value="" disabled>
                    {{ $t('REQUESTLIGHTOUT.placeholder.lightStartTime') }}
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
                      isCurrentDate(requestLightoutForm.application_date)
                    "
                  >
                    {{ slot }}
                  </option>
                </select>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('REQUESTLIGHTOUT.label.Usagehours') }} <span>*</span> </label>
                <select
                  v-model="requestLightoutForm.usage_hour"
                  :disabled="!requestLightoutForm?.start_time"
                >
                  <option value="" disabled>
                    {{ $t('REQUESTLIGHTOUT.placeholder.lightEndTime') }}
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
                        requestLightoutForm.start_time.split(':')[0],
                        requestLightoutForm.start_time.split(':')[1]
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
                <label>{{ $t('REQUESTLIGHTOUT.label.detail') }}</label>
                <textarea
                  :placeholder="$t('REQUESTLIGHTOUT.placeholder.detail')"
                  @input="
                    requestLightoutForm.description = requestLightoutForm.description.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  v-model="requestLightoutForm.description"
                ></textarea>
              </div>
            </div>
          </div>
          <div class="btn-group mt-60">
            <button type="button" @click="requestLightout" class="btn">
              {{ $t('REQUESTLIGHTOUT.applybtn') }}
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
import validateRequestLightOut from '@/validations/validateRequestLightOut'
import Multiselect from '@vueform/multiselect'
import BannerImage from '@/assets/images/amenities-banner.jpg'
import AuthenticationService from '@/services/API/AuthenticationSevice'
import { store } from '@/store/index'

export default {
  name: 'RequestForLightOut',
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
      requestLightoutForm: {
        name: '',
        email: '',
        mobile: '',
        company_name: '',
        application_date: '',
        floors: null,
        start_time: '',
        usage_hour: '',
        description: ''
      },
      timeSlots: [],
      floorList: [],
      usageList: []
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
    async getLightoutTimeSlots() {
      try {
        await this.VocService.getLightOutTimeSlots().then((res) => {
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
          for (const key in this.requestLightoutForm) {
            if (userInfo.includes(key)) {
              this.requestLightoutForm[key] = response[key]
            }
            this.contact = response['mobile']
            this.formatContactNumber()
          }
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestLightout() {
      try {
        this.requestLightoutForm.mobile = this.contact
        const { isInvalid, error } = validateRequestLightOut(this.requestLightoutForm)
        if (isInvalid) {
          this.btnName = 'Check'
          this.isOpen = true
          this.requestStatus = false
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this

          const data = {
            email: this.requestLightoutForm.email,
            application_date: this.requestLightoutForm.application_date.split('T')[0],
            description: this.requestLightoutForm.description,
            start_time: this.requestLightoutForm.start_time,
            end_time: this.requestLightoutForm.usage_hour,
            floors: this.requestLightoutForm.floors,
            contact: this.contact.replace(/\D/g, '')
          }
          this.VocService.requestLightOut(data)
            .then((res) => {
              console.log('response', res)
              this.validationIds = ''
              this.btnName = 'Check'
              this.requestStatus = true
              this.isOpen = true
              this.errorTitle = res.title
              this.errorMsg = res.message
              window.gtag('event', 'VOC_Request_Light_Out_submission_Form', {
                event_category: 'Voc Request Light out submission',
                event_label: 'Voc request light out Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.btnName = 'Check'
              this.validationIds = ''
              this.requestStatus = false
              self.isOpen = true
              self.errorTitle = error?.title
              self.errorMsg = error?.message
              window.gtag('event', 'VOC_Request_Light_Out_submission_Form_Failed', {
                event_category: 'Voc Request Light out submission failed',
                event_label: 'Voc request light out Form'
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
  }
}
</script>

<style src="@vueform/multiselect/themes/default.css"></style>
