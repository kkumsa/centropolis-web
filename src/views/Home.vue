<template>
  <!-- ===start---banner==== -->
  <section class="banner">
    <div class="banner-outer">
      <div class="banner-video">
        <video id="video" autoplay muted loop poster="@/assets/images/banner.jpg">
          <source id="mp4" src="@/assets/videos/centropolis.mp4" type="video/mp4" />
          <!-- <source id='webm' src="@/assets/videos/sample-video.webm" type='video/webm' /> -->
        </video>
      </div>
      <div class="banner-inner-content">
        <div class="container">
          <div class="banner-content">
            <span class="ban-logo"><img src="@/assets/images/banner-logo.svg" alt="" /></span>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- ===end---banner==== -->

  <!-- about sec -->
  <section class="about-sec cmn-main-gap">
    <div class="small-container">
      <div class="about-outr">
        <div class="about-left" data-aos="fade-right">
          <!-- <span class="top-txt"><img src="@/assets/images/image.svg" alt="" /></span> -->
          <h6>{{ $t('HOME.Centropolis') }}</h6>
          <h2 class="font-30">
            {{ $t('HOME.centerhistoryandculture') }}
            <span>{{ $t('HOME.centerpoliticseconomylifeandculture') }}</span>
          </h2>
          <p>{{ $t('HOME.mallDescription') }}</p>
          <a @click="this.$router.push('about')" class="btn secondary-btn">{{
            $t('HOME.VIEWMORE')
          }}</a>
        </div>
        <div class="about-right">
          <div class="abt-image-outr">
            <div class="abt-image-innr" data-aos="fade-down" data-aos-delay="200">
              <figure><img src="@/assets/images/abt-pic1.jpg" alt="" /></figure>
            </div>
            <div class="abt-image-innr" data-aos="fade-up" data-aos-delay="300">
              <figure><img src="@/assets/images/abt-pic2.jpg" alt="" /></figure>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- end section -->

  <!-- talent exclusive section -->
  <!-- <section class="talent-exclusive-sec cmn-gap">
    <div class="small-container">
      <div data-aos="fade-down">
        <h4 class="top-hdr">{{ $t('HOME.Conveniencefacilities') }}</h4>
        <h2 class="font-36">{{ $t('HOME.TenantExclusiveAmenities') }}</h2>
      </div>
      <div class="talent-exclusive-outr">
        <div class="col-4">
          <div class="talent-exclusive-innr" data-aos="fade-up">
            <figure><img src="@/assets/images/image1.jpg" alt="" /></figure>
            <div class="talent-exclusive-content">
              <h5>{{ $t('HOME.cards.CentropolisExecutiveLounge') }}</h5>
              <h3 class="font-22">
                <a href="javascript:void(0);">{{
                  $t('HOME.cards.CentropolisExecutiveLoungetitle')
                }}</a>
              </h3>
              <div class="talent-exclusive-btm">
                <ul>
                  <li>
                    <a href="javascript:void(0);"
                      ><img src="@/assets/icons/fork-knife.svg" alt=""
                    /></a>
                  </li>
                  <li>
                    <a href="javascript:void(0);"><img src="@/assets/icons/coffee.svg" alt="" /></a>
                  </li>
                  <li>
                    <a href="javascript:void(0);"
                      ><img src="@/assets/icons/calendar-blank.svg" alt=""
                    /></a>
                  </li>
                  <li>
                    <a href="javascript:void(0);"><img src="@/assets/icons/phone.svg" alt="" /></a>
                  </li>
                </ul>
                <a
                  @click="
                    $router.push({
                      name: 'Amenities',
                      hash: '#executive-lounge'
                    })
                  "
                  class="detail-link"
                  >{{ $t('HOME.cards.details') }}
                  <span><img src="@/assets/icons/arrow-right-wh.svg" alt="" /></span
                ></a>
              </div>
            </div>
          </div>
        </div>
        <div class="col-4">
          <div class="talent-exclusive-innr" data-aos="fade-up" data-aos-delay="200">
            <figure><img src="@/assets/images/image2.jpg" alt="" /></figure>
            <div class="talent-exclusive-content">
              <h5>{{ $t('HOME.cards.Conference') }}</h5>
              <h3 class="font-22">
                <a href="javascript:void(0);">{{ $t('HOME.cards.Conferencetitle') }}</a>
              </h3>
              <div class="talent-exclusive-btm">
                <ul>
                  <li>
                    <a href="javascript:void(0);"
                      ><img src="@/assets/icons/presentation.svg" alt=""
                    /></a>
                  </li>
                  <li>
                    <a href="javascript:void(0);"
                      ><img src="@/assets/icons/calendar-blank.svg" alt=""
                    /></a>
                  </li>
                  <li>
                    <a href="javascript:void(0);"><img src="@/assets/icons/phone.svg" alt="" /></a>
                  </li>
                </ul>
                <a
                  @click="$router.push({ name: 'Amenities', hash: '#conference' })"
                  class="detail-link"
                  >{{ $t('HOME.cards.details') }}
                  <span><img src="@/assets/icons/arrow-right-wh.svg" alt="" /></span
                ></a>
              </div>
            </div>
          </div>
        </div>
        <div class="col-4">
          <div class="talent-exclusive-innr" data-aos="fade-up" data-aos-delay="300">
            <figure><img src="@/assets/images/image3.jpg" alt="" /></figure>
            <div class="talent-exclusive-content">
              <h5>{{ $t('HOME.cards.fitness') }}</h5>
              <h3 class="font-22">
                <a href="javascript:void(0);">{{ $t('HOME.cards.fitnesstitle') }}</a>
              </h3>
              <div class="talent-exclusive-btm">
                <ul>
                  <li>
                    <a href="javascript:void(0);"
                      ><img src="@/assets/icons/barbell.svg" alt=""
                    /></a>
                  </li>
                  <li>
                    <a href="javascript:void(0);"
                      ><img src="@/assets/icons/calendar-blank.svg" alt=""
                    /></a>
                  </li>
                  <li>
                    <a href="javascript:void(0);"><img src="@/assets/icons/phone.svg" alt="" /></a>
                  </li>
                </ul>
                <a
                  @click="$router.push({ name: 'Amenities', hash: '#fitness' })"
                  class="detail-link"
                  >{{ $t('HOME.cards.details') }}
                  <span><img src="@/assets/icons/arrow-right-wh.svg" alt="" /></span
                ></a>
              </div>
            </div>
          </div>
        </div>
        <div class="col-6">
          <div class="talent-exclusive-innr" data-aos="fade-up" data-aos-delay="400">
            <figure><img src="@/assets/images/image4.jpg" alt="" /></figure>
            <div class="talent-exclusive-content">
              <h5>{{ $t('HOME.cards.LoungeByHAEVICHI') }}</h5>
              <h3 class="font-22">
                <a href="javascript:void(0);">{{ $t('HOME.cards.LoungeByHAEVICHITitle') }}</a>
              </h3>
              <div class="talent-exclusive-btm">
                <ul>
                  <li>
                    <a href="javascript:void(0);"><img src="@/assets/icons/bed.svg" alt="" /></a>
                  </li>
                  <li>
                    <a href="javascript:void(0);"
                      ><img src="@/assets/icons/calendar-blank.svg" alt=""
                    /></a>
                  </li>
                  <li>
                    <a href="javascript:void(0);"><img src="@/assets/icons/phone.svg" alt="" /></a>
                  </li>
                </ul>
                <a
                  @click="
                    $router.push({
                      name: 'Amenities',
                      hash: '#executive-lounge'
                    })
                  "
                  class="detail-link"
                  >{{ $t('HOME.cards.details') }}
                  <span><img src="@/assets/icons/arrow-right-wh.svg" alt="" /></span
                ></a>
              </div>
            </div>
          </div>
        </div>
        <div class="col-6">
          <div class="talent-exclusive-innr" data-aos="fade-up" data-aos-delay="500">
            <figure><img src="@/assets/images/image5.jpg" alt="" /></figure>
            <div class="talent-exclusive-content">
              <h5>{{ $t('HOME.cards.Refresh') }}</h5>
              <h3 class="font-22">
                <a href="javascript:void(0);">{{ $t('HOME.cards.Refreshtitle') }}</a>
              </h3>
              <div class="talent-exclusive-btm">
                <ul>
                  <li>
                    <a href="javascript:void(0);"
                      ><img src="@/assets/icons/hand-soap.svg" alt=""
                    /></a>
                  </li>
                  <li>
                    <a href="javascript:void(0);"
                      ><img src="@/assets/icons/calendar-blank.svg" alt=""
                    /></a>
                  </li>
                  <li>
                    <a href="javascript:void(0);"><img src="@/assets/icons/phone.svg" alt="" /></a>
                  </li>
                </ul>
                <a
                  @click="$router.push({ name: 'Amenities', hash: '#refresh' })"
                  class="detail-link"
                  >{{ $t('HOME.cards.details') }}
                  <span><img src="@/assets/icons/arrow-right-wh.svg" alt="" /></span
                ></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> -->
  <!-- end section -->

  <!-- visitor reservation section -->
  <section class="visitor-reservation" :style="{ backgroundImage: 'url(' + bImage1 + ')' }">
    <div class="small-container">
      <div class="text-center" data-aos="zoom-in">
        <h4 class="top-hdr">{{ $t('HOME.visitorReservation') }}</h4>
        <h2 class="font-36">{{ $t('HOME.visitorReservationtitle') }}</h2>
        <a @click="$router.push({ name: 'VisitorReservationMain' })" class="btn secondary-btn">{{
          $t('HOME.VIEWMORE')
        }}</a>
      </div>
    </div>
  </section>
  <!-- end section -->

  <!-- services section -->
  <section class="services-sec cmn-gap">
    <div class="small-container">
      <div class="services-outr">
        <div class="services-innr">
          <div class="services-img" data-aos="fade-right">
            <a href="javascript:void(0);"
              ><img src="@/assets/images/lease-inquiry-img.jpg" alt=""
            /></a>
          </div>
          <div class="services-content" data-aos="fade-left" data-aos-delay="200">
            <div class="services-content-innr">
              <h4 class="top-hdr">{{ $t('HOME.LeaseInquirySubTitle') }}</h4>
              <h2 class="font-36">{{ $t('HOME.LeaseInquiryTitle') }}</h2>
              <p>{{ $t('HOME.LeaseInquiryDescription') }}</p>
              <a @click="$router.push({ name: 'LeaseInquiry' })" class="btn secondary-btn">{{
                $t('HOME.VIEWMORE')
              }}</a>
            </div>
          </div>
        </div>
        <div class="services-innr">
          <div class="services-img" data-aos="fade-left" data-aos-delay="300">
            <a href="javascript:void(0);"
              ><img src="@/assets/images/retail-mall-img.jpg" alt=""
            /></a>
          </div>
          <div class="services-content" data-aos="fade-right" data-aos-delay="400">
            <div class="services-content-innr">
              <h4 class="top-hdr">{{ $t('HOME.retailtenants') }}</h4>
              <h2 class="font-36">{{ $t('HOME.RetailMall') }}</h2>
              <p>{{ $t('HOME.RetailMallDescription') }}</p>
              <a @click="$router.push({ name: 'RetailMall' })" class="btn secondary-btn">{{
                $t('HOME.VIEWMORE')
              }}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- end section -->

  <!-- parking information section -->
  <section
    class="visitor-reservation parking-information"
    :style="{ backgroundImage: 'url(' + bImage2 + ')' }"
  >
    <div class="small-container">
      <div class="text-center" data-aos="zoom-in">
        <h4 class="top-hdr">{{ $t('HOME.Parkingfacilityinformation') }}</h4>
        <h2 class="font-36">{{ $t('HOME.ParkingInformation') }}</h2>
        <p>
          <span>{{ $t('HOME.address') }}</span
          >{{ $t('HOME.addressText') }}
        </p>
        <a @click="$router.push({ name: 'Parking' })" class="btn secondary-btn">{{
          $t('HOME.VIEWMORE')
        }}</a>
      </div>
    </div>
  </section>
  <!-- end section -->

  <!-- <ConfirmationModal :isConfirm="isOpen" @confirm="handleDoNotShowToday" :cancelBtn="$t('CONFIRMATIONMODAL.cancelBtn')"
    :confirmBtn="$t('CONFIRMATIONMODAL.confirmBtn')" @close="isOpen = false">
    <h5>{{ $t('notice.title') }}</h5>
    <p>{{ $t('notice.Description') }}</p>
    <p>{{ $t('notice.Description1') }}</p>
    <div class="checkbox-wrapper">
      <input type="checkbox" id="doNotShowToday" v-model="doNotShowToday">
      <label for="doNotShowToday">{{ $t('notice.donotShowbtn') }}</label>
    </div>
  </ConfirmationModal> -->

  <ConfirmationModal
    :isConfirm="isOpen"
    @confirm="handleDoNotShowToday"
    :cancelBtn="$t('CONFIRMATIONMODAL.cancelBtn')"
    :confirmBtn="$t('CONFIRMATIONMODAL.confirmBtn')"
    @close="isOpen = false"
    class="homeModal"
  >
    <h5>3F 어메니티 운영 업체 변경에 따른 <br />일부 운영 시간 변경 안내</h5>
    <p>센트로 폴리스 입주사의 보다 나은 서비스 품질 향상을 위해</p>
    <p>피트니스, 카페 라운지의 운영 시간이 아래와 같이 임시 변경됩니다.</p>
    <div class="modal-img">
      <img src="@/assets/images/homeModalImg.png" alt="" />
    </div>

    <div class="checkbox-wrapper">
      <input type="checkbox" id="doNotShowToday" v-model="doNotShowToday" />
      <label for="doNotShowToday">{{ $t('notice.donotShowbtn') }}</label>
    </div>
  </ConfirmationModal>
