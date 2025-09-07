<template>
  <InnerBanner :BannerImage="banner" BannerTitle="About us" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="amenities-sec cmn-main-gap pb-0">
    <div class="container">
      <div class="cmn-hdr text-center" data-aos="fade-down">
        <h2>{{ $t('TENANTEXECLUSIVEAMENITIES.subTitle') }}</h2>
        <h4>{{ $t('TENANTEXECLUSIVEAMENITIES.title') }}</h4>
      </div>
      <div class="amenities-otr">
        <div class="amenities-innr" id="executive-lounge">
          <div class="amenities-left">
            <figure class="scale">
              <img src="@/assets/images/amenities-pic1.jpg" alt="" />
            </figure>
          </div>
          <div class="amenities-right" data-aos="fade-left">
            <h4 class="sub-hdr">
              {{ $t('TENANTEXECLUSIVEAMENITIES.EXECUTIVE.SubTitle') }}
            </h4>
            <h2 class="map-hdr">
              {{ $t('TENANTEXECLUSIVEAMENITIES.EXECUTIVE.Title') }}
            </h2>
            <ul>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.EXECUTIVE.OperatingTime') }}
                </h5>
                <p>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.EXECUTIVE.OperatingTimeValue') }}
                </p>
              </li>
              <li>
                <h5>{{ $t('TENANTEXECLUSIVEAMENITIES.EXECUTIVE.Menu') }}</h5>
                <p>{{ $t('TENANTEXECLUSIVEAMENITIES.EXECUTIVE.MenuValue') }}</p>
              </li>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.EXECUTIVE.Loungerental') }}
                </h5>
                <p>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.EXECUTIVE.LoungerentalValue') }}
                </p>
              </li>
              <li>
                <h5>{{ $t('TENANTEXECLUSIVEAMENITIES.EXECUTIVE.Inquiry') }}</h5>
                <p>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.EXECUTIVE.InquiryValue') }}
                </p>
              </li>
            </ul>
          </div>
        </div>
        <div class="amenities-innr" id="conference">
          <div class="amenities-left">
            <figure class="scale">
              <img src="@/assets/images/amenities-pic2.jpg" alt="" />
            </figure>
          </div>
          <div class="amenities-right" data-aos="fade-right" data-aos-delay="200">
            <h4 class="sub-hdr">
              {{ $t('TENANTEXECLUSIVEAMENITIES.CONFERENCE.SubTitle') }}
            </h4>
            <h2 class="font-30">
              {{ $t('TENANTEXECLUSIVEAMENITIES.CONFERENCE.Title') }}
            </h2>
            <ul>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.CONFERENCE.Operatingtime') }}
                </h5>
                <p>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.CONFERENCE.OperatingtimeValue') }}
                </p>
              </li>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.CONFERENCE.Capacitybytype') }}
                </h5>
                <p v-html="$t('TENANTEXECLUSIVEAMENITIES.CONFERENCE.CapacitybytypeValue')"></p>
              </li>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.CONFERENCE.ReservationInquiry') }}
                </h5>
                <p v-html="$t('TENANTEXECLUSIVEAMENITIES.CONFERENCE.ReservationInquiryValue')"></p>
              </li>
            </ul>
          </div>
        </div>
        <div class="amenities-innr" id="fitness">
          <div class="amenities-left">
            <figure class="scale">
              <img src="@/assets/images/amenities-pic3.jpg" alt="" />
            </figure>
          </div>
          <div class="amenities-right" data-aos="fade-left" data-aos-delay="300">
            <h4 class="sub-hdr">
              {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.SubTitle') }}
            </h4>
            <h2 class="font-30">
              {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.Title') }}
            </h2>
            <ul>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.Operatingtime') }}
                </h5>
                <p>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.OperatingtimeValue') }}
                </p>
              </li>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.FacilityInformation') }}
                </h5>
                <p>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.FacilityInformationValue') }}
                </p>
              </li>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.availableLocker') }}
                </h5>
                <ul>
                  <li>
                    {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.maleLocker') }} |
                    {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.basket') }} 7
                  </li>
                  <li>
                    {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.femaleLocker') }} |
                    {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.basket') }} 6
                  </li>
                </ul>
              </li>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.Tenantbenefits') }}
                </h5>
                <ul v-html="$t('TENANTEXECLUSIVEAMENITIES.FITNESS.TenantbenefitsValue')"></ul>
              </li>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.ReservationInquiry') }}
                </h5>
                <p>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.FITNESS.ReservationInquiryValue') }}
                </p>
              </li>
            </ul>
          </div>
        </div>
        <div class="amenities-innr" id="refresh">
          <div class="amenities-left">
            <figure class="scale">
              <img src="@/assets/images/amenities-pic4.jpg" alt="" />
            </figure>
          </div>
          <div class="amenities-right" data-aos="fade-right" data-aos-delay="400">
            <h4 class="sub-hdr">
              {{ $t('TENANTEXECLUSIVEAMENITIES.REFRESH.SubTitle') }}
            </h4>
            <h2 class="font-30">
              {{ $t('TENANTEXECLUSIVEAMENITIES.REFRESH.Title') }}
            </h2>
            <ul>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.REFRESH.Operatingtime') }}
                </h5>
                <p>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.REFRESH.OperatingtimeValue') }}
                </p>
              </li>
              <li>
                <h5>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.REFRESH.FacilityInformation') }}
                </h5>
                <ul v-html="$t('TENANTEXECLUSIVEAMENITIES.REFRESH.FacilityInformationValue')"></ul>
              </li>
              <li>
                <h5>{{ $t('TENANTEXECLUSIVEAMENITIES.REFRESH.Howtouse') }}</h5>
                <p v-html="$t('TENANTEXECLUSIVEAMENITIES.REFRESH.HowtouseValue')"></p>
                <!-- <ul>
                                    <li>수면실 : 예약 후 안내데스크 방문</li>
                                    <li>샤워실 & 수유실 : 안내데스크 방문</li>
                                </ul> -->
              </li>
              <li>
                <h5>{{ $t('TENANTEXECLUSIVEAMENITIES.REFRESH.Inquiry') }}</h5>
                <p>
                  {{ $t('TENANTEXECLUSIVEAMENITIES.REFRESH.InquiryValue') }}
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="additional-services cmn-main-gap">
    <div class="container">
      <div class="ammenities-hdr text-center" data-aos="fade-down">
        <h4 class="sub-hdr">
          {{ $t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.SubTitle') }}
        </h4>
        <h2 class="map-hdr">
          {{ $t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.Title') }}
        </h2>
        <p>
          {{ $t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.description') }}
        </p>
      </div>
      <h3 class="add-hdr">
        {{ $t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.Serviceprovided') }}
      </h3>
      <p class="add-para mb-24">
        {{ $t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.ServiceprovidedDescription') }}
      </p>
      <div class="add-mb-24">
        <div class="additional-services-otr">
          <div class="col-6">
            <div class="additional-services-innr">
              <h4>
                {{ $t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.Fortenantcompanies') }}
              </h4>
              <ul
                v-html="$t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.FortenantcompaniesValue')"
              ></ul>
            </div>
          </div>
          <div class="col-6">
            <div class="additional-services-innr">
              <h4>
                {{ $t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.Forexecutivestenantcompanies') }}
              </h4>
              <ul
                v-html="
                  $t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.ForexecutivestenantcompaniesValue')
                "
              ></ul>
            </div>
          </div>
        </div>
      </div>
      <h3 class="add-hdr">
        {{ $t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.OperatingTime') }}
      </h3>
      <p class="add-para mb-24">
        {{ $t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.OperatingTimeValue') }}
      </p>
      <h3 class="add-hdr">
        {{ $t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.CallforReservation') }}
      </h3>
      <ul
        class="add-list"
        v-html="$t('TENANTEXECLUSIVEAMENITIES.Conciergeservice.CallforReservationValue')"
      ></ul>
    </div>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import BannerImage from '@/assets/images/about-us-banner.jpg'
export default {
  name: 'Amenities',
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
          name: 'tenantExclusiveAmenities',
          navigate: '',
          isChild: 'About'
        }
      ]
    }
  }
}
</script>
