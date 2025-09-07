import { defineStore } from 'pinia'
// import createPersistedState from "vuex-persistedstate";
import rootGetters from './getters'
import rootMutations from './mutations'
import rootActions from './actions'

// import Modules

import TenantServiceModule from './TenantService/index'

export const store = defineStore('store', {
  // plugins: [createPersistedState()],
  modules: {
    TenantService: TenantServiceModule
  },
  state: () => ({
    lang: 'ko'
  }),
  getters: rootGetters,
  mutations: rootMutations,
  actions: rootActions
})

// export default store;
