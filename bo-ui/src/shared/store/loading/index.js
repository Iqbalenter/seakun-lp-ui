
export const state = () => ({
  isSHow: false
})

export const mutations = {
  showLoading (state, payload) {
    state.isSHow = true
  },
  hideLoading (state, payload) {
    state.isSHow = false
  }
}

export default {
  namespaced: true,
  state,
  mutations
}
