<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="tenant-service-home-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center" data-aos="fade-down">
        <h2>{{ $t('VOCHOME.title') }}</h2>
        <h4>{{ $t('VOCHOME.subTitle') }}</h4>
      </div>
      <div class="col-row voc-service-mainrow">
        <div class="col-4">
          <a
            @click="
              $router.push({
                name: isLoggedin ? 'CustomerComplaints' : 'Login',
                params: { id: 0 }
              })
            "
          >
            <div class="tenant-exclusive-box red-box" data-aos="fade-up">
              <figure><img src="@/assets/images/voc-img.jpg" alt="" /></figure>
              <div class="tenant-exclusive-content">
                <div class="amenities-ic">
                  <img src="@/assets/icons/voc-icon.svg" alt="" />
                </div>
                <h5>{{ $t('VOCHOME.tabs.customerComplaint.title') }}</h5>
                <h4>{{ $t('VOCHOME.tabs.customerComplaint.subTitle') }}</h4>
              </div>
            </div>
          </a>
        </div>
        <div class="col-4">
          <a
            @click="
              $router.push({
                name: isLoggedin ? 'RequestForLightOut' : 'Login'
              })
            "
          >
            <div class="tenant-exclusive-box brown-dark-box" data-aos="fade-up">
              <figure><img src="@/assets/images/voc-img1.jpg" alt="" /></figure>
              <div class="tenant-exclusive-content">
                <div class="amenities-ic">
                  <img src="@/assets/icons/voc-icon1.svg" alt="" />
                </div>
                <h5>{{ $t('VOCHOME.tabs.requestLightOut.title') }}</h5>
                <h4>{{ $t('VOCHOME.tabs.requestLightOut.subTitle') }}</h4>
              </div>
            </div>
          </a>
        </div>
        <div class="col-4">
          <a
            @click="
              $router.push({
                name: isLoggedin ? 'RequestForHeatingAndCooling' : 'Login'
              })
            "
          >
            <div class="tenant-exclusive-box brown-light-box" data-aos="fade-up">
              <figure><img src="@/assets/images/voc-img2.jpg" alt="" /></figure>
              <div class="tenant-exclusive-content">
                <div class="amenities-ic">
                  <img src="@/assets/icons/voc-icon2.svg" alt="" />
                </div>
                <h5>{{ $t('VOCHOME.tabs.requestHeatCool.title') }}</h5>
                <h4 style="max-width: 325px; text-align: center; margin: 0 auto">
                  {{ $t('VOCHOME.tabs.requestHeatCool.subTitle') }}
                </h4>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import BannerImage from '@/assets/images/amenities-banner.jpg'

export default {
  name: 'VocHome',
  components: {
    InnerBanner,
    Breadcrumb
  },
  data() {
    return {
      banner: BannerImage,
      isLoggedin: localStorage.getItem('access_token'),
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
      ]
    }
  }
}
</script>

<style scoped></style>
