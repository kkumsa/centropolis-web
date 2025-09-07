<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Community" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="notice-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('ADVERTISEMENT.subTitle') }}</h2>
        <h4>{{ $t('ADVERTISEMENT.title') }}</h4>
      </div>
      <div class="notice-announcement-panel">
        <div class="notice-announcement-left">
          <div class="announcement-bell">
            <p>
              <span><img src="@/assets/icons/bell-ic.svg" alt="" /></span>{{ category }}
            </p>
          </div>
          <div class="announcement-content">
            <h2 class="announcement-title" :title="title">{{ title }}</h2>
          </div>
        </div>
        <div class="notice-announcement-right">
          <div class="announcement-time">
            <h5>{{ created_date }}</h5>
          </div>
        </div>
      </div>

      <div class="description" v-if="!fileName.match(/\.(jpeg|jpg|gif|png)$/)">
        <p style="white-space: pre-line" :title="description">
          {{ description }}
        </p>
      </div>

      <div class="notice-figure">
        <img v-if="fileName.match(/\.(jpeg|jpg|gif|png)$/)" :src="imgBaseUrl + fileName" alt="" />
        <span v-if="!fileName.match(/\.(jpeg|jpg|gif|png)$/)">
          <a :href="`${imgBaseUrl}${fileName}`" download target="_blank">{{
            fileName.split('/')[3]
          }}</a>
        </span>
      </div>

      <div class="description" v-if="fileName.match(/\.(jpeg|jpg|gif|png)$/)">
        <p style="white-space: pre-line" :title="description">
          {{ description }}
        </p>
      </div>

      <a href="javascript:void(0);" @click="$router.go(-1)" class="btn outline">{{
        $t('ADVERTISEMENT.ADVERTISEMENTDETAIL.Tolist')
      }}</a>
    </div>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import AdvertisementService from '@/services/API/AdvertisementService.js'
import BannerImage from '@/assets/images/community-banner.jpg'
import { store } from '@/store/index'
export default {
  name: 'AdvertisementDetail',
  components: {
    InnerBanner,
    Breadcrumb
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },
  watch: {
    getLangId() {
      this.getDataById(this.$route.params.id)
    }
  },

  data() {
    return {
      imgBaseUrl: import.meta.env.VITE_SITE_BASE_URL,
      banner: BannerImage,
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'community',
          navigate: 'Home',
          isChild: ''
        }
        // {
        //     name: '',
        //     navigate: '',
        //     isChild: 'Notice'
        // }
      ],
      title: '',
      created_date: '',
      description: '',
      status: '',
      attachment_file_name: '',
      is_pinned: '',
      category: '',
      fileName: ''
    }
  },
  created() {
    this.AdvertisementService = new AdvertisementService()
    this.getDataById(this.$route.params.id)
  },
  methods: {
    async getDataById(id) {
      try {
        this.AdvertisementService.getAdvertisementById(id || this.$route.params.id).then((res) => {
          console.log('response--->>>', res)
          // this.notice_id = res.data.notice_id;
          this.title = res.title
          this.description = res.description
          this.created_date = res.created_date
          this.status = res.status
          this.is_pinned = res.is_pinned
          this.attachment_file_name = res.attachment_file_name_download
          this.fileName = res.attachment_file_name
          this.category = res.category
        })
      } catch (err) {
        console.log(err)
      }
    }
  }
}
</script>

<style scoped>
.description {
  text-align: left;
  margin: 50px 50px 50px 50px;
  font-size: 18px;
}
</style>
