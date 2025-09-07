<template>
  <div class="retail-mall-info-pallet cmn-gap">
    <div class="medium-container">
      <div class="col-row">
        <div class="col-5" data-aos="fade-right" data-aos-delay="400">
          <div class="retail-mall-main-logo">
            <img :src="imgBaseUrl + TenantsData.shop_logo" alt="Shop_logo" />
          </div>
        </div>
        <div class="col-7" data-aos="fade-left" data-aos-delay="400">
          <h4>{{ TenantsData.title }}</h4>
          <h2 class="font-30">{{ TenantsData.sub_title }}</h2>
          <slot name="retail-listing"></slot>
        </div>
        <slot />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RetailMallInfo',
  props: ['TenantsData'],
  data() {
    return {
      imgBaseUrl: import.meta.env.VITE_SITE_BASE_URL
    }
  }
}
</script>
