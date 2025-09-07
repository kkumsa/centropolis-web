import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './config/axios-interceptor'
import router from './router/index'
import VueCookies from 'vue3-cookies'
import VueDatePicker from '@vuepic/vue-datepicker'
import StarRating from 'vue-star-rating'
import '@vuepic/vue-datepicker/dist/main.css'
import i18n from './config/i18n'
import './styles/style.scss'

const app = createApp(App)

app.component('VueDatePicker', VueDatePicker)
app.component('VueStarRating', StarRating)

app.use(VueCookies, {
  expireTimes: '30d',
  path: '/login',
  domain: '',
  secure: true,
  sameSite: 'None'
})

router.afterEach((to) => {
  window.gtag('config', 'GTM-PT2TH9WZ', { page_path: to.path })
})
console.log('gtag===>>>', window.gtag)
// set global cookie in component:
// this.$cookies.set('theme','default');
// this.$cookies.set('hover-time','1s');
app.use(router)
const pinia = createPinia()
app.use(pinia)
app.use(i18n)

// window.onbeforeunload = function () {
//   localStorage.removeItem('selectedLang')
// }

app.mount('#app')