</template>

<script>
import backImage1 from '@/assets/images/back-image1.jpg'
import backImage2 from '@/assets/images/back-image2.jpg'
import ConfirmationModal from '@/components/ConfimationModal.vue'
export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Home',
  components: {
    ConfirmationModal
  },
  data() {
    return {
      bImage1: backImage1,
      bImage2: backImage2,
      isOpen: false,
      doNotShowToday: false,
      startDate: new Date('2024-12-24'),
      endDate: new Date('2025-01-06')
    }
  },
  mounted() {
    // Check if current date is within exposure period and if modal was shown today
    const currentDate = new Date()
    const lastShown = localStorage.getItem('noticeLastShown')
    const today = new Date().toDateString()

    if (currentDate >= this.startDate && currentDate <= this.endDate) {
      if (lastShown !== today) {
        this.isOpen = true
      }
    }
  },
  methods: {
    handleDoNotShowToday() {
      if (this.doNotShowToday) {
        // Store today's date in localStorage
        localStorage.setItem('noticeLastShown', new Date().toDateString())
      }
      this.isOpen = false
    }
  }
}
</script>

<style scoped>
.modal-img {
  margin-top: 30px;
}

.checkbox-wrapper {
  margin-top: 15px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.checkbox-wrapper input[type='checkbox'] {
  cursor: pointer;
  accent-color: #b9644c;
  width: 16px;
  height: 16px;
}

.checkbox-wrapper label {
  cursor: pointer;
  font-size: 14px;
}
</style>
