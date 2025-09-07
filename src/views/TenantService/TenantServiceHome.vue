<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />

  <div class="tenant-service-home-panel cmn-main-gap">
    <div class="small-container">
      <div class="cmn-hdr text-center" data-aos="fade-down">
        <h2>{{ $t('TENANTSERVICEHOME.title') }}</h2>
        <h4>{{ $t('TENANTSERVICEHOME.subTitle') }}</h4>
      </div>
      <div class="col-row tenant-service-mainrow">
        <div class="col-6">
          <a @click="amentiesGuard('executiveLounge')">
            <div class="tenant-exclusive-box" data-aos="fade-up">
              <figure>
                <img src="@/assets/images/tenant-exclusivce-img.jpg" alt="" />
              </figure>
              <div class="tenant-exclusive-content">
                <div class="amenities-ic">
                  <img src="@/assets/icons/exclusivce-amenities-icon.svg" alt="" />
                </div>
                <h5>
                  {{ $t('TENANTSERVICEHOME.tabs.executiveLounge.title') }}
                </h5>
                <h4>
                  {{ $t('TENANTSERVICEHOME.tabs.executiveLounge.subTitle') }}
                </h4>
              </div>
            </div>
          </a>
        </div>
        <div class="col-6">
          <a @click="amentiesGuard('conferenceRoom')">
            <div class="tenant-exclusive-box" data-aos="fade-up">
              <figure>
                <img src="@/assets/images/tenant-exclusivce-img1.jpg" alt="" />
              </figure>
              <div class="tenant-exclusive-content">
                <div class="amenities-ic">
                  <img src="@/assets/icons/exclusivce-amenities-icon3.svg" alt="" />
                </div>
                <h5>{{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.title') }}</h5>
                <h4>
                  {{ $t('TENANTSERVICEHOME.tabs.conferenceRoom.subTitle') }}
                </h4>
              </div>
            </div>
          </a>
        </div>
        <div class="col-6">
          <a @click="amentiesGuard('fitness')">
            <div class="tenant-exclusive-box" data-aos="fade-up">
              <figure>
                <img src="@/assets/images/tenant-exclusivce-img2.jpg" alt="" />
              </figure>
              <div class="tenant-exclusive-content">
                <div class="amenities-ic">
                  <img src="@/assets/icons/exclusivce-amenities-icon2.svg" alt="" />
                </div>
                <h5>{{ $t('TENANTSERVICEHOME.tabs.fitness.title') }}</h5>
                <h4>{{ $t('TENANTSERVICEHOME.tabs.fitness.subTitle') }}</h4>
              </div>
            </div>
          </a>
        </div>
        <div class="col-6">
          <a @click="amentiesGuard('sleepingRoom')">
            <div class="tenant-exclusive-box" data-aos="fade-up">
              <figure>
                <img src="@/assets/images/tenant-exclusivce-img3.jpg" alt="" />
              </figure>
              <div class="tenant-exclusive-content">
                <div class="amenities-ic">
                  <img src="@/assets/icons/exclusivce-amenities-icon1.svg" alt="" />
                </div>
                <h5>{{ $t('TENANTSERVICEHOME.tabs.sleepingRoom.title') }}</h5>
                <h4>
                  {{ $t('TENANTSERVICEHOME.tabs.sleepingRoom.subTitle') }}
                </h4>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t('MODAL.Check')" @close="isOpen = false">
      <h5>{{ $t('MODAL.AccessDeniedTitle') }}</h5>
      <p>{{ $t('MODAL.AccessDeniedDescription') }}</p>
    </SimpleModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import SimpleModal from '@/components/SimpleModal.vue'
import BannerImage from '@/assets/images/tenant-service-home-banner.jpg'

export default {
  name: 'TenantServiceHome',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal
  },
  data() {
    return {
      banner: BannerImage,
      isOpen: false,
      errorTitle: '',
      errorMsg: '',
      isLoggedin: localStorage.getItem('access_token'),
      account_type: localStorage.getItem('account_type'),
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'tenantService',
          navigate: 'TenantServiceHome',
          isChild: 'Home'
        },
        {
          name: 'amenity',
          navigate: 'AmenitiesHome',
          isChild: 'Tenant Service'
        }
      ]
    }
  },
  methods: {
    amentiesGuard(to) {
      try {
        if (
          to === 'executiveLounge' &&
          (this.account_type === 'tenant_manager' ||
            this.account_type === 'tenant_lounge_employee' ||
            this.account_type === 'tenant_executive_visitor_employee' ||
            this.account_type === 'tenant_conference_executive_employee' ||
            this.account_type === 'tenant_conference_excutive_visitor_employee')
        ) {
          if (this.isLoggedin) {
            this.$router.push({
              name: 'AmentiesExecutiveLoungeReservation',
              params: { id: 0 }
            })
          } else {
            this.$router.push({ name: 'Login' })
          }
        } else if (
          to === 'conferenceRoom' &&
          (this.account_type === 'tenant_manager' ||
            this.account_type === 'tenant_conference_employee' ||
            this.account_type === 'tenant_conference_visitor_employee' ||
            this.account_type === 'tenant_conference_executive_employee' ||
            this.account_type === 'tenant_conference_excutive_visitor_employee')
        ) {
          if (this.isLoggedin) {
            this.$router.push({
              name: 'ConferenceRoomReservation',
              params: { id: 0 }
            })
          } else {
            this.$router.push({ name: 'Login' })
          }
        } else if (to === 'fitness') {
          if (this.isLoggedin) {
            this.$router.push({
              name: 'FitnessReservation',
              params: { id: 0, category: 'fitnessreservation' }
            })
          } else {
            this.$router.push({ name: 'Login' })
          }
        } else if (to === 'sleepingRoom') {
          this.$router.push({
            name: this.isLoggedin ? 'SleepingRoomReservation' : 'Login'
          })
        } else {
          this.isOpen = true
        }
      } catch (err) {
        console.log(err)
      }
    }
  }
}
</script>
