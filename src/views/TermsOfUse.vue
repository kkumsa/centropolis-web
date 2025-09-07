<template>
  <div
    class="inner-wrapper"
    v-html="$t('PRIVACYPOLICY.content', { email: 'helpdesk@centropolis.seoul.kr' })"
  ></div>
</template>

<script>
export default {
  name: 'TermsOfUseEnglish'
}
</script>
