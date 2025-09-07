<template>
  <div class="qr-code-block">
    <div class="qr-code-blockinner">
      <h2 class="text-center mb-60">Visitor QR Code</h2>
      <div class="qr-img mb-60">
        <img
          v-if="componentData?.visit_code"
          class="img"
          :src="imgBaseUrl + componentData?.visit_code"
        />
        <img v-else class="img" src="@/assets/images/alterImage.jpeg" />
      </div>
      <div class="qr-content mb-60" v-if="componentData.language === 'ko'">
        <p class="mb-60">
          방문층: {{ componentData.display_building }} {{ componentData.floor }} 층
        </p>
        <p>
          안내사항: 본 QR을 스켄 후 스피드게이트 안내데스크에서 입장을 위한 카드키를 발급받아주세요
        </p>
      </div>
      <div class="qr-content" v-if="componentData.language === 'en'">
        <p class="mb-60">
          Visit Floor: Building
          {{ componentData.display_building.split(' ')[1] }}
          {{ componentData.floor }} floor
        </p>
        <p>
          Notice: Please present and scan above QR code to the information desk and get a card key
          for entrance
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import AmenitiesService from '../../services/API/AmenitiesService'
export default {
  name: 'QRCode',
  data() {
    return {
      imgBaseUrl: import.meta.env.VITE_SITE_BASE_URL,
      componentData: null
    }
  },
  methods: {
    async getCode() {
      try {
        const code = this.$route.params.code
        this.AmenitiesService.getQRCode({ code: code }).then((res) => {
          console.log('data', res)
          this.componentData = res
        })
      } catch (err) {
        console.log(err)
      }
    }
  },
  created() {
    this.AmenitiesService = new AmenitiesService()
    this.getCode()
  }
}
</script>
