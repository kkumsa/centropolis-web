<template>
  <div class="innerbanner">
    <figure>
      <img v-if="BannerImage" :src="BannerImage" alt="" />
      <img v-else src="@/assets/images/innerbanner.jpg" alt="" />
    </figure>
    <div class="inner-ban-con">
      <div class="container">
        <h1 v-if="BannerTitle">{{ BannerTitle }}</h1>
        <h1 v-else>Tenants</h1>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'InnerBanner',
  props: ['BannerTitle', 'BannerImage']
}
</script>
