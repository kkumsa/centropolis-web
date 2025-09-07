<template>
  <div class="inner-wrapper">
    <div class="findid-panel cmn-main-gap">
      <div class="findidbox">
        <div class="small-container">
          <div>
            <TabWrapper @selectedTab="switchTab" :activeTab="activeTab">
              <Tabs title="findId">
                <div class="findid-top text-center mb-60">
                  <h4>{{ $t('FINDID.FindIdTitle') }}</h4>
                  <h2>{{ $t('FINDID.FindIdSubTitle') }}</h2>
                </div>
                <div class="findid-body">
                  <div class="form-group mb-0">
                    <label>{{ $t('FINDID.Email') }}</label>
                    <input
                      type="text"
                      :placeholder="$t('FINDID.Placeholder.EmailPlaceholder')"
                      v-model="email"
                      @input="
                        email = email.replace(
                          /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                          ''
                        )
                      "
                    />
                  </div>

                  <button type="submit" class="btn full-btn mt-60" @click="requestId">
                    {{ $t('FINDID.FindIdBtn') }}
                  </button>
                </div>
              </Tabs>
              <Tabs title="findPassword">
                <div class="findid-top text-center mb-60">
                  <h4>{{ $t('FINDPASSWORD.FindPasswordTitle') }}</h4>
                  <h2>{{ $t('FINDPASSWORD.FindPasswordSubTitle') }}</h2>
                </div>
                <div class="findid-body">
                  <div class="col-row col-form-row">
                    <div class="col-12">
                      <div class="form-group">
                        <label>{{ $t('FINDPASSWORD.Id') }}</label>
                        <input
                          type="text"
                          :placeholder="$t('FINDPASSWORD.Placeholder.IdPlaceholder')"
                          v-model="findPassword.username"
                          @input="
                            findPassword.username = findPassword.username.replace(
                              /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                              ''
                            )
                          "
                        />
                      </div>
                    </div>
                    <div class="col-12">
                      <div class="form-group">
                        <label>{{ $t('FINDPASSWORD.Email') }}</label>
                        <input
                          type="text"
                          :placeholder="$t('FINDPASSWORD.Placeholder.EmailPlaceholder')"
                          v-model="findPassword.email"
                          @input="
                            findPassword.email = findPassword.email.replace(
                              /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                              ''
                            )
                          "
                        />
                      </div>
                    </div>
                  </div>
                  <button type="submit" class="btn full-btn mt-60" @click="requestPassword">
                    {{ $t('FINDPASSWORD.FindPasswordBtn') }}
                  </button>
                </div>
              </Tabs>
            </TabWrapper>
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
import AuthenticationService from '@/services/API//AuthenticationSevice'
import SimpleModal from '@/components/SimpleModal.vue'
import validateFindPassword from '@/validations/validateFindPassword'
import validateFindId from '@/validations/validateFindId'
// import LoginBanner from '@/components/LoginBanner.vue';
import TabWrapper from '@/components/TabWrapper.vue'
import Tabs from '@/components/Tabs.vue'
export default {
  name: 'FindId',
  components: {
    // LoginBanner,
    SimpleModal,
    Tabs,
    TabWrapper
  },
  data() {
    return {
      activeTab: 'findId',
      validationIds: '',
      email: '',
      findPassword: {
        username: '',
        email: ''
      },
      errorMsg: '',
      errorTitle: '',
      isOpen: false,
      btnName: ''
    }
  },
  created() {
    this.activeTab = this.$route.params.tab || 'findId'
    this.AuthenticationService = new AuthenticationService()
  },
  methods: {
    switchTab(tab) {
      try {
        this.activeTab = tab
      } catch (err) {
        console.log(err)
      }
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
    async requestId() {
      try {
        let credentials = {
          email: this.email
        }
        const { isInvalid, error } = validateFindId(credentials)
        if (isInvalid) {
          this.btnName = 'Check'
          this.isOpen = true
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this
          self.AuthenticationService.requestId(credentials)
            .then((res) => {
              self.validationIds = ''
              self.btnName = 'BackToLogin'
              self.isOpen = true
              self.errorTitle = res.title
              self.errorMsg = res.message || 'Something went wrong'
              console.log('email', res.message)
            })
            .catch((err) => {
              self.validationIds = ''
              const error = err?.response?.data
              self.btnName = 'Check'
              self.isOpen = true
              self.errorTitle = error?.title
              self.errorMsg = error?.message
            })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async requestPassword() {
      try {
        const { isInvalid, error } = validateFindPassword(this.findPassword)
        if (isInvalid) {
          this.btnName = 'Check'
          this.isOpen = true
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this
          self.AuthenticationService.requestPassword(this.findPassword)
            .then((res) => {
              self.validationIds = ''
              self.btnName = 'BackToLogin'
              self.isOpen = true
              self.errorTitle = res.title
              self.errorMsg = res.message || 'Something went wrong'
              console.log('email', res.message)
            })
            .catch((err) => {
              self.validationIds = ''
              const error = err?.response?.data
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
  }
}
</script>
