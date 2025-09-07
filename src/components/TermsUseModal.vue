<template>
  <div class="modal-overlay" v-if="isOpen">
    <div class="modal modal-wd">
      <div class="modal-header">
        <div class="modal-cancel">
          <img
            class="modal-cross-icon"
            src="@/assets/icons/cross-icon.svg"
            @click="$emit('close')"
            alt=""
          />
          <img
            class="modal-cross-icon-mbl"
            src="@/assets/icons/cross-icon-mbl.svg"
            @click="$emit('close')"
            alt=""
          />
        </div>
      </div>
      <div class="modal-content">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TermsUseModal',
  props: ['isOpen']
}
</script>

<style scoped>
.modal-cancel {
  position: relative;
  top: 0;
  right: 0;
  cursor: pointer;
  padding: 40px;
}
.modal-cross-icon {
  width: 80px;
  height: 80px;
  margin-left: auto;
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
@media only screen and (max-width: 1600px) {
  .modal-cancel {
    padding: 20px;
  }
}
@media only screen and (max-width: 991px) {
  .modal-cancel {
    padding: 16px;
  }
  .modal-cross-icon {
    width: 32px;
    height: 32px;
  }
}
</style>
