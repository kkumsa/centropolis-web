import TenantServiceGetters from './getters'
import TenantServiceMutation from './mutations'
import TenantServiceActions from './actions'

export default {
  namespaced: true,
  state() {
    return {
      ReservationExecutiveLoungeForm: null,
      ReservationFitnessForm: null
    }
  },
  getters: TenantServiceGetters,
  mutations: TenantServiceMutation,
  actions: TenantServiceActions
}
