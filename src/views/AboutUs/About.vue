<template>
  <InnerBanner :BannerImage="banner" BannerTitle="About us" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="cmn-main-gap pb-0">
    <div class="container">
      <div class="cmn-hdr text-center" data-aos="fade-down">
        <h2>{{ $t('ABOUTUS.BuildingOverview') }}</h2>
        <h4>{{ $t('ABOUTUS.BuildingOutline') }}</h4>
      </div>
    </div>
    <div class="bck-img" :style="{ backgroundImage: 'url(' + buildingImage + ')' }"></div>
    <div class="container">
      <div class="cmn-gap">
        <div class="overview-otr">
          <div class="overview-left" data-aos="fade-right">
            <h4 class="sub-hdr">{{ $t('ABOUTUS.primeofficebuilding') }}</h4>
            <h2 class="font-36 m-0">
              {{ $t('ABOUTUS.Historyculturealivebreathing')
              }}<span> {{ $t('ABOUTUS.PrimeOfficeBuildingCentropolis') }}</span>
            </h2>
          </div>
          <div class="overview-right" data-aos="fade-left">
            <p class="sub-para">{{ $t('ABOUTUS.primeOfficeDescription') }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="historical-sec">
      <div
        class="historical-bck"
        :style="{ backgroundImage: 'url(' + historicalHeritageImage + ')' }"
      ></div>
      <div class="container">
        <div class="historical-innr" data-aos="fade-right">
          <h4 class="sub-hdr">{{ $t('ABOUTUS.HistoricalHeritage') }}</h4>
          <h2 class="font-36 mb-40">{{ $t('ABOUTUS.FromHanyangtoSeoul') }}</h2>
          <p class="sub-para mb-60">
            {{ $t('ABOUTUS.HistoricalHeritageDescription') }}
          </p>
          <figure>
            <img src="@/assets/images/historical-pic.jpg" alt="" />
          </figure>
        </div>
      </div>
    </div>
    <div class="harmonious-sec cmn-gap">
      <div class="container">
        <div class="harmonious-otr">
          <div class="harmonious-pic" data-aos="fade-right">
            <figure class="scale">
              <img src="@/assets/images/harmoniou-pic.jpg" alt="" />
            </figure>
          </div>
          <div class="harmonious-content" data-aos="fade-left">
            <div class="harmonious-content-innr">
              <h4 class="sub-hdr">{{ $t('ABOUTUS.HarmoniousCoexistence') }}</h4>
              <h2 class="font-36 mb-40">
                {{ $t('ABOUTUS.Koreasuniquetraditions') }}
              </h2>
              <p>{{ $t('ABOUTUS.HarmoniousCoexistenceDescription') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="golden-cross-point" :style="{ backgroundImage: 'url(' + goldenCroosImage + ')' }">
      <div class="container">
        <div class="text-center" data-aos="fade-down">
          <h2 class="font-36">{{ $t('ABOUTUS.GOLDENCROSSPOINT') }}</h2>
          <h6>{{ $t('ABOUTUS.GOLDENCROSSPOINTSubTitle') }}</h6>
          <figure>
            <img style="opacity: 0.7" src="@/assets/images/centropolis.png" alt="" />
          </figure>
          <p>{{ $t('ABOUTUS.GOLDENCROSSPOINTDescription') }}</p>
        </div>
      </div>
    </div>
    <div class="general-informaton cmn-btm-gap pt-100">
      <div class="container">
        <div class="general-informaton-otr">
          <div class="general-informaton-content">
            <h4 class="sub-hdr">{{ $t('ABOUTUS.GeneralInformation') }}</h4>
            <h2 class="font-36 m-0">
              {{ $t('ABOUTUS.Architecturaloutline') }}
            </h2>
            <ul class="general-informaton-list">
              <li>
                <h4>
                  {{ $t('ABOUTUS.Architecturaluse') }}
                  <span>{{ $t('ABOUTUS.PrincipalUse') }}</span>
                </h4>
                <div class="general-informaton-right">
                  <h4>{{ $t('ABOUTUS.ArchitecturaluseValue') }}</h4>
                  <p>{{ $t('ABOUTUS.PrincipalUseValue') }}</p>
                </div>
              </li>
              <li>
                <h4>
                  {{ $t('ABOUTUS.Landarea') }}
                  <span>{{ $t('ABOUTUS.SiteArea') }}</span>
                </h4>
                <div class="general-informaton-right">
                  <h4 v-html="$t('ABOUTUS.LandareaValue')"></h4>
                  <p v-html="$t('ABOUTUS.SiteAreaValue')"></p>
                </div>
              </li>
              <li>
                <h4>
                  {{ $t('ABOUTUS.BuildingArea') }}
                  <span>{{ $t('ABOUTUS.Buildingarea') }}</span>
                </h4>
                <div class="general-informaton-right">
                  <h4>{{ $t('ABOUTUS.BuildingAreaValue') }}</h4>
                  <p v-html="$t('ABOUTUS.BuildingareaValue')"></p>
                </div>
              </li>
              <li>
                <h4>
                  {{ $t('ABOUTUS.GrossfloorArea') }}
                  <span>{{ $t('ABOUTUS.GrossFloorarea') }}</span>
                </h4>
                <div class="general-informaton-right">
                  <h4>{{ $t('ABOUTUS.GrossfloorAreaValue') }}</h4>
                  <p v-html="$t('ABOUTUS.GrossFloorareaValue')"></p>
                </div>
              </li>
              <li>
                <h4>
                  {{ $t('ABOUTUS.CulturalHeritageExhibitionFacilityArea') }}
                  <span>{{ $t('ABOUTUS.CulturalExhibitionArea') }} </span>
                </h4>
                <div class="general-informaton-right">
                  <h4>
                    {{ $t('ABOUTUS.CulturalHeritageExhibitionFacilityAreaValue') }}
                  </h4>
                  <p v-html="$t('ABOUTUS.CulturalExhibitionAreaValue')"></p>
                </div>
              </li>
              <li>
                <h4>
                  {{ $t('ABOUTUS.Floorarearatio') }}
                  <span>{{ $t('ABOUTUS.FloorAreaRatio(FAR)') }}</span>
                </h4>
                <div class="general-informaton-right">
                  <h4>{{ $t('ABOUTUS.FloorarearatioValue') }}</h4>
                  <p>{{ $t('ABOUTUS.FloorAreaRatio(FAR)Value') }}</p>
                </div>
              </li>
              <li>
                <h4>
                  {{ $t('ABOUTUS.Coverageratio') }}
                  <span>{{ $t('ABOUTUS.BuildingCoverageRatio') }}</span>
                </h4>
                <div class="general-informaton-right">
                  <h4>{{ $t('ABOUTUS.CoverageratioValue') }}</h4>
                  <p>{{ $t('ABOUTUS.BuildingCoverageRatioValue') }}</p>
                </div>
              </li>
              <li>
                <h4>
                  {{ $t('ABOUTUS.Scale') }}
                  <span>{{ $t('ABOUTUS.BuildingScale') }}</span>
                </h4>
                <div class="general-informaton-right">
                  <h4>{{ $t('ABOUTUS.ScaleValue') }}</h4>
                  <p v-html="$t('ABOUTUS.BuildingScaleValue')"></p>
                </div>
              </li>
              <li>
                <h4>
                  {{ $t('ABOUTUS.Height') }}
                  <span>{{ $t('ABOUTUS.buildScale') }}</span>
                </h4>
                <div class="general-informaton-right">
                  <h4 class="mb-0">{{ $t('ABOUTUS.HeightValue') }}</h4>
                </div>
              </li>
              <li>
                <h4>
                  {{ $t('ABOUTUS.Numberparkingspaces') }}
                  <span>{{ $t('ABOUTUS.ParkingCapacity') }}</span>
                </h4>
                <div class="general-informaton-right">
                  <h4>{{ $t('ABOUTUS.NumberparkingspacesValue') }}</h4>
                  <p>{{ $t('ABOUTUS.ParkingCapacityValue') }}</p>
                </div>
              </li>
            </ul>
          </div>
          <div class="general-informaton-pic">
            <figure class="scale">
              <img src="@/assets/images/information-pic.jpg" alt="" />
            </figure>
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
import HistoricalImage from '@/assets/images/back2.jpg'
import GcImage from '@/assets/images/back3.jpg'
import buildImage from '@/assets/images/building-pic.jpg'
export default {
  name: 'About',
  components: {
    InnerBanner,
    Breadcrumb
  },

  data() {
    return {
      goldenCroosImage: GcImage,
      buildingImage: buildImage,
      historicalHeritageImage: HistoricalImage,
      banner: BannerImage,
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'aboutUs',
          navigate: '',
          isChild: 'About'
        },
        {
          name: 'buildingOverview',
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
