export const state = () => ({
  content: '',
  color: '',
  title: ''
})

export const mutations = {
  showMessage (state, payload) {
    state.content = payload.content
    state.color = payload.color
    state.title = payload.title
  }
}

export default {
  namespaced: true,
  state,
  mutations
}
