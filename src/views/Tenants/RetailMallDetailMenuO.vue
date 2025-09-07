<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenants" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="retail-mall-details-panel retail-mall-details cmn-main-gap">
    <div class="retail-mall-up">
      <div class="container">
        <div class="cmn-hdr text-center" data-aos="fade-down">
          <h2>{{ $t('RETAIL.RETAILDETAIL.title') }}</h2>
          <h4>{{ $t('RETAIL.RETAILDETAIL.subTitle') }}</h4>
        </div>
        <div class="retails-details-banner" data-aos="fade-up">
          <img :src="imgBaseUrl + retailData.shop_image" alt="" />
        </div>
      </div>
    </div>
    <RetailMallInfo
      :TenantsData="{
        title: retailData.title,
        sub_title: retailData.sub_title,
        shop_logo: retailData.shop_logo
      }"
    >
      <template v-slot:retail-listing>
        <ul class="time-listing">
          <li>
            <div class="time-lft">{{ $t('RETAIL.RETAILDETAIL.floor') }}</div>
            <div class="time-rt">{{ retailData.display_floor }}</div>
          </li>
          <li>
            <div class="time-lft">{{ $t('RETAIL.RETAILDETAIL.call') }}</div>
            <div class="time-rt">
              <a href="callto:0263705851" target="_blank">{{
                retailData.phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
              }}</a>
            </div>
          </li>
          <li>
            <div class="time-lft">{{ $t('RETAIL.RETAILDETAIL.open') }}</div>
            <div class="time-rt">{{ retailData.open_time }}</div>
          </li>
        </ul>
        <!-- <h4 class="font-20">{{$t('RETAIL.RETAILDETAIL.description') }}</h4> -->
        <p style="white-space: pre-line">{{ retailData.retail_description }}</p>
        <div class="mt-60">
          <a class="btn" v-if="retailData.url" :href="retailData.url" target="_blank">{{
            $t('RETAIL.RETAILDETAIL.reservationBtn')
          }}</a>
          <a class="btn" v-else @click="isOpen = true">{{
            $t('RETAIL.RETAILDETAIL.reservationBtn')
          }}</a>
        </div>
      </template>
    </RetailMallInfo>
    <div class="retail-mall-menu cmn-gap">
      <div class="container">
        <div class="col-row">
          <div
            :class="retailData.menu_images.length > 1 ? 'col-12' : 'col-6'"
            v-for="menu in retailData.menu_images"
            :key="menu"
          >
            <div class="menu-img" data-aos="fade-up" data-aos-delay="600">
              <img :src="imgBaseUrl + menu" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <FloorGuideTab />
    <SimpleModal :isOpen="isOpen" :btnName="$t('MODAL.Confirm')" @close="isOpen = false">
      <h5>{{ $t('MODAL.retailModalTitle') }}</h5>
      <p>{{ $t('MODAL.retailModalSubTitle') }}</p>
    </SimpleModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import FloorGuideTab from '@/components/FloorGuideTab.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import SimpleModal from '@/components/SimpleModal.vue'
import RetailMallInfo from '@/components/RetailMallInfo.vue'
import RetailService from '../../services/API/RetailService'
import BannerImage from '@/assets/images/tenants-banner.jpg'
import { store } from '@/store/index'
export default {
  name: 'RetailMallDetailMenuO',
  components: {
    InnerBanner,
    FloorGuideTab,
    Breadcrumb,
    RetailMallInfo,
    SimpleModal
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },
  watch: {
    getLangId() {
      this.getRetailTenants(this.id || this.$route.params.id)
    },
    '$route.params'(toParams) {
      this.getRetailTenants(toParams.id)
    }
  },
  data() {
    return {
      banner: BannerImage,
      id: '',
      imgBaseUrl: import.meta.env.VITE_SITE_BASE_URL,
      retailData: null,
      isOpen: false,
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'tenants',
          navigate: 'Home',
          isChild: 'Home'
        },
        {
          name: 'retailTenants',
          navigate: '',
          isChild: 'Tenant Service'
        }
      ]
    }
  },
  methods: {
    async getRetailTenants(id) {
      console.log(this.imgBaseUrl)
      try {
        this.RetailService.getRetailTenantData({ tenant_id: id }).then((res) => {
          console.log('resss===>', res)
          this.retailData = res
        })
      } catch (err) {
        console.log(err)
      }
    }
  },
  created() {
    this.RetailService = new RetailService()
    this.id = this.$route.params.id
    this.getRetailTenants(this.id || this.$route.params.id)
  }
}
</script>
