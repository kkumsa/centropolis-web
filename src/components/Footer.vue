<template>
  <footer class="footer-sec">
    <div class="container">
      <div class="footer-top">
        <ul>
          <li>
            <router-link :to="{ path: '/terms-of-use', hash: '#termofuse' }">{{
              $t('FOOTER.termsUse')
            }}</router-link>
          </li>
          <li>
            <router-link :to="{ path: '/terms-of-use', hash: '#privacypolicy' }">{{
              $t('FOOTER.privacyPolicy')
            }}</router-link>
          </li>
          <li>
            <router-link :to="{ path: '/terms-of-use', hash: '#prohibition' }">{{
              $t('FOOTER.prohibition')
            }}</router-link>
          </li>
        </ul>
      </div>
      <div class="footer-bttm">
        <div class="ftr-logo">
          <router-link to="/"><img src="@/assets/icons/footer-logo.svg" alt="" /></router-link>
        </div>
        <div class="ftr-text">
          <p>
            <span>{{ $t('FOOTER.address') }}</span>
            <!-- <a href="mailto:helpdesk@centropolis.seoul.kr">helpdesk@centropolis.seoul.kr</a> -->
          </p>
          <div class="copyrighttxt">
            <p>{{ $t('FOOTER.copyrightText') }}</p>
          </div>
          <!-- <template v-if="isLoggedin"> -->
          <!-- <br />
                        <a :href="`${fileBaseURL}public/apk/CENTROPOLIS.apk`" download="" class="btn secondary-btn">{{
                            $t('HOME.downloadAPKFile') }}</a> -->
          <!-- </template> -->
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      fileBaseURL: import.meta.env.VITE_SITE_BASE_URL,
      isLoggedin: localStorage.getItem('access_token')
    }
  }
}
</script>
