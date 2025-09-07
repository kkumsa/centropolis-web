<template>
  <InnerBanner :BannerImage="banner" BannerTitle="About us" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="parking-sec cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center" data-aos="fade-down">
        <h2>{{ $t('PARKING.subTitle') }}</h2>
        <h4>{{ $t('PARKING.title') }}</h4>
      </div>
      <ul class="parking-list">
        <li>
          <span>{{ $t('PARKING.Numberparkingfloors') }}</span
          >{{ $t('PARKING.NumberparkingfloorsValue') }}
        </li>
        <li>
          <span>{{ $t('PARKING.Arrivaldeparturetime') }}</span
          >{{ $t('PARKING.ArrivaldeparturetimeValue') }}
        </li>
      </ul>
      <div class="map">
        <img src="@/assets/images/parking01.jpg" alt="" />
      </div>
      <div class="pt-100">
        <div class="hour-charges">
          <div class="hour-charges-left">
            <h4 class="sub-hdr">{{ $t('PARKING.HoursCharges') }}</h4>
            <h3 class="map-hdr mb-0">{{ $t('PARKING.HoursChargesKr') }}</h3>
          </div>
          <div class="hour-charges-right">
            <ul>
              <li>
                <h5>{{ $t('PARKING.tableRows.OpenHours') }}</h5>
                <p>{{ $t('PARKING.tableRows.OpenHoursValue') }}</p>
              </li>
              <li>
                <h5>{{ $t('PARKING.tableRows.FreeTime') }}</h5>
                <p>{{ $t('PARKING.tableRows.FreeTimeValue') }}</p>
              </li>
              <li>
                <h5>{{ $t('PARKING.tableRows.Charge') }}</h5>
                <p>{{ $t('PARKING.tableRows.ChargeValue') }}</p>
              </li>
              <li>
                <h5>{{ $t('PARKING.tableRows.PaidParking') }}</h5>
                <p>{{ $t('PARKING.tableRows.PaidParkingValue') }}</p>
              </li>
              <li>
                <h5>{{ $t('PARKING.tableRows.RegularParking') }}</h5>
                <p>{{ $t('PARKING.tableRows.RegularParkingValue') }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import BannerImage from '@/assets/images/about-us-banner.jpg'
export default {
  name: 'Parking',
  components: {
    InnerBanner,
    Breadcrumb
  },
  data() {
    return {
      banner: BannerImage,
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'aboutUs',
          navigate: 'About',
          isChild: 'About'
        },
        {
          name: 'parking',
          navigate: '',
          isChild: 'About'
        }
      ]
    }
  }
}
</script>
