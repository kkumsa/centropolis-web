<template>
  <div class="inner-wrapper">
    <Breadcrumb :links="breadcrumbData" />
    <div class="tenant-company-staff-panel cmn-main-gap">
      <div class="container">
        <div class="cmn-hdr cmn-font text-center">
          <h2>{{ $t('MYPAGE.EDITINFO.title') }}</h2>
        </div>
        <div class="company-staff-tab-block">
          <form method="">
            <TabWrapper @selectedTab="switchTab" :activeTab="activeTab">
              <Tabs title="changePersonalInformation">
                <div class="personal-cmnhead">
                  <h3>
                    {{ $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.changePersonalInformation') }}
                  </h3>
                </div>

                <div class="col-row col-form-row">
                  <div class="col-6">
                    <div class="form-group">
                      <label>{{
                        $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.labels.name')
                      }}</label>
                      <input
                        type="text"
                        :readonly="true"
                        v-model="personalInfo.name"
                        @input="
                          personalInfo.name = personalInfo.name.replace(
                            /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                            ''
                          )
                        "
                        :placeholder="
                          $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.placeholder.name')
                        "
                      />
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group">
                      <label
                        >{{ $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.labels.id') }}
                      </label>
                      <input
                        type="text"
                        :readonly="true"
                        v-model="personalInfo.username"
                        @input="
                          personalInfo.username = personalInfo.username.replace(
                            /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                            ''
                          )
                        "
                        :placeholder="
                          $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.placeholder.id')
                        "
                      />
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group">
                      <label
                        >{{ $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.labels.tenantCompany') }}
                      </label>
                      <input
                        type="text"
                        :readonly="true"
                        v-model="personalInfo.company_name"
                        @input="
                          personalInfo.company_name = personalInfo.company_name.replace(
                            /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                            ''
                          )
                        "
                        :placeholder="
                          $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.placeholder.tenantCompany')
                        "
                      />
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group">
                      <label
                        >{{ $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.labels.gender') }}
                      </label>
                      <input
                        type="text"
                        :readonly="true"
                        v-model="personalInfo.gender"
                        @input="
                          personalInfo.gender = personalInfo.gender.replace(
                            /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                            ''
                          )
                        "
                        :placeholder="
                          $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.placeholder.gender')
                        "
                      />
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group">
                      <label
                        >{{ $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.labels.contactNo') }}
                      </label>
                      <input
                        type="text"
                        onkeypress="return /[0-9]/i.test(event.key)"
                        maxlength="11"
                        v-model="contact"
                        @input="formatContactNumber"
                        :placeholder="
                          $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.placeholder.contactNo')
                        "
                      />
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group">
                      <label
                        >{{ $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.labels.email') }}
                      </label>
                      <input
                        type="text"
                        v-model="personalInfo.email"
                        @input="
                          personalInfo.email = personalInfo.email.replace(
                            /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                            ''
                          )
                        "
                        :placeholder="
                          $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.placeholder.email')
                        "
                      />
                    </div>
                  </div>
                </div>

                <div class="btn-group mt-60">
                  <button type="button" @click="requestUpdateInfo" class="btn">
                    {{ $t('MYPAGE.EDITINFO.CHANGEPERSONALINFORMATION.saveBtn') }}
                  </button>
                </div>
              </Tabs>
              <Tabs title="changePassword">
                <div class="personal-cmnhead">
                  <h3>
                    {{ $t('MYPAGE.EDITINFO.CHANGEPASSWORD.changePassword') }}
                  </h3>
                </div>

                <div class="col-row col-form-row pb-12">
                  <div class="col-6">
                    <div class="form-group">
                      <label>{{ $t('MYPAGE.EDITINFO.CHANGEPASSWORD.labels.emailID') }}</label>
                      <input
                        type="text"
                        v-model="credentialInfo.email"
                        :readonly="true"
                        @input="
                          credentialInfo.email = credentialInfo.email.replace(
                            /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                            ''
                          )
                        "
                        :placeholder="$t('MYPAGE.EDITINFO.CHANGEPASSWORD.placeholder.emailID')"
                      />
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group">
                      <label>{{
                        $t('MYPAGE.EDITINFO.CHANGEPASSWORD.labels.currentPassword')
                      }}</label>
                      <input
                        type="password"
                        v-model="credentialInfo.old_password"
                        :placeholder="
                          $t('MYPAGE.EDITINFO.CHANGEPASSWORD.placeholder.currentPassword')
                        "
                      />
                    </div>
                  </div>
                </div>
                <div class="col-row col-form-row">
                  <div class="col-6">
                    <div class="form-group">
                      <label>{{ $t('MYPAGE.EDITINFO.CHANGEPASSWORD.labels.newPassword') }} </label>
                      <input
                        type="password"
                        v-model="credentialInfo.password"
                        :placeholder="$t('MYPAGE.EDITINFO.CHANGEPASSWORD.placeholder.newPassword')"
                      />
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group">
                      <label
                        >{{ $t('MYPAGE.EDITINFO.CHANGEPASSWORD.labels.newPasswordConfirmation') }}
                      </label>
                      <input
                        type="password"
                        v-model="credentialInfo.confirm_password"
                        :placeholder="
                          $t('MYPAGE.EDITINFO.CHANGEPASSWORD.placeholder.newPasswordConfirmation')
                        "
                      />
                    </div>
                  </div>
                </div>

                <div class="btn-group mt-60">
                  <button type="button" @click="requestUpdatePassword" class="btn">
                    {{ $t('MYPAGE.EDITINFO.CHANGEPASSWORD.saveBtn') }}
                  </button>
                </div>
              </Tabs>
            </TabWrapper>
          </form>
        </div>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.Check`)" @close="isOpen = false">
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
import TabWrapper from '@/components/TabWrapper.vue'
import Tabs from '@/components/Tabs.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import AuthenticationService from '../../../services/API/AuthenticationSevice'
import {
  validateUpdatePersonalInfo,
  validateUpatePassword
} from '../../../validations/validateEditInfo'
import SimpleModal from '../../../components/SimpleModal.vue'
import { store } from '@/store/index'
export default {
  name: 'EditMemberInformationTenantManager',
  components: {
    Tabs,
    TabWrapper,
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
      this.updateProfileData()
    }
  },
  data() {
    return {
      activeTab: 'changePersonalInformation',
      validationIds: '',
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
          name: 'editMemberInformation',
          navigate: '',
          isChild: 'MyPage'
        }
      ],
      isOpen: false,
      btnName: '',
      errorTitle: '',
      errorMsg: '',
      contact: '',
      personalInfo: {
        name: '',
        username: '',
        company_name: '',
        email: '',
        mobile: '',
        gender: ''
      },
      credentialInfo: {
        email: localStorage.getItem('email'),
        old_password: '',
        password: '',
        confirm_password: ''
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
    switchTab(tab) {
      try {
        this.activeTab = tab
      } catch (err) {
        console.log(err)
      }
    },
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then((response) => {
          localStorage.setItem('mobile', response.mobile)
          localStorage.setItem('email', response.email)
          // localStorage.setItem('gender', response.display_gender)
          // localStorage.setItem('company_name', response.company_name)
          this.personalInfo.company_name = response.company_name
          this.personalInfo.gender = response.display_gender
          this.credentialInfo.email = response.email
        })
      } catch (err) {
        console.log(err)
      }
    },
    requestUpdateInfo() {
      try {
        this.personalInfo.mobile = this.contact
        let data = {
          email: this.personalInfo.email,
          mobile: this.personalInfo.mobile
        }
        const { isInvalid, error } = validateUpdatePersonalInfo(data)
        if (isInvalid) {
          this.isOpen = true
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this
          data.mobile = data.mobile.replace(/\D/g, '')
          this.AuthenticationService.updatePersonInfo(data)
            .then((response) => {
              this.updateProfileData()
              self.isOpen = true
              self.validationIds = ''
              self.errorTitle = response.title
              self.errorMsg = response.message || 'Something went wrong'
            })
            .catch((err) => {
              self.validationIds = ''
              const error = err?.response?.data
              self.isOpen = true
              self.errorTitle = error?.title
              self.errorMsg = error?.message
            })
        }
      } catch (err) {
        console.log(err)
      }
    },
    requestUpdatePassword() {
      try {
        let data = {
          email: this.credentialInfo.email,
          old_password: this.credentialInfo.old_password,
          password: this.credentialInfo.password,
          confirm_password: this.credentialInfo.confirm_password
        }
        const { isInvalid, error } = validateUpatePassword(data)
        if (isInvalid) {
          this.isOpen = true
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this
          this.AuthenticationService.updatePassword(data)
            .then((response) => {
              self.isOpen = true
              self.validationIds = ''
              self.errorTitle = response.title
              self.errorMsg = response.message || 'Something went wrong'
            })
            .catch((err) => {
              self.validationIds = ''
              const error = err?.response?.data
              self.isOpen = true
              self.errorTitle = error?.title
              self.errorMsg = error?.message
            })
        }
      } catch (err) {
        console.log(err)
      }
    },
    getuserData() {
      const userInfo = ['name', 'email', 'mobile', 'company_name', 'gender', 'username']
      try {
        for (const key in this.personalInfo) {
          if (userInfo.includes(key)) {
            this.personalInfo[key] = localStorage.getItem(key)
          }
        }
        this.contact = localStorage.getItem('mobile')
        this.personalInfo.mobile = localStorage.getItem('mobile')
        this.formatContactNumber()
      } catch (err) {
        console.log('error', err)
      }
    }
  },
  created() {
    this.AuthenticationService = new AuthenticationService()
    this.getuserData()
    this.updateProfileData()
  }
}
</script>
