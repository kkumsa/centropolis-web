export default {
  setReservationExecutiveFormData(context, payload) {
    context.commit({
      type: 'setReservationExecutiveFormData',
      value: payload.value
    })
  },
  setReservationFitnessFormData(context, payload) {
    context.commit({
      type: 'setReservationFitnessFormData',
      value: payload.value
    })
  }
}
