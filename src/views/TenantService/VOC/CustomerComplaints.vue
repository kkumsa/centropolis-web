<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="tenant-service-home-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center" data-aos="fade-down">
        <h2>{{ $t('CUSTOMERCOMPLAINT.title') }}</h2>
        <h4>{{ $t('CUSTOMERCOMPLAINT.subTitle') }}</h4>
      </div>
      <div>
        <div class="signup-items">
          <div class="personal-cmnhead flex-heading">
            <h3>{{ $t('CUSTOMERCOMPLAINT.formTitle') }}</h3>
            <div class="important-star">
              <span>*</span>{{ $t('CUSTOMERCOMPLAINT.RequirdFormMsg') }}
            </div>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CUSTOMERCOMPLAINT.label.name') }} </label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="customerComplaint.name"
                  @input="
                    customerComplaint.name = customerComplaint.name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('CUSTOMERCOMPLAINT.placeholder.name')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CUSTOMERCOMPLAINT.label.tenantCompany') }} </label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="customerComplaint.company_name"
                  @input="
                    customerComplaint.company_name = customerComplaint.company_name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('CUSTOMERCOMPLAINT.placeholder.SelectcompanyName')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CUSTOMERCOMPLAINT.label.email') }}<span>*</span> </label>
                <input
                  type="text"
                  v-model="customerComplaint.email"
                  :placeholder="$t('CUSTOMERCOMPLAINT.placeholder.email')"
                  @input="
                    customerComplaint.email = customerComplaint.email.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('CUSTOMERCOMPLAINT.label.contactNo') }}<span>*</span> </label>
                <input
                  type="text"
                  onkeypress="return /[0-9]/i.test(event.key)"
                  maxlength="11"
                  v-model="contact"
                  @input="formatContactNumber"
                  :placeholder="$t('CUSTOMERCOMPLAINT.placeholder.contactNo')"
                />
              </div>
            </div>
            <div class="col-12">
              <div class="form-group">
                <label>{{ $t('CUSTOMERCOMPLAINT.label.title') }}<span>*</span> </label>
                <input
                  type="text"
                  v-model="customerComplaint.title"
                  onkeypress="return /^[^0-9]+$/i.test(event.key)"
                  @input="
                    customerComplaint.title = customerComplaint.title.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('CUSTOMERCOMPLAINT.placeholder.title')"
                />
              </div>
            </div>
            <div class="col-12">
              <div class="form-group">
                <label>{{ $t('CUSTOMERCOMPLAINT.label.detail') }} </label>
                <textarea
                  v-model="customerComplaint.description"
                  @input="
                    customerComplaint.description = customerComplaint.description.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('CUSTOMERCOMPLAINT.placeholder.detail')"
                ></textarea>
              </div>
            </div>
            <div class="col-12">
              <div class="form-group group-otr mb-0">
                <label class="form-group-left"
                >{{ $t('CUSTOMERCOMPLAINT.label.attachment') }}
                </label>
                <div class="form-group-right">
                  <div class="file-input">
                    <input
                      type="file"
                      accept="image/jpeg, image/png , image/gif, image/jpg, image/bmp"
                      @change="handleFileUpload"
                      name="file-input"
                      id="file-input"
                      class="file-input__input"
                    />
                    <label class="file-input__label" for="file-input">
                      {{ $t('CUSTOMERCOMPLAINT.label.fileUpload') }}
                      <span><img src="@/assets/icons/upload.svg" alt="" /></span>
                    </label>
                  </div>
                  <!--------Dotted class added only for important text, not for uploaded text----->
                  <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                    <div
                      v-for="(file, idx) in selectedFiles"
                      :key="file.name + idx"
                      style="display: flex; align-items: center;"
                      class="imp-txt"
                    >
                      {{ file.name }} ({{ (file.size / 1024).toFixed(1) }}) KB
                      <span style="cursor: pointer; margin-left: 8px;">
      <img src="@/assets/icons/cross-grey.svg" @click="selectedFiles.splice(idx, 1)" alt="삭제" />
    </span>
                    </div>
                  </div>
                  <p v-if="selectedFiles.length === 0" class="imp-txt dotted">
                    {{ $t('CUSTOMERCOMPLAINT.label.attachDescription') }}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div class="btn-group mt-60">
            <button type="button" @click="requestAddComplaint" class="btn">
              {{ $t('CUSTOMERCOMPLAINT.applybtn') }}
            </button>
          </div>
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
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import VocService from '@/services/API/VocService.js'
import SimpleModal from '@/components/SimpleModal.vue'
import validateCustomerComplaint from '@/validations/validateCustomerComplaint'
import BannerImage from '@/assets/images/amenities-banner.jpg'
import { store } from '@/store/index'
import AuthenticationService from '@/services/API/AuthenticationSevice'
import CompanyService from '@/services/API/CompanyService'

