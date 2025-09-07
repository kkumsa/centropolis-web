<template>
  <div
    class="personal-inform"
    v-html="$t('CONSENT.Description', { email: 'helpdesk@centropolis.seoul.kr' })"
  ></div>
</template>

<script>
export default {
  name: 'COnsentDescription'
}
</script>
