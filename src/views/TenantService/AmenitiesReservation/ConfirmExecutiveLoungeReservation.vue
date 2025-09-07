<template>
  <!-- <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
    <Breadcrumb :links="breadcrumbData" /> -->
  <div class="executive-lounge-panel">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.title') }}</h2>
        <h4>{{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.subTitle') }}</h4>
      </div>
      <div>
        <div class="signup-items">
          <div class="personal-cmnhead">
            <h3>
              {{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.formTitle') }}
            </h3>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.name') }}</label>
                <p>{{ reservationData.name }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.tenantCompany')
                }}</label>
                <p>{{ reservationData.company_name }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.email') }}</label>
                <p>
                  <a href="mailto:test1@centropolis.com" target="_blank">{{
                    reservationData.email
                  }}</a>
                </p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.contact') }}</label>
                <p>
                  <a href="callto:01000000000" target="_blank">{{ reservationData.mobile }}</a>
                </p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.dateUse') }}</label>
                <p>{{ reservationData.reservation_date.split('T')[0] }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.usageTime') }}</label>
                <p>
                  {{ $t(`EXECUTIVELOUNGERESERVATION.${reservationData.type}`) }}
                </p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.startTime') }}</label>
                <p>{{ reservationData.start_time }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.endTime') }}</label>
                <p>{{ reservationData.end_time }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.eventPurpose')
                }}</label>
                <p>{{ reservationData.purpose }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.NumberParticipants')
                }}</label>
                <p>{{ reservationData.no_of_participants }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.equipment') }}</label>
                <span v-for="(equipment, index) in reservationData.equipments" :key="equipment"
                  >{{
                    equipmentsList?.length
                      ? equipmentsList.find((el) => el.value === equipment).text
                      : equipment
                  }}
                  <span v-if="reservationData.equipments?.length !== index + 1">,</span></span
                >
                <span v-if="!reservationData.isRequest">{{
                  $t('EXECUTIVELOUNGERESERVATION.labels.noRequest')
                }}</span>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group reservation-result">
                <label>{{
                  $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.labels.paymentMethod')
                }}</label>
                <p>
                  {{
                    paymentMethodList?.length
                      ? paymentMethodList.find((el) => el.value === reservationData.payment_method)
                          .text
                      : reservationData.payment_method
                  }}
                </p>
              </div>
            </div>
          </div>
          <div class="btn-group mt-60">
            <button
              type="button"
              @click="this.$emit('before', true)"
              class="btn outline outline-red"
            >
              {{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.beforeBtn') }}
            </button>
            <button type="button" @click="makeReservation" class="btn">
              {{ $t('EXECUTIVELOUNGERESERVATION.CONFIRMPAGE.reservationBtn') }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t('MODAL.Check')" @close="close">
      <div v-if="errorTitle">
        <h5>{{ errorTitle }}</h5>
        <p v-if="errorMsg">{{ errorMsg }}</p>
      </div>
      <div v-if="!errorTitle">
        <h5 v-if="errorMsg">{{ errorMsg }}</h5>
      </div>
    </SimpleModal>
  </div>
</template>

<script>
// import InnerBanner from '@/components/InnerBanner.vue';
// import Breadcrumb from '@/components/Breadcrumb.vue';
import { store } from '@/store/index'
import SimpleModal from '../../../components/SimpleModal.vue'
import AmenitiesService from '../../../services/API/AmenitiesService'
import BannerImage from '@/assets/images/amenities-banner.jpg'

export default {
  name: 'ConfirmExecutiveLoungeReservation',
  props: ['reservationData'],
  components: {
    // InnerBanner,
    // Breadcrumb,
    SimpleModal
  },
  computed: {
    getLangId() {
      return store.getLangId
    },
    reservationData() {
      return store.TenantService.reservationData
    }
  },
  watch: {
    getLangId() {
      this.getloungeEquipmentslist()
      this.getPaymentMethodList()
    }
  },
  async mounted() {
    this.reservationInfo = Object.assign({}, this.reservationData)
  },
  created() {
    this.AmenitiesService = new AmenitiesService()
    this.getloungeEquipmentslist()
    this.getPaymentMethodList()
  },
  data() {
    return {
      banner: BannerImage,
      errorMsg: '',
      errorTitle: '',
      isOpen: false,
      btnName: '',
      requestStatus: '',
      reservationInfo: null,
      equipmentsList: [],
      paymentMethodList: []
    }
  },
  methods: {
    async getloungeEquipmentslist() {
      try {
        this.AmenitiesService.loungeEquipmentslist().then((res) => {
          this.equipmentsList = res?.data
        })
      } catch (err) {
        console.log(err)
      }
    },
    async getPaymentMethodList() {
      try {
        this.AmenitiesService.paymentMethodlist().then((res) => {
          this.paymentMethodList = res?.data
        })
      } catch (err) {
        console.log(err)
      }
    },
    close() {
      try {
        if (!this.requestStatus) {
          this.isOpen = false
        } else {
          // this.isOpen = false
          this.$router.push({ name: 'TenantServiceHome' })
          // this.$router.push({ name: 'TenantServiceHome' })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async makeReservation() {
      try {
        delete this.reservationInfo.name
        delete this.reservationInfo.company_name
        this.reservationInfo.mobile = this.reservationInfo.mobile.replace(/\D/g, '')
        this.reservationInfo.reservation_date = this.reservationInfo.reservation_date.split('T')[0]
        delete this.reservationInfo.isRequest
        if (Number(this.$route.params.id)) {
          const data = {
            reservation_id: this.$route.params.id,
            email: this.reservationInfo.email,
            mobile: this.reservationInfo.mobile,
            type: this.reservationInfo.type,
            start_time: this.reservationInfo.start_time,
            end_time: this.reservationInfo.end_time,
            purpose: this.reservationInfo.purpose,
            no_of_participants: this.reservationInfo.no_of_participants,
            payment_method: this.reservationInfo.payment_method,
            equipments: this.reservationInfo.equipments
          }
          this.AmenitiesService.updateExecutiveLounge(data)
            .then((res) => {
              this.isOpen = true
              this.errorTitle = res.title
              this.requestStatus = true
              this.errorMsg = res.message || 'Something went wrong'
              window.gtag('event', 'Amenties_Executive_update_form', {
                event_category: 'Amenties Executive Form Updation',
                event_label: 'Amenties Executive Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.isOpen = true
              this.requestStatus = false
              this.errorTitle = error?.title
              this.errorMsg = error?.message
              window.gtag('event', 'Amenties_Executive_update_form_failed', {
                event_category: 'Amenties Executive Form Updation Failed',
                event_label: 'Amenties Executive Form'
              })
            })
        } else {
          this.AmenitiesService.executiveLoungeReservation(this.reservationInfo)
            .then((res) => {
              this.isOpen = true
              this.errorTitle = res.title
              this.requestStatus = true
              this.errorMsg = res.message || 'Something went wrong'
              window.gtag('event', 'Amenties_Executive_Submission_form', {
                event_category: 'Amenties Executive Form Submission',
                event_label: 'Amenties Executive Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.isOpen = true
              this.requestStatus = false
              this.errorTitle = error?.title
              this.errorMsg = error?.message
              window.gtag('event', 'Amenties_Executive_Submission_form_failed', {
                event_category: 'Amenties Executive Form Submission failed',
                event_label: 'Amenties Executive Form'
              })
            })
        }
      } catch (err) {
        console.log('err', err)
      }
    }
  }
}
</script>
