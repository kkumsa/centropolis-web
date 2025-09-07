<template>
  <div class="modal-overlay" v-if="isOpen">
    <div class="modal">
      <div class="modal-content">
        <slot></slot>
      </div>
      <button class="btn modal-close" @click="$emit('close')">
        {{ btnName }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SimpleModal',
  props: ['isOpen', 'btnName']
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
}
.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: #fff;
  padding: 20px;
  z-index: 1000;
}
</style>
