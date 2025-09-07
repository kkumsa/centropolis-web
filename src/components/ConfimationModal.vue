<template>
  <div class="modal-overlay" v-if="isConfirm">
    <div class="modal" :class="class">
      <div class="modal-content">
        <slot></slot>
      </div>
      <div class="btn-group modalButton">
        <button class="btn cancel outline outline-red" @click="$emit('close')">
          {{ cancelBtn }}
        </button>
        <button class="btn modal-close" @click="$emit('confirm')">
          {{ confirmBtn }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ConfirmationModal',
  props: ['isConfirm', 'cancelBtn', 'confirmBtn', 'class']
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
