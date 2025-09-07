<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenants" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="lease-enquiry-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('LEASEINQUIRY.pageTitle') }}</h2>
        <h4>{{ $t('LEASEINQUIRY.pageSubTitle') }}</h4>
        <p>{{ $t('LEASEINQUIRY.pageTitleDescription') }}</p>
      </div>

      <div>
        <div class="signup-lease-cmn-body">
          <div class="signup-items">
            <div class="personal-cmnhead top-cmnhead">
              <h3>{{ $t('LEASEINQUIRY.consentTitle') }}</h3>
              <h4 class="font-20">{{ $t('LEASEINQUIRY.consentSubTitle') }}</h4>
            </div>
            <!-- <div class="personal-inform" v-html="$t('LEASEINQUIRY.consentDescription')">

            </div> -->
            <ConsentDescription />

            <div class="form_input_check big-check">
              <label>
                <input type="checkbox" ref="checkbox" value="check" />
                <span> {{ $t('LEASEINQUIRY.checkBoxText') }}</span>
              </label>
            </div>
          </div>
          <div class="border"></div>
          <div class="signup-items">
            <div class="personal-cmnhead flex-heading">
              <h3>{{ $t('LEASEINQUIRY.formTitle') }}</h3>
              <div class="important-star"><span>*</span>{{ $t('LEASEINQUIRY.requiredText') }}</div>
            </div>
            <div class="col-row col-form-row">
              <div class="col-6">
                <div class="form-group">
                  <label>{{ $t('LEASEINQUIRY.labels.writer') }}<span>*</span></label>
                  <input
                    type="text"
                    :readonly="isLoggedin"
                    v-model="leaseInquiryForm.name"
                    @input="
                      leaseInquiryForm.name = leaseInquiryForm.name.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                    "
                    onkeypress="return /^[^0-9]+$/i.test(event.key)"
                    :placeholder="$t('LEASEINQUIRY.placeholder.writer')"
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>{{ $t('LEASEINQUIRY.labels.email') }}<span>*</span></label>
                  <input
                    type="text"
                    :readonly="isLoggedin"
                    v-model="leaseInquiryForm.email"
                    @input="
                      leaseInquiryForm.email = leaseInquiryForm.email.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                    "
                    :placeholder="$t('LEASEINQUIRY.placeholder.email')"
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>{{ $t('LEASEINQUIRY.labels.contact') }}<span>*</span></label>
                  <input
                    type="text"
                    onkeypress="return /[0-9]/i.test(event.key)"
                    maxlength="11"
                    :readonly="isLoggedin"
                    @input="formatContactNumber"
                    v-model="contact"
                    :placeholder="$t('LEASEINQUIRY.placeholder.contact')"
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>{{ $t('LEASEINQUIRY.labels.occupancyType') }}<span>*</span></label>
                  <select v-model="leaseInquiryForm.business_type">
                    <option disabled value="">
                      {{ $t('LEASEINQUIRY.placeholder.occupancyType') }}
                    </option>
                    <option v-for="lease in leaseList" :key="lease.value" :value="lease.value">
                      {{ lease.text }}
                    </option>
                  </select>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>{{ $t('LEASEINQUIRY.labels.desiredTime') }}<span>*</span></label>
                  <VueDatePicker
                    v-model="leaseInquiryForm.desired_move_in_date"
                    utc
                    :min-date="new Date()"
                    :clearable="false"
                    :locale="$t('lang.langId')"
                    :cancelText="$t('datePicker.cancel')"
                    :selectText="$t('datePicker.select')"
                    :enable-time-picker="false"
                    :placeholder="$t('LEASEINQUIRY.placeholder.desiredTime')"
                  ></VueDatePicker>
                  <!-- <input type="date" :min="minDate" v-model="leaseInquiryForm.desired_move_in_date"
                    placeholder="YYYY.MM.DD" /> -->
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>{{ $t('LEASEINQUIRY.labels.rentalArea') }}<span>*</span></label>
                  <input
                    type="text"
                    v-model="leaseInquiryForm.lease_area"
                    @input="
                      leaseInquiryForm.lease_area = leaseInquiryForm.lease_area.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                    "
                    :placeholder="$t('LEASEINQUIRY.placeholder.rentalArea')"
                  />
                </div>
              </div>
              <div class="col-12">
                <div class="form-group">
                  <label>{{ $t('LEASEINQUIRY.labels.sectors') }}<span>*</span></label>
                  <input
                    type="text"
                    v-model="leaseInquiryForm.sectors"
                    @input="
                      leaseInquiryForm.sectors = leaseInquiryForm.sectors.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                    "
                    :placeholder="$t('LEASEINQUIRY.placeholder.sectors')"
                  />
                </div>
              </div>
              <div class="col-12">
                <div class="form-group">
                  <label>{{ $t('LEASEINQUIRY.labels.title') }}<span>*</span></label>
                  <input
                    type="text"
                    v-model="leaseInquiryForm.title"
                    onkeypress="return /^[^0-9]+$/i.test(event.key)"
                    @input="
                      leaseInquiryForm.title = leaseInquiryForm.title.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                    "
                    :placeholder="$t('LEASEINQUIRY.placeholder.title')"
                  />
                </div>
              </div>
              <div class="col-12">
                <div class="form-group">
                  <label>{{ $t('LEASEINQUIRY.labels.detail') }} <span>*</span></label>
                  <textarea
                    :placeholder="$t('LEASEINQUIRY.placeholder.detail')"
                    @input="
                      leaseInquiryForm.description = leaseInquiryForm.description.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                    "
                    v-model="leaseInquiryForm.description"
                  ></textarea>
                </div>
              </div>
            </div>

            <div class="btn-group mt-60">
              <button type="button" @click="isConfirm = true" class="btn outline">
                {{ $t('LEASEINQUIRY.cancellationBtn') }}
              </button>
              <button type="submit" @click="requestLeaseInquiry" class="btn">
                {{ $t('LEASEINQUIRY.contactUsBtn') }}
              </button>
            </div>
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
    <ConfirmationModal
      :isConfirm="isConfirm"
      @confirm="$router.push({ name: 'Home' })"
      :cancelBtn="$t('CONFIRMATIONMODAL.cancelBtn')"
      :confirmBtn="$t('CONFIRMATIONMODAL.confirmBtn')"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.cancelInquiry') }}</h5>
      <p>{{ $t('CONFIRMATIONMODAL.cancelInquiryDescription') }}</p>
    </ConfirmationModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import TenantService from '../../services/API/TenantService'
