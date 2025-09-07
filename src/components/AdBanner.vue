<template>
  <div id="app">
    <div v-if="isOpen" class="banner">
      <div class="modal-innr">
        <img src="@/assets/images/banner/250526.png " class="adBox" />
        <div class="btn-grp">
          <button class="btnBanner" @click="close(false)">{{ $t('MODAL.Check') }}</button>
          <button class="btnBanner" @click="close(true)">{{ $t('MODAL.dontShowAgain') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onBeforeMount } from 'vue'
// import SimpleModal from '@/components/SimpleModal.vue'

const isOpen = ref(true)
const doNotShowPopup = ref(false)
const close = (val) => {
  try {
    isOpen.value = false
    doNotShowPopup.value = val
    if (doNotShowPopup.value) {
      // Save in local storage
      // localStorage.setItem("doNotShowPopup", true);
      const today = new Date().toISOString().split('T')[0]
      localStorage.setItem('doNotShowPopupDate', today)
    }
  } catch (err) {
    console.log(err)
  }
}

onBeforeMount(() => {
  // const doNotShowPopup = localStorage.getItem("doNotShowPopup");
  const lastClosedDate = localStorage.getItem('doNotShowPopupDate')

  // Compare with the current date
  const today = new Date().toISOString().split('T')[0]
  if (lastClosedDate === today) {
    isOpen.value = false
  }
})
</script>

<style scoped lang="scss">
.adBox {
  width: 416px;
  max-width: 100%;
  max-height: 100%;
  height: auto;
  @media (max-width: 1680px) {
    width:416px;
  }
  @media (max-width: 767px) {
    max-width: 250px;
    width:100%;
  }
}
.modal-innr {
  position: relative;
  max-height: 100%;
}
.banner {
  position: fixed;
  top:0;
  bottom:0;
  left:0;
  right:0;
  width: 100vw;
  padding: 16px;
  height: 100vh;
  z-index: 999999;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(0, 0, 0, 0.5);
}
.btn-grp {
  position: absolute;
  bottom: 8px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 10px;
  padding: 0 10px;
}
.btnBanner {
  background: #c56e52;
  max-width: 150px;
  width: 100%;
  height: 40px;
  color: #fff;
  text-align: center;
  font-size: 10px;
  font-weight: 500;
  line-height: 100%;
}
</style>
