<template>
  <InnerBanner :BannerImage="banner" BannerTitle="About us" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="location-sec cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center" data-aos="fade-down">
        <h2>{{ $t('LOCATION.WaytoCome') }}</h2>
        <h4>{{ $t('LOCATION.Location') }}</h4>
      </div>
      <h4 class="sub-hdr">{{ $t('LOCATION.TrafficLocation') }}</h4>
      <h3 class="map-hdr">{{ $t('LOCATION.TrafficLocationkr') }}</h3>
      <div class="map-otr">
        <div class="map-left">
          <h4 class="sub-hdr">{{ $t('LOCATION.NearbySubwayStation') }}</h4>
          <div class="mb-60">
            <ul>
              <li><span class="clr-blue">1</span>{{ $t('LOCATION.Hoseon(Jonggak)') }}</li>
              <li><span class="clr-prpl">5</span>{{ $t('LOCATION.Line(Gwanghwamun)') }}</li>
              <li><span class="clr-orng">3</span>{{ $t('LOCATION.Hoseon(Anguk)') }}</li>
              <li><span class="clr-grn">2</span>{{ $t('LOCATION.Line(EuljiroEntrance)') }}</li>
            </ul>
          </div>
          <h4 class="sub-hdr">{{ $t('LOCATION.NearbyBusStop') }}</h4>
          <ul class="valign">
            <li>
              <div class="btm-flex">
                <span class="clr-g">G</span>
                <em class="clr-g">{{ $t('LOCATION.GreenBus') }}</em>
              </div>
              <strong>{{ $t('LOCATION.JogyesaTemple') }}</strong>
            </li>
            <li>
              <div class="btm-flex">
                <span class="clr-b">B</span>
                <em class="clr-b">{{ $t('LOCATION.BlueBus') }}</em>
              </div>
              <strong>{{ $t('LOCATION.JogyesaTemple162') }}</strong>
            </li>
            <li>
              <div class="btm-flex">
                <span class="clr-sb"><img src="@/assets/icons/airplane.svg" alt="" /></span>
                <em class="clr-sb">{{ $t('LOCATION.AirportBus') }}</em>
              </div>
              <strong>{{ $t('LOCATION.InsadongAventreeHotel') }}</strong>
            </li>
          </ul>
        </div>
        <div class="map-right">
          <img src="@/assets/images/wayCome.png" alt="" />
        </div>
      </div>
    </div>
  </div>
  <div class="public-transport">
    <div class="container">
      <div class="navigation-otr">
        <div class="navigation-left">
          <h4 class="sub-hdr">{{ $t('LOCATION.PublicTransport') }}</h4>
          <h3 class="map-hdr">{{ $t('LOCATION.PublicTransportation') }}</h3>
        </div>
        <div class="navigation-right">
          <div class="nv-otr">
            <h4 class="sub-hdr">{{ $t('LOCATION.Navigation') }}</h4>
            <ul>
              <li>
                <span
                  ><a href="http://kko.to/V_SvxLZtND" target="_blank"
                    ><img src="@/assets/icons/kakaomap.svg" alt="" /></a
                ></span>
              </li>
              <li>
                <span
                  ><a href="https://naver.me/G3JX6uvM" target="_blank"
                    ><img src="@/assets/icons/map-icon2.svg" alt="" /></a
                ></span>
              </li>
              <li>
                <span
                  ><a href="https://goo.gl/maps/i2RL4PacCxGYJPar7" target="_blank"
                    ><img src="@/assets/icons/map-icon3.svg" alt="" /></a
                ></span>
              </li>
              <!-- <li><span><a :href="'https://map.kakao.com/link/to/' + latitude + ',' + longitude" target="_blank"><img src="@/assets/icons/kakaomap.svg" alt="" /></a></span></li>
                            <li><span><a :href="'https://map.naver.com/v5/directions/-/-/-/' + latitude + ',' + longitude + ',,,/'" target="_blank"><img src="@/assets/icons/map-icon2.svg" alt="" /></a></span></li>
                            <li><span><a :href="'https://www.google.com/maps/search/?api=1&query=' +  latitude + ',' + longitude"  target="_blank"><img src="@/assets/icons/map-icon3.svg" alt=""/></a></span></li> -->
            </ul>
          </div>
          <ul class="location-details">
            <li>
              <span>{{ $t('LOCATION.Address') }}</span>
              <p>{{ $t('LOCATION.AddressValue') }}</p>
            </li>
            <li>
              <span>{{ $t('LOCATION.Contacts') }}</span>
              <a href="tel:02-6370-5113">{{ $t('LOCATION.ContactsValue') }}</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  <div class="map">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3162.2947186426277!2d126.98125207508909!3d37.57167722383449!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzfCsDM0JzE4LjAiTiAxMjbCsDU5JzAxLjgiRQ!5e0!3m2!1sen!2sin!4v1682685928550!5m2!1sen!2sin"
      width="600"
      height="450"
      style="border: 0"
      allowfullscreen=""
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import BannerImage from '@/assets/images/about-us-banner.jpg'
export default {
  name: 'Location',
  components: {
    InnerBanner,
    Breadcrumb
  },
  data() {
    return {
      banner: BannerImage,
      latitude: '37.571673',
      longitude: '126.983827',
      images: Location,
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
          name: 'location',
          navigate: '',
          isChild: 'About'
        }
      ],
      isOpen: false,
      modalImages: [],
      currentImageIndex: 0
    }
  }
}
</script>