import SimpleModal from '@/components/SimpleModal.vue'
import ConfirmationModal from '../../components/ConfimationModal.vue'
import validateLeaseInquiry from '../../validations/validateLeaseInquiry'
import BannerImage from '@/assets/images/tenants-banner.jpg'
import ConsentDescription from '@/components/ConsentDescription.vue'
import { store } from '@/store/index'
export default {
  name: 'LeaseInquiry',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal,
    ConfirmationModal,
    ConsentDescription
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
  watch: {
    getLangId() {
      this.getLeaseTypes()
    }
  },
  data() {
    return {
      banner: BannerImage,
      errorMsg: '',
      errorTitle: '',
      btnName: '',
      isOpen: false,
      isConfirm: false,
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'tenants',
          navigate: 'Home',
          isChild: 'Home'
        },
        {
          name: 'leaseInquiry',
          navigate: '',
          isChild: 'Tenants'
        }
      ],
      isAgree: '',
      isLoggedin: localStorage.getItem('access_token'),
      contact: '',
      leaseInquiryForm: {
        name: '',
        email: '',
        lease_area: '',
        title: '',
        contact_no: '',
        desired_move_in_date: '',
        business_type: '',
        user_id: '',
        description: '',
        sectors: ''
      },
      leaseList: [],
      validationIds: '',
      requestStatus: false
    }
  },
  created() {
    this.TenantService = new TenantService()
    this.getuserData()
    this.getLeaseTypes()
  },
  methods: {
    formatContactNumber() {
      // Assuming you want the format (XXX) XXX-XXXX for a US phone number
      const phoneNumber = this.contact.replace(/\D/g, '') // Remove any non-numeric characters
      const formattedPhoneNumber = phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      this.contact = formattedPhoneNumber
      return formattedPhoneNumber
    },

    getLeaseTypes() {
      try {
        this.TenantService.getLeaseInquiryTypes().then((res) => {
          this.leaseList = res.data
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
          this.$router.push({ name: 'Home' })
        }
      } catch (err) {
        console.log(err)
      }
    },
    getuserData() {
      try {
        if (!this.isLoggedin) {
          return
        } else {
          const userInfo = ['name', 'email', 'user_id']
          for (const key in this.leaseInquiryForm) {
            if (userInfo.includes(key)) {
              this.leaseInquiryForm[key] = localStorage.getItem(key)
            }
          }
          this.contact = localStorage.getItem('mobile')
          this.leaseInquiryForm.contact_no = localStorage.getItem('mobile')
          this.formatContactNumber()
        }
      } catch (err) {
        console.log('error', err)
      }
    },
    async requestLeaseInquiry() {
      try {
        if (this.$refs.checkbox.checked) {
          this.isAgree = 'checked'
        } else {
          this.isAgree = ''
        }
        this.leaseInquiryForm.desired_move_in_date =
          this.leaseInquiryForm.desired_move_in_date.split('T')[0]
        this.leaseInquiryForm.contact_no = this.contact
        const { isInvalid, error } = validateLeaseInquiry(this.leaseInquiryForm, {
          isAgree: this.isAgree
        })
        if (isInvalid) {
          this.btnName = 'Check'
          this.isOpen = true
          this.requestStatus = false
          this.validationIds = error
          this.errorMsg = ''
          console.log(error)
        } else {
          var self = this
          this.leaseInquiryForm.contact_no = this.contact.replace(/\D/g, '')
          this.TenantService.addLeaseInquiry(this.leaseInquiryForm)
            .then((response) => {
              console.log(response)
              self.btnName = 'Check'
              self.isOpen = true
              self.requestStatus = true
              ;(self.validationIds = ''), (self.errorTitle = response.title)
              self.errorMsg = response.message || 'Something went wrong'
              window.gtag('event', 'Lease_Inquiry_submission_Form', {
                event_category: 'Lease Inquiry submission',
                event_label: 'Lease Inquiry Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              self.btnName = 'Check'
              self.requestStatus = false
              self.validationIds = ''
              self.isOpen = true
              self.error = error
              self.errorTitle = error?.title
              self.errorMsg = error?.message
              window.gtag('event', 'Lease_Inquiry_submission_Form_Failed', {
                event_category: 'Lease Inquiry submission failed',
                event_label: 'Lease Inquiry Form'
              })
            })
        }
      } catch (err) {
        console.log(err)
      }
    }
  }
}
</script>
