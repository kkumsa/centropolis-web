<template>
  <div class="inner-wrapper">
    <div class="signup-panel cmn-main-gap">
      <div class="container">
        <div class="cmn-hdr text-center">
          <h2>{{ $t('SIGNUP.SignUpTitle') }}</h2>
          <h4>{{ $t('SIGNUP.SignUpSubTitle') }}</h4>
        </div>
        <div>
          <div class="signup-lease-cmn-body">
            <div class="signup-items">
              <div class="personal-cmnhead top-cmnhead">
                <h3>{{ $t('SIGNUP.ConsentTitle') }}</h3>
              </div>
              <!-- <div class="personal-inform" v-html='$t("SIGNUP.ConsentDescription")'>

              </div> -->
              <ConsentDescription />
              <div class="form_input_check big-check">
                <label>
                  <input type="checkbox" ref="checkbox" value="check" />
                  <span> {{ $t('SIGNUP.AgreeTitle') }}</span>
                </label>
              </div>
            </div>
            <div class="border"></div>
            <div class="signup-items">
              <div class="personal-cmnhead flex-heading">
                <h3>{{ $t('SIGNUP.FormTitle') }}</h3>
                <div class="important-star"><span>*</span>{{ $t('SIGNUP.RequirdFormMsg') }}</div>
              </div>
              <div class="col-row col-form-row">
                <div class="col-6">
                  <div class="form-group">
                    <label>{{ $t('SIGNUP.Label.CompanyName') }}<span>*</span></label>
                    <select v-model="signupForm.company_id" @change="getFloorById">
                      <option value="" disabled>
                        {{ $t('SIGNUP.Placeholder.SelectcompanyName') }}
                      </option>
                      <option
                        v-for="company in companyList"
                        :key="company.company_id"
                        :value="company.company_id"
                      >
                        {{ company.company_name }}
                      </option>
                    </select>
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label>{{ $t('SIGNUP.Label.Floor') }}<span>*</span></label>
                    <select v-model="signupForm.floor">
                      <option value="" disabled>
                        {{ $t('SIGNUP.Placeholder.SelectcompanyFloor') }}
                      </option>
                      <option v-for="floor in floorList" :key="floor.floor" :value="floor.floor">
                        {{ floor.floor }}
                      </option>
                    </select>
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label>{{ $t('SIGNUP.Label.Name') }} <span>*</span></label>
                    <input
                      type="text"
                      :placeholder="$t('SIGNUP.Placeholder.Name')"
                      onkeypress="return /^[^0-9]+$/i.test(event.key)"
                      @input="
                        signupForm.name = signupForm.name.replace(
                          /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                          ''
                        )
                      "
                      v-model="signupForm.name"
                    />
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label>{{ $t('SIGNUP.Label.Id') }} <span>*</span></label>
                    <div class="id-place">
                      <input
                        type="text"
                        :placeholder="$t('SIGNUP.Placeholder.Id')"
                        @input="
                          signupForm.username = signupForm.username.replace(
                            /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                            ''
                          )
                        "
                        v-model="signupForm.username"
                      />
                      <img
                        v-if="isVerified"
                        src="@/assets/icons/tick.svg"
                        height="20"
                        width="20"
                        alt=""
                      />
                      <button type="button" class="btn outline outline-red" @click="verifyUsername">
                        {{ $t('SIGNUP.VerifyBtn') }}
                      </button>
                    </div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label
                      >{{ $t('SIGNUP.Label.Password') }} <span>*</span>
                      <div class="tooltip">
                        <img src="@/assets/icons/tooltip_circle.svg" />
                        <ul class="tooltiptext complaient_category">
                          <li>
                            {{ $t('SIGNUP.Label.toolTipDescriptionPassword') }}
                          </li>
                        </ul>
                      </div>
                    </label>
                    <input
                      type="password"
                      :placeholder="$t('SIGNUP.Placeholder.Password')"
                      v-model="signupForm.password"
                    />
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label>
                      {{ $t('SIGNUP.Label.VerifyPassword') }}
                      <span>*</span></label
                    >
                    <input
                      type="password"
                      :placeholder="$t('SIGNUP.Placeholder.VerifyPassword')"
                      v-model="signupForm.confirm_password"
                    />
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label>{{ $t('SIGNUP.Label.Email') }} <span>*</span></label>
                    <input
                      type="email"
                      :placeholder="$t('SIGNUP.Placeholder.Email')"
                      @input="
                        signupForm.email = signupForm.email.replace(
                          /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                          ''
                        )
                      "
                      v-model="signupForm.email"
                    />
                  </div>
                </div>
                <div class="col-6">
                  <div class="form-group">
                    <label>{{ $t('SIGNUP.Label.ContactNo') }} <span>*</span></label>
                    <input
                      type="text"
                      onkeypress="return /[0-9]/i.test(event.key)"
                      maxlength="11"
                      :placeholder="$t('SIGNUP.Placeholder.ContactNo')"
                      v-model="contact"
                      @input="formatContactNumber"
                    />
                  </div>
                </div>
                <div class="col-12">
                  <div class="form-group">
                    <label>{{ $t('SIGNUP.Label.Gender') }} </label>
                    <div class="form_input_check form-inline">
                      <label>
                        <input type="radio" name="성별" value="m" v-model="signupForm.gender" />
                        <span> {{ $t('SIGNUP.Label.Male') }}</span>
                      </label>
                      <label>
                        <input type="radio" name="성별" value="f" v-model="signupForm.gender" />
                        <span> {{ $t('SIGNUP.Label.Female') }}</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div class="btn-group mt-60">
                <button type="button" class="btn outline" @click="isConfirm = true">
                  {{ $t('SIGNUP.CancelBtn') }}
                </button>
                <button type="button" class="btn" @click="signUp">
                  {{ $t('SIGNUP.SignUpBtn') }}
                </button>
              </div>
              <div class="important-txt mt-60">
                <span class="import-icon">!</span>
                {{ $t('SIGNUP.WarnMsg') }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <ConfirmationModal
      :isConfirm="isConfirm"
      :cancelBtn="$t('CONFIRMATIONMODAL.cancelBtn')"
      :confirmBtn="$t('CONFIRMATIONMODAL.loginBtn')"
      @confirm="$router.push({ name: 'Login' })"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.signUpConfirmTitle') }}</h5>
      <p>{{ $t('CONFIRMATIONMODAL.signUpConfirmDescription') }}</p>
    </ConfirmationModal>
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
import CompanyService from '@/services/API/CompanyService'
import AuthenticationService from '@/services/API/AuthenticationSevice'
import { validateUsername, validateSignup } from '@/validations/validateSignup'
import SimpleModal from '@/components/SimpleModal.vue'
import ConsentDescription from '@/components/ConsentDescription.vue'
import ConfirmationModal from '../../components/ConfimationModal.vue'
import gettingIP from '@/config/gettingIP'
import { store } from '@/store/index'
export default {
  name: 'SignUp',
  components: {
    SimpleModal,
    ConfirmationModal,
    ConsentDescription
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },
  watch: {
    getLangId() {
      this.getCompaniesData()
      this.key++
    }
  },
  data() {
    return {
      key: 1,
      isConfirm: false,
      validationIds: '',
      isAgree: '',
      errorMsg: '',
      errorTitle: '',
      btnName: '',
      isVerified: false,
      isOpen: false,
      companyList: [],
      floorList: [],
      contact: '',
      signupForm: {
        company_id: '',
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
  methods: {
    formatContactNumber() {
      // Assuming you want the format (XXX) XXX-XXXX for a US phone number
      const phoneNumber = this.contact.replace(/\D/g, '') // Remove any non-numeric characters
      const formattedPhoneNumber = phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      this.contact = formattedPhoneNumber
      return formattedPhoneNumber
    },
    close() {
      try {
        if (this.btnName === 'Check') {
          this.isOpen = false
        } else {
          this.$router.push({ name: 'Login' })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async getCompaniesData() {
      try {
        this.CompanyService.getCompanies({ show_in_signup: 'y' })
          .then((res) => {
            this.companyList = res.company_list.filter((el) => el.status === 'active')
          })
          .catch((err) => {
            console.log('err', err)
          })
      } catch (err) {
        console.log('err', err)
      }
    },
    async getFloorById() {
      try {
        this.CompanyService.getFloorById({
          company_id: this.signupForm.company_id
        })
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
          username: this.signupForm.username
        })
        if (isInvalid) {
          this.btnName = 'Check'
          this.isOpen = true
          this.isVerified = false
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this
          this.AuthenticationService.verifyUsername({
            username: this.signupForm.username
          })
            .then((res) => {
              console.log('response', res)
              this.isVerified = true
            })
            .catch((err) => {
              self.validationIds = ''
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
    async signUp() {
      try {
        if (this.$refs.checkbox.checked) {
          this.isAgree = 'checked'
        } else {
          this.isAgree = ''
        }
        this.signupForm.mobile = this.contact
        const { isInvalid, error } = validateSignup(this.signupForm, {
          isVerified: this.isVerified,
          isAgree: this.isAgree
        })
        if (isInvalid) {
          this.btnName = 'Check'
          this.isOpen = true
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this
          this.signupForm.mobile = this.signupForm.mobile.replace(/\D/g, '')
          this.AuthenticationService.signUp(this.signupForm)
            .then((response) => {
              console.log(response)
              self.validationIds = ''
              self.btnName = 'BackToLogin'
              self.isOpen = true
              self.errorTitle = response.title
              self.errorMsg = response.message || 'Something went wrong'
              // window.location = '/';
              // self.$router.push({ name: 'Home' })
            })
            .catch((err) => {
              const error = err?.response?.data
              self.validationIds = ''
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
    this.AuthenticationService = new AuthenticationService()
    this.getCompaniesData()
    this.signupForm.ip_address = await gettingIP()
  }
}
</script>

<style scoped>
input[type='radio']:checked + span:before {
  background: #cc6047;
  border-color: #cc6047;
}
</style>