export default {
  name: 'CustomerComplaints',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },
  watch: {
    getLangId() {
      this.getComplaintType()
      this.updateProfileData()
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
      selectedFiles: [],
      errorMsg: '',
      errorTitle: '',
      isOpen: false,
      parent_complaint_id: this.$route.params.id,
      contact: '',
      customerComplaint: {
        name: '',
        email: '',
        type: '',
        floor: '',
        title: '',
        description: '',
        mobile: '',
        file_names: [], // image only
        company_name: ''
      },
      complaintList: [],
      company_id: localStorage.getItem('company_id'),
      floorList: []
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
    handleFileUpload(event) {
      const file = event.target.files[0]
      const allowedSize = 2 * 1024 * 1024 // 2 MB

      // Validate file type and size
      if (!file.type.startsWith('image/')) {
        this.isOpen = true
        this.validationIds = {
          uploadImage: 'Please select an image file'
        }
        this.requestStatus = false
        this.errorMsg = ''
        return
      }

      if (file.size > allowedSize) {
        this.isOpen = true
        this.validationIds = {
          uploadImageLimit: 'Please select an image file smaller than 2 MB'
        }
        this.requestStatus = false
        this.errorMsg = ''
        return
      }
      // Do something with the valid image file, such as displaying it in the UI or sending it to a server.
      // Set selected file and preview URL
      this.selectedFiles.push(file);
      this.customerComplaint.file_names = this.selectedFiles
    },
    async getComplaintType() {
      try {
        await this.VocService.getComplaintType().then((res) => {
          console.log('res', res)
          this.complaintList = res.data
        })
      } catch (err) {
        console.log('err', err)
      }
    },
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then((response) => {
          const userInfo = ['name', 'email', 'mobile', 'company_name']
          for (const key in this.customerComplaint) {
            if (userInfo.includes(key)) {
              this.customerComplaint[key] = response[key]
            }
            this.contact = response['mobile']
            this.formatContactNumber()
          }
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestAddComplaint() {
      try {
        this.customerComplaint.mobile = this.contact
        const { isInvalid, error } = validateCustomerComplaint(this.customerComplaint)
        if (isInvalid) {
          this.requestStatus = false
          this.isOpen = true
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this
          const formData = new FormData()
          if (Number(this.$route.params.id)) {
            formData.append('parent_complaint_id', this.parent_complaint_id)
          }
          formData.append('name', this.customerComplaint.name)
          formData.append('email', this.customerComplaint.email)
          //formData.append('floor', this.customerComplaint.floor)
          if (this.customerComplaint.file_names) {
            for(let i = 0; i < this.customerComplaint.file_names.length; i++) {
              formData.append('file_name', this.customerComplaint.file_names[i])
            }
            //formData.append('file_name', this.customerComplaint.file_names)
          }
          //formData.append('type', this.customerComplaint.type)
          formData.append('title', this.customerComplaint.title)
          formData.append('description', this.customerComplaint.description)
          formData.append('mobile', this.contact.replace(/\D/g, ''))
          this.VocService.addComplaint(formData)
            .then((res) => {
              this.requestStatus = true
              this.isOpen = true
              this.validationIds = ''
              this.errorTitle = res.title
              this.errorMsg = res.message
              window.gtag('event', 'VOC_Inconvenience_submission_Form', {
                event_category: 'Voc Inconvenience submission',
                event_label: 'Voc Inconvenience Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.validationIds = ''
              this.requestStatus = false
              self.isOpen = true
              self.errorTitle = error?.title
              self.errorMsg = error?.message
              window.gtag('event', 'VOC_Inconvenience_submission_Form_Failed', {
                event_category: 'Voc Inconvenience submission failed',
                event_label: 'Voc Inconvenience Form'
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
        this.CompanyService.getFloorById({ company_id: this.company_id })
          .then((res) => {
            this.floorList = res.data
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
    this.getFloorById()
    this.updateProfileData()
    this.getComplaintType()
  }
}
</script>
