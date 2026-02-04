
import Vue from 'vue'
import Vuex from 'vuex'
import MasterService from 'master/services'
Vue.use(Vuex)

const state = () => ({
  referentialFilter: {
    page: 1,
    limit: 500
  },
  referential: {
    list: [],
    loading: false
  },
  providerFilter: {
    page: 1,
    limit: 100
  },
  provider: {
    list: [],
    loading: false
  },
  providerDropDown: []
})

const getters = {
  getProviderFilter (state) {
    return state.providerFilter
  },
  getProvider (state) {
    return state.provider
  },
  getReferentialFilter (state) {
    return state.referentialFilter
  },
  getReferential (state) {
    return state.referential
  },
  getProviderDropDown (state) {
    return state.providerDropDown
  }
}

const mutations = {
  SET_PROVIDER_LOADING (state, loading) {
    state.provider = {
      ...state.provider,
      loading
    }
  },
  SET_PROVIDER_LIST (state, data) {
    state.provider = {
      ...state.provider,
      list: data
    }
  },
  SET_REFERENTIAL_LOADING (state, loading) {
    state.referential = {
      ...state.referential,
      loading
    }
  },
  SET_REFERENTIAL_LIST (state, data) {
    state.referential = {
      ...state.referential,
      list: data
    }
  },
  SET_PROVIDER_DROPDOWN (state, list) {
    state.providerDropDown = list.map((provider) => {
      return {
        ...provider,
        text: provider.name,
        value: provider.uid,
        slug: provider.slug
      }
    })
  }

}

const actions = {
  async getReferential ({ commit, state }) {
    commit('SET_REFERENTIAL_LOADING', true)
    const MasterServices = new MasterService(this)
    try {
      const fetchReferential = await MasterServices.getReferential(state.referentialFilter)
      if (fetchReferential.data) {
        const { data } = fetchReferential.data
        commit('SET_REFERENTIAL_LIST', data)
      } else {
        throw new Error(fetchReferential)
      }
    } catch (error) {
      console.error(error)
    }
    commit('SET_REFERENTIAL_LOADING', false)
  },
  async getProvider ({ commit, state }) {
    commit('SET_PROVIDER_LOADING', true)
    const MasterServices = new MasterService(this)
    try {
      const fetchProvider = await MasterServices.getProvider(state.providerFilter)
      if (fetchProvider.data) {
        const { data } = fetchProvider.data
        commit('SET_PROVIDER_LIST', data)
        commit('SET_PROVIDER_DROPDOWN', data)
      } else {
        throw new Error(fetchProvider)
      }
    } catch (error) {
      console.error(error)
    }
    commit('SET_PROVIDER_LOADING', false)
  }

}

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations
}
