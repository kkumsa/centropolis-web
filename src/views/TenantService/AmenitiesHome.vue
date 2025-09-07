<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />

  <div class="cmn-main-gap">
    <div class="small-container">
      <!-- <div class="cmn-hdr text-center" data-aos="fade-down"> -->
      <div class="cmn-hdr text-center">
        <h2>{{ $t('TENANTSERVICEHOME.title') }}</h2>
        <h4>{{ $t('TENANTSERVICEHOME.subTitle') }}</h4>
      </div>

      <div class="tenants-list-container">
        <div class="tenant-item" data-aos="fade-up">
          <div class="tenant-image-wrapper">
            <div class="tenants-box">
              <figure>
                <img src="@/assets/images/temp/tmp_wellness.png" alt="Wellness Center" />
              </figure>
            </div>
          </div>
          <div class="tenant-content-wrapper">
            <div class="tenants-box">
              <div class="tenants-content">
                <h5>{{ $t('WELLNESS_CENTER.subTitle') }}</h5>
                <h3 style="color: #222222">
                  {{ $t('WELLNESS_CENTER.title') }}
                </h3>
                <div class="btn-group mt-30">
                  <button
                    type="button"
                    @click="amentiesGuard('WellnessCenterIntro')"
                    class="btn small outline outline-red"
                  >
                    {{ $t('AMENTIES_HOME.btnIntro') }}
                  </button>
                  <button
                    v-if="exclusivePassType == 'Basic'"
                    type="button"
                    @click="amentiesGuard('WellnessCenterPtReservation')"
                    class="btn small"
                  >
                    {{ $t('AMENTIES_HOME.btnReservation') }}
                  </button>
                  <button
                    v-else-if="exclusivePassType === 'Golf'"
                    type="button"
                    @click="amentiesGuard('WellnessCenterGolfReservation')"
                    class="btn small"
                  >
                    Golf {{ $t('AMENTIES_HOME.btnReservation') }}
                  </button>
                  <button
                    v-else-if="exclusivePassType === 'Gx'"
                    type="button"
                    @click="amentiesGuard('WellnessCenterGxReservation')"
                    class="btn small"
                  >
                    GX {{ $t('AMENTIES_HOME.btnReservation') }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="tenant-item" data-aos="fade-up">
          <div class="tenant-content-wrapper">
            <div class="tenants-box">
              <div class="tenants-content">
                <h5>{{ $t('SLEEPING_ROOM.subTitle') }}</h5>
                <h3 style="color: #222222">{{ $t('SLEEPING_ROOM.title') }}</h3>
                <div class="btn-group mt-30">
                  <button
                    type="button"
                    @click="amentiesGuard('SleepingRoomIntro')"
                    class="btn small outline outline-red"
                  >
                    {{ $t('AMENTIES_HOME.btnIntro') }}
                  </button>
                  <button
                    type="button"
                    @click="amentiesGuard('SleepingRoomReservation')"
                    class="btn small"
                  >
                    {{ $t('AMENTIES_HOME.btnReservation') }}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="tenant-image-wrapper">
            <div class="tenants-box">
              <figure>
                <img src="@/assets/images/temp/tmp_naproom.png" alt="Nap Room" />
              </figure>
            </div>
          </div>
        </div>

        <div class="tenant-item" data-aos="fade-up">
          <div class="tenant-image-wrapper">
            <div class="tenants-box">
              <figure>
                <img src="@/assets/images/temp/tmp_conference.jpg" alt="Conference Room" />
              </figure>
            </div>
          </div>
          <div class="tenant-content-wrapper">
            <div class="tenants-box">
              <div class="tenants-content">
                <h5>{{ $t('CONFERENCE_ROOM.subTitle') }}</h5>
                <h3 style="color: #222222">
                  {{ $t('CONFERENCE_ROOM.title') }}
                </h3>
                <div class="btn-group mt-30">
                  <button
                    type="button"
                    @click="amentiesGuard('ConferenceRoomIntro')"
                    class="btn small outline outline-red"
                  >
                    {{ $t('AMENTIES_HOME.btnIntro') }}
                  </button>
                  <button
                    type="button"
                    @click="amentiesGuard('ConferenceRoomReservation')"
                    class="btn small"
                  >
                    {{ $t('AMENTIES_HOME.btnReservation') }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="tenant-item" data-aos="fade-up">
          <div class="tenant-content-wrapper">
            <div class="tenants-box">
              <div class="tenants-content">
                <h5>{{ $t('REFRESH_LOUNGE.subTitle') }}</h5>
                <h3 style="color: #222222">{{ $t('REFRESH_LOUNGE.title') }}</h3>
                <div class="btn-group mt-30">
                  <button
                    type="button"
                    @click="amentiesGuard('RefreshLoungeIntro')"
                    class="btn small outline outline-red"
                  >
                    {{ $t('AMENTIES_HOME.btnIntro') }}
                  </button>
                  <button
                    type="button"
                    @click="amentiesGuard('RefreshLoungeReservation')"
                    class="btn small"
                  >
                    {{ $t('AMENTIES_HOME.btnReservation') }}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="tenant-image-wrapper">
            <div class="tenants-box">
              <figure>
                <img src="@/assets/images/temp/tmp_refresh.png" alt="Refresh Lounge" />
              </figure>
            </div>
          </div>
        </div>

        <div class="tenant-item" data-aos="fade-up">
          <div class="tenant-image-wrapper">
            <div class="tenants-box">
              <figure>
                <img src="@/assets/images/temp/tmp_lounge.jpg" alt="Executive Lounge" />
              </figure>
            </div>
          </div>
          <div class="tenant-content-wrapper">
            <div class="tenants-box">
              <div class="tenants-content">
                <h5>{{ $t('EXECUTIVE_LOUNGE.subTitle') }}</h5>
                <h3 style="color: #222222">
                  {{ $t('EXECUTIVE_LOUNGE.title') }}
                </h3>
                <div class="btn-group mt-30">
                  <button
                    type="button"
                    @click="amentiesGuard('ExecutiveLoungeIntro')"
                    class="btn small outline outline-red"
                  >
                    {{ $t('AMENTIES_HOME.btnIntro') }}
                  </button>
                  <button
                    type="button"
                    @click="amentiesGuard('ExecutiveLoungeReservation')"
                    class="btn small"
                  >
                    {{ $t('AMENTIES_HOME.btnReservation') }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- <div v-if="appEnv == 'dev'">
          DEV MODE &nbsp; Exclusive Pass Type:
          <input
            type="radio"
            id="passGolf"
            name="wellnessPass"
            value="Golf"
            v-model="exclusivePassType"
            @change="devChange()"
          />
          <label for="passGolf"> Golf </label>
          <input
            type="radio"
            id="passGx"
            name="wellnessPass"
            value="Gx"
            v-model="exclusivePassType"
            @change="devChange()"
          />
          <label for="passGx"> Gx </label>
          &nbsp;
        </div> -->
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
import Swal from 'sweetalert2'
import conferenceImg from '@/assets/images/temp/conference.png'
import napRoomImg from '@/assets/images/temp/naproom.png'
import MembershipService from '@/services/API/MembershipService'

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
      ],
      // 여기서부터 추가됨.
      appEnv: import.meta.env.MODE,
      exclusivePassType: ''
    }
  },
  mounted() {
    this.getMembership()
    // this.exclusivePassType = 'Golf'
    // this.account_type = 'tenant_manager'
    // this.isLoggedin = true
  },
  created() {
    this.MembershipService = new MembershipService()
  },
  methods: {
    async getMembership() {
      try {
        await this.MembershipService.getMembership().then((res) => {
          if (res?.data?.wellness_center_membership?.golfUseYn === true) {
            this.exclusivePassType = 'Golf'
          } else if (res?.data?.wellness_center_membership?.groupSessionUseYn === true) {
            this.exclusivePassType = 'Gx'
          } else {
            this.exclusivePassType = ''
          }
          console.log('MEMBERSHIP', this.exclusivePassType, res.data.wellness_center_membership)
        })
      } catch (err) {
        console.log(err)
      }
    },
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
            // this.$router.push({
            //   name: 'AmentiesExecutiveLoungeReservation',
            //   params: { id: 0 }
            // })
            this.modalOpen()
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
            // this.$router.push({
            //   name: 'ConferenceRoomReservation',
            //   params: { id: 0 }
            // })
            this.modalOpen()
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
        } else if (to === 'RefreshLoungeIntro') {
          this.$router.push({ name: to })
        } else if (to === 'RefreshLoungeReservation') {
          // this.$router.push({ name: to })
          this.modalOpen()
        } else if (to === 'SleepingRoomIntro') {
          this.$router.push({ name: to })
        } else if (to === 'SleepingRoomReservation') {
          // TODO: FIX
          // Swal.fire({
          //   imageUrl: napRoomImg,
          //   html: `<div class="text-center">Coming Soon</div><div class="text-center">리뉴얼 진행 중입니다.</div>`,
          //   position: 'center',
          //   confirmButtonColor: '#B9644C'
          // })
          //
          this.$router.push({ name: to })
        } else if (to === 'ConferenceRoomIntro') {
          this.$router.push({ name: to })
        } else if (to === 'ConferenceRoomReservation') {
          // this.$router.push({ name: to })
          this.modalOpen()
        } else if (to === 'ExecutiveLoungeIntro') {
          this.$router.push({ name: to })
        } else if (to === 'ExecutiveLoungeReservation') {
          // this.$router.push({ name: to })
          this.modalOpen()
        } else if (to === 'WellnessCenterIntro') {
          this.$router.push({ name: to })
        } else if (to === 'WellnessCenterGolfReservation') {
          this.$router.push({ name: to })
        } else if (to === 'WellnessCenterGxReservation') {
          this.$router.push({ name: to })
        } else {
          this.isOpen = true
        }
      } catch (err) {
        console.log(err)
      }
    },
    devChange() {
      //
    },
    modalOpen() {
      Swal.fire({
        html: `<div class="text-center" style="font-size: 20pt; font-weigt: bold; margin: 20px;">Coming Soon</div><div class="text-center">리뉴얼 진행 중입니다.</div>`,
        position: 'center',
        confirmButtonColor: '#B9644C'
      })
    }
  }
}
</script>
