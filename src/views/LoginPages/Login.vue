<template>
  <div class="inner-wrapper">
    <div class="login-panel cmn-main-gap">
      <div class="login-form">
        <div class="login-formcontainer">
          <div class="login-top">
            <h4>{{ $t('LOGIN.TEAreservationsystem') }}</h4>
            <div class="cmn-hdr cmn-font text-center mb-0">
              <h2>{{ $t('LOGIN.LoginTitle') }}</h2>
              <p v-html="$t('LOGIN.LoginDescription')"></p>
            </div>
          </div>
          <form class="login-formbody" @submit.prevent="login">
            <div class="col-row col-form-row">
              <div class="col-12">
                <div class="form-group">
                  <input
                    type="text"
                    :placeholder="$t('LOGIN.Placeholder.Id')"
                    v-model="login_id"
                    @input="
                      login_id = login_id.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                    "
                  />
                </div>
              </div>
              <div class="col-12">
                <div class="form-group">
                  <input
                    type="password"
                    :placeholder="$t('LOGIN.Placeholder.Password')"
                    v-model="login_password"
                  />
                </div>
              </div>
            </div>
            <div class="login-body-bottom mt-16">
              <div class="form_input_check">
                <label>
                  <input type="checkbox" v-model="remember_me" />
                  <span>{{ $t('LOGIN.SaveInformation') }}</span>
                </label>
              </div>
              <ul class="login-formlist">
                <li>
                  <router-link to="/signup">{{ $t('LOGIN.SignUp') }}</router-link>
                </li>
                <li>
                  <router-link :to="{ name: 'FindId', params: { tab: 'findId' } }">{{
                    $t('LOGIN.FindId')
                  }}</router-link>
                </li>
                <li>
                  <router-link :to="{ name: 'FindId', params: { tab: 'findPassword' } }">{{
                    $t('LOGIN.ResetPassword')
                  }}</router-link>
                </li>
              </ul>
            </div>
            <button type="submit" class="btn full-btn mt-60" @submit="login">
              {{ $t('LOGIN.LoginBtn') }}
            </button>
          </form>
        </div>
        <div class="login-footer text-center mt-60">
          <h4 class="font-20">{{ $t('LOGIN.ServiceInquiryTitle') }}</h4>
          <p>
            <a href="callto:0263705151" target="_blank">{{ $t('LOGIN.ServiceNumber') }}</a
            ><a href="callto:0263705152" target="_blank"></a>
          </p>
        </div>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t('MODAL.BackToLogin')" @close="isOpen = false">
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
import AuthenticationService from '@/services/API/AuthenticationSevice'
import SimpleModal from '@/components/SimpleModal.vue'
import validateLogin from '@/validations/validateLogin'
import { useCookies } from 'vue3-cookies'

export default {
  name: 'Login',
  components: {
    SimpleModal
  },
  data() {
    return {
      validationIds: '',
      login_id: '',
      remember_me: false,
      cookies: useCookies(),
      login_password: '',
      errorMsg: '',
      errorTitle: '',
      isOpen: false
    }
  },
  created() {
    this.AuthenticationService = new AuthenticationService()
  },
  mounted() {
    if (this.$cookies.get('Credential')) {
      this.login_id = this.$cookies.get('Credential').login_id
      this.login_password = this.$cookies.get('Credential').login_password
    }
  },
  methods: {
    initializeLocalStorage(data) {
      try {
        localStorage.setItem('access_token', data.access_token)
        localStorage.setItem('user_id', data.user_id)
        localStorage.setItem('username', data.username)
        localStorage.setItem('name', data.name)
        localStorage.setItem('mobile', data.mobile)
        localStorage.setItem('email', data.email)
        localStorage.setItem('gender', data.gender)
        localStorage.setItem('company_id', data.company_id)
        localStorage.setItem('company_name', data.company_name)
        localStorage.setItem('company_name_en', data.company_name_en)
        localStorage.setItem('company_name_ko', data.company_name_ko)
        localStorage.setItem('account_type', data.account_type)
        localStorage.setItem('user_type', data.user_type)
        localStorage.setItem('sleeping_block_status', data.sleeping_block_status)
        localStorage.setItem('sleeping_block_date_time', data.sleeping_block_date_time)
        localStorage.setItem('push_alarm', data.push_alarm)
      } catch (err) {
        console.log('error while initialze local storage', err)
      }
    },
    async login() {
      let credentials = {
        login_id: this.login_id,
        login_password: this.login_password
      }
      const { isInvalid, error } = validateLogin(credentials)
      if (isInvalid) {
        this.isOpen = true
        this.validationIds = error
        this.errorMsg = ''
      } else {
        var self = this
        this.AuthenticationService.logIn({
          username: this.login_id,
          password: this.login_password
        })
          .then((response) => {
            console.log('login res', response)
            //  debugger;
            self.initializeLocalStorage(response)
            // self.isOpen = true
            // self.errorTitle = response.title
            // self.errorMsg = response.message || 'Something went wrong'

            if (self.remember_me) {
              this.$cookies.set('Credential', {
                login_id: self.login_id,
                login_password: self.login_password
              })
            }
            // window.location = '/';
            const allRoutes = this.$router.options.routes.map((el) => el.path)
            console.log('last Route', localStorage.getItem('lastRoute'), allRoutes)
            if (localStorage.getItem('lastRoute') != null && localStorage.getItem('lastRoute')) {
              if (
                allRoutes.includes(localStorage.getItem('lastRoute')) &&
                localStorage.getItem('lastRoute') != '/login'
              ) {
                self.$router.push({
                  path: localStorage.getItem('lastRoute').toString()
                })
              } else {
                self.$router.push({ name: 'Home' })
              }

              setTimeout(() => {
                window.location.reload()
              }, 100)
            } else {
              // self.$router.push({ name: 'Home' })
              window.location = '/'
            }
            window.gtag('event', 'Login_form', {
              event_category: 'Form Submission',
              event_label: 'Login Form'
            })
            // self.$router.push({ name: 'Home' })
          })
          .catch((err) => {
            window.gtag('event', 'Login_form_failed', {
              event_category: 'Form Submission',
              event_label: 'Login Form Failed'
            })
            console.log('login button catch')
            self.validationIds = ''
            const error = err?.response?.data
            self.isOpen = true
            self.errorTitle = error?.title
            self.errorMsg = error?.message
          })
      }
    }
  }
}
</script>
