<template>
  <div class="floor-tabpanel cmn-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('RETAIL.RETAILDETAIL.floorGuideTitle') }}</h2>
        <h4>{{ $t('RETAIL.RETAILDETAIL.floorGuidesubTitle') }}</h4>
      </div>
      <TabWrapper
        @selectedTab="switchTab"
        :activeTab="currentTab"
        v-if="floorList?.length > 0"
        :loopTab="true"
      >
        <Tabs v-for="floor in floorList" :title="floor.title" :key="floor.title">
          <div class="floor-tab-box">
            <div class="floor-tab-img">
              <div class="floor-tab-inner">
                <img :src="getImage(floor.title)" alt="" />
              </div>
            </div>
            <div class="floor-tab-right">
              <div class="floor-tab-header">
                <div class="floor-tab-logo">
                  <img src="@/assets/images/mall-centropolis-logo.svg" alt="" />
                </div>
                <h2>{{ floor.title }}</h2>
              </div>
              <p class="info-txt">
                {{ $t('RETAIL.RETAILDETAIL.specialNote') }}
              </p>
              <ul class="floor-tablist" style="cursor: pointer">
                <li
                  v-for="shop in retailShopsList"
                  :key="shop.retail_id"
                  @click="
                    $router.replace({
                      name: 'RetailMallDetailMenuO',
                      params: { id: shop.retail_id }
                    })
                  "
                >
                  <div class="pick-box red-cc-box">
                    <h5>{{ shop.title[0] }}</h5>
                  </div>
                  <h6>{{ shop.title }}</h6>
                </li>
              </ul>
            </div>
          </div>
          <div></div>
        </Tabs>
      </TabWrapper>
    </div>
  </div>
</template>

<script>
import TabWrapper from '@/components/TabWrapper.vue'
import Tabs from '@/components/Tabs.vue'
import RetailService from '../services/API/RetailService'
import BTWOF from '@/assets/images/B2F_new.png'
import ONEF from '@/assets/images/1F.png'
import TWOF from '@/assets/images/2F.jpg'
export default {
  name: 'FloorGuideTab',
  components: {
    Tabs,
    TabWrapper
  },
  data() {
    return {
      B2FImage: BTWOF,
      ONEFImage: ONEF,
      TWOFImage: TWOF,
      currentTab: '2F',
      floorList: [],
      retailShopsList: []
    }
  },
  watch: {
    currentTab(val) {
      this.getTenantsShops(val)
    }
  },
  methods: {
    switchTab(data) {
      try {
        this.currentTab = data
      } catch (err) {
        console.log(err)
      }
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
    }
  },
  created() {
    this.RetailService = new RetailService()
    this.getFloors()
    this.getTenantsShops('')
  }
}
</script>
