<template>
  <div class="modal-overlay" v-if="isConfirm">
    <div class="modal">
      <div class="modal-content">
        <slot></slot>
      </div>
      <div class="modalButton">
        <button class="btn modal-close" @click="$emit('Confirm')">Confirm</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ConfirmationModal',
  props: ['isConfirm']
}
</script>

<style scoped>
.modalButton {
  display: -webkit-box;
}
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

.modal-close {
  color: white;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 18px 16px;
  min-width: 150px !important;
  height: 52px;
  background: #b9644c;
  flex: none;
  order: 1;
  align-self: stretch;
  flex-grow: 1;
}
</style>
