<template>
  <div class="inner-wrapper">
    <Breadcrumb :links="breadcrumbData" />
    <div class="cmn-main-gap">
      <div class="container">
        <div class="cmn-hdr text-center">
          <h2>{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.pageTitle') }}</h2>
        </div>
        <form>
          <div class="signup-lease-cmn-body">
            <div class="signup-items">
              <div class="personal-cmnhead flex-heading">
                <h3>
                  {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.formTitle') }}
                </h3>
                <p class="important-star">
                  <span>*</span>
                  {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.RequirdFormMsg') }}
                </p>
              </div>
              <div class="col-row col-form-row">
                <div class="col-6">
                  <div class="form-group">
                    <label
                      >{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.CompanyName') }}
                      <span>*</span></label
                    >
                    <input
                      type="text"
                      v-model="addForm.company_name"
                      :readonly="true"
                      onkeypress="return /^[^0-9]+$/i.test(event.key)"
                      @input="
                        addForm.company_name = addForm.company_name.replace(
                          /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                          ''
                        )
                      "
                      :placeholder="$t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Placeholder.Name')"
                    />
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label
                      >{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.Floor') }}
                      <span>*</span></label
                    >
                    <select v-model="addForm.floor">
                      <option value="">
                        {{
                          $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Placeholder.SelectcompanyFloor')
                        }}
                      </option>
                      <option v-for="floor in floorList" :key="floor.floor" :value="floor.floor">
                        {{ floor.floor }}
                      </option>
                    </select>
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label
                      >{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.Name')
                      }}<span>*</span></label
                    >
                    <input
                      type="text"
                      v-model="addForm.name"
                      onkeypress="return /^[^0-9]+$/i.test(event.key)"
                      @input="
                        addForm.name = addForm.name.replace(
                          /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                          ''
                        )
                      "
                      :placeholder="$t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Placeholder.Name')"
                    />
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label
                      >{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.Id') }}
                      <span>*</span>
                    </label>
                    <div class="id-place">
                      <input
                        type="text"
                        v-model="addForm.username"
                        @input="
                          addForm.username = addForm.username.replace(
                            /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                            ''
                          )
                        "
                        :placeholder="$t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Placeholder.Id')"
                      />
                      <img
                        v-if="isVerified"
                        src="@/assets/icons/tick.svg"
                        height="20"
                        width="20"
                        alt=""
                      />
                      <button type="button" class="btn outline outline-red" @click="verifyUsername">
                        {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.verifyBtn') }}
                      </button>
                    </div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label
                      >{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.Password') }}
                      <span>*</span></label
                    >
                    <input
                      type="password"
                      v-model="addForm.password"
                      :placeholder="
                        $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Placeholder.Password')
                      "
                    />
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label
                      >{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.VerifyPassword')
                      }}<span>*</span></label
                    >
                    <input
                      type="password"
                      v-model="addForm.confirm_password"
                      :placeholder="
                        $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Placeholder.VerifyPassword')
                      "
                    />
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label
                      >{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.Email') }}<span>*</span>
                    </label>
                    <input
                      type="text"
                      v-model="addForm.email"
                      @input="
                        addForm.email = addForm.email.replace(
                          /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                          ''
                        )
                      "
                      :placeholder="$t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Placeholder.Email')"
                    />
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label
                      >{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.ContactNo')
                      }}<span>*</span>
                    </label>
                    <input
                      type="text"
                      v-model="contact"
                      onkeypress="return /[0-9]/i.test(event.key)"
                      maxlength="11"
                      @input="formatContactNumber"
                      :placeholder="
                        $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Placeholder.ContactNo')
                      "
                    />
                  </div>
                </div>
                <div class="col-12">
                  <div class="form-group">
                    <label>{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.Gender') }}</label>
                    <div class="form_input_check form-inline">
                      <label>
                        <input
                          type="radio"
                          :name="$t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.Male')"
                          value="m"
                          v-model="addForm.gender"
                        />
                        <span> {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.Male') }}</span>
                      </label>
                      <label>
                        <input
                          type="radio"
                          :name="$t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.Female')"
                          value="f"
                          v-model="addForm.gender"
                        />
                        <span> {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.Label.Female') }}</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div class="btn-group mt-60">
                <button
                  type="button"
                  class="btn outline"
                  @click="$router.push({ name: 'EmployeeManagement' })"
                >
                  {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.beforeBtn') }}
                </button>
                <button type="button" class="btn" @click="requestAddEmployee">
                  {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.ADDEMPLOYEE.saveBtn') }}
                </button>
              </div>
            </div>
          </div>
        </form>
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
import Breadcrumb from '@/components/Breadcrumb.vue'
import SimpleModal from '@/components/SimpleModal.vue'
import CompanyService from '@/services/API/CompanyService'
import EmployeesService from '../../../services/API/EmployeesService'
import AuthenticationService from '@/services/API/AuthenticationSevice'
import { validateUsername, validateAddEmployee } from '@/validations/validateEmployeeAdd'
import gettingIP from '@/config/gettingIP'
import { store } from '@/store/index'
export default {
  name: 'EmployeeRegistration',
  components: {
    Breadcrumb,
    SimpleModal
  },
  data() {
    return {
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'myPage',
          navigate: 'MyPage',
          isChild: 'Home'
        },
        {
          name: 'staffManagement',
          navigate: '',
          isChild: 'MyPage'
        }
      ],
      validationIds: '',
      requestStatus: false,
      isAgree: '',
      errorMsg: '',
      errorTitle: '',
      btnName: '',
      isVerified: false,
      isOpen: false,
      companyList: [],
      floorList: [],
      contact: '',
      addForm: {
        company_name: localStorage.getItem('company_name_en'),
        floor: '',
        ip_address: '',
        name: '',
        email: '',
        mobile: '',
        username: '',
        gender: '',
        password: '',
        confirm_password: '',
        platform: 'web'
      }
    }
  },
  watch: {
    getLangId() {
      this.updateProfileData()
    }
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },
  methods: {
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then((response) => {
          const userInfo = ['name', 'email', 'mobile', 'company_name']
          for (const key in this.addForm) {
            if (userInfo.includes(key)) {
              this.addForm[key] = response[key]
            }
            this.contact = response['mobile']
            this.formatContactNumber()
          }
        })
      } catch (err) {
        console.log(err)
      }
    },
    formatContactNumber() {
      // Assuming you want the format (XXX) XXX-XXXX for a US phone number
      const phoneNumber = this.contact.replace(/\D/g, '') // Remove any non-numeric characters
      const formattedPhoneNumber = phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      this.contact = formattedPhoneNumber
      return formattedPhoneNumber
    },
    close() {
      try {
        if (Object.keys(this.validationIds).length || !this.requestStatus) {
          this.isOpen = false
        } else {
          this.$router.push({ name: 'EmployeeManagement' })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async getFloorById() {
      try {
        const company_id = localStorage.getItem('company_id')
        this.CompanyService.getFloorById({ company_id: company_id })
          .then((res) => {
            this.floorList = res.data
          })
          .catch((err) => {
            console.log(err)
          })
      } catch (err) {
        console.log(err)
      }
    },
    async verifyUsername() {
      try {
        const { isInvalid, error } = validateUsername({
          username: this.addForm.username
        })
        if (isInvalid) {
          this.btnName = 'Check'
          this.isOpen = true
          this.isVerified = false
          this.requestStatus = false
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this
          this.AuthenticationService.verifyUsername({
            username: this.addForm.username
          })
            .then((res) => {
              console.log('response', res)
              this.isVerified = true
            })
            .catch((err) => {
              self.validationIds = ''
              this.requestStatus = false
              const error = err?.response?.data
              this.btnName = 'Check'
              self.isOpen = true
              self.errorMsg = error?.message
            })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async requestAddEmployee() {
      try {
        delete this.addForm.company_name
        this.addForm.mobile = this.contact
        const { isInvalid, error } = validateAddEmployee(this.addForm, {
          isVerified: this.isVerified
        })
        if (isInvalid) {
          this.btnName = 'Check'
          this.requestStatus = false
          this.isOpen = true
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this
          this.addForm.mobile = this.contact.replace(/\D/g, '')
          this.EmployeesService.addEmployee(this.addForm)
            .then((response) => {
              console.log(response)
              self.validationIds = ''
              this.requestStatus = true
              self.btnName = 'Check'
              self.isOpen = true
              self.errorTitle = response.title
              self.errorMsg = response.message || 'Something went wrong'
              // window.location = '/';
              // self.$router.push({ name: 'Home' })
            })
            .catch((err) => {
              const error = err?.response?.data
              self.validationIds = ''
              this.requestStatus = false
              self.btnName = 'Check'
              self.isOpen = true
              self.errorTitle = error?.title
              self.errorMsg = error?.message
            })
        }
      } catch (err) {
        console.log(err)
      }
    }
  },
  async created() {
    this.CompanyService = new CompanyService()
    this.EmployeesService = new EmployeesService()
    this.AuthenticationService = new AuthenticationService()
    this.getFloorById()
    this.addForm.ip_address = await gettingIP()
  }
}
</script>
