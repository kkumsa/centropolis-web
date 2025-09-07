export default {
  setReservationExecutiveFormData(state, payload) {
    state.ReservationExecutiveLoungeForm = payload.value
  },
  setReservationFitnessFormData(state, payload) {
    state.ReservationFitnessForm = payload.value
  }
}
