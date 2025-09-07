// src/stores/tenantServiceStore.js (예시 파일명)
import { defineStore } from 'pinia'

export const useTenantServiceStore = defineStore('tenantService', {
  state: () => ({
    ReservationExecutiveLoungeForm: null,
    ReservationFitnessForm: null
  }),
  getters: {
    getReservationExecutiveLoungeFormData: (state) => state.ReservationExecutiveLoungeForm,
    getReservationFitnessFormData: (state) => state.ReservationFitnessForm
  },
  actions: {
    setReservationExecutiveFormData(payload) {
      this.ReservationExecutiveLoungeForm = payload.value // 직접 상태 변경
    },
    setReservationFitnessFormData(payload) {
      this.ReservationFitnessForm = payload.value // 직접 상태 변경
    }
  }
})
