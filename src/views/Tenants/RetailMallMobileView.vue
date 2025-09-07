<template>
  <div class="reatil-mall-panel cmn-main-gap">
    <div class="container">
      <TabWrapper
        v-if="floorList?.length > 0"
        loopTab="true"
        @selectedTab="selectedTab"
        :activeTab="currentTab"
      >
        <Tabs v-for="floor in floorList" :title="floor.title" :key="floor.title">
          <div class="mall-tabimg">
            <div class="mall-tab-header">
              <div class="mall-logo">
                <img src="@/assets/images/mall-centropolis-logo.svg" alt="" />
              </div>
              <h2>{{ floor.title }}</h2>
            </div>
            <figure>
              <img :src="getImage(floor.title)" alt="" />
            </figure>
          </div>
          <div class="retail-mall-logo-wrapper">
            <div class="retail-mall-logo" v-for="retail in retailShopsList" :key="retail.retail_id">
              <a
                @click="
                  $router.push({
                    name: 'RetailMallDetailMenuOMobileView',
                    params: { id: retail.retail_id },
                    query: { lang: selectecLang }
                  })
                "
              >
                <div class="retail-mall-logoinner">
                  <figure>
                    <img :src="imgBaseUrl + retail.shop_logo" alt="" />
                  </figure>
                  <h6>{{ retail.title }}</h6>
                  <p>{{ retail.sub_title }}</p>
                </div>
              </a>
            </div>
          </div>
        </Tabs>
      </TabWrapper>
    </div>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import TabWrapper from '@/components/TabWrapper.vue'
import Tabs from '@/components/Tabs.vue'
import RetailService from '../../services/API/RetailService'
import BannerImage from '@/assets/images/tenants-banner.jpg'
import BTWOF from '@/assets/images/floor/B2F.png'
import ONEF from '@/assets/images/floor/1F.png'
import TWOF from '@/assets/images/floor/2F.png'
import moment from 'moment'
export default {
  name: 'RetailMall',
  components: {
    InnerBanner,
    Tabs,
    TabWrapper,
    Breadcrumb
  },
  data() {
    return {
      banner: BannerImage,
      imgBaseUrl: import.meta.env.VITE_SITE_BASE_URL,
      B2FImage: BTWOF,
      ONEFImage: ONEF,
      TWOFImage: TWOF,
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
      ],
      currentTab: '2F',
      floorList: [],
      selectecLang: 'ko',
      retailShopsList: []
    }
  },
  watch: {
    currentTab(val) {
      this.getTenantsShops(val)
    }
  },
  methods: {
    selectedTab(data) {
      this.currentTab = data
    },
    getImage(image) {
      if (image === 'B2F') {
        return this.B2FImage
      } else if (image === '2F') {
        return this.TWOFImage
      } else if (image === '1F') {
        return this.ONEFImage
      } else {
        return this.ONEFImage
      }
    },
    getTenantsShops(data) {
      try {
        let floor = data || '2F'
        this.RetailService.getRetailTenantList({ floor }).then((res) => {
          console.log('res', res)
          this.retailShopsList = res.retail_data.filter((el) => el.status)
        })
      } catch (err) {
        console.log(err)
      }
    },
    getFloors() {
      try {
        this.RetailService.getRetailFloors().then((res) => {
          this.floorList = res.data
            .map((el) => {
              return {
                title: el.value,
                text: el.text
              }
            })
            .reverse()
        })
      } catch (err) {
        console.log(err)
      }
    },
    /** The below function is used to change the language for APP. */
    getLangId(value) {
      this.$i18n.locale = value
      moment.locale(value)
      localStorage.setItem('selectedLang', value || 'ko')
      this.$store.dispatch({
        type: 'setLangId',
        value: value || 'ko'
      })
    }
  },
  created() {
    this.RetailService = new RetailService()
    this.getFloors()
    this.getTenantsShops('')
    console.log(this.$route.query.lang)
    this.selectecLang = this.$route.query.lang || 'ko'
    this.getLangId(this.selectecLang || 'ko')
  }
}
</script>

<style lang="scss" scoped>
.mall-tab-header {
  margin-bottom: 20px;
}
</style>
