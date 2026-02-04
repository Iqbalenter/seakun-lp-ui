export default ({ app, store }, inject) => {
  inject('loadingBar', {
    showLoading () {
      store.commit('Loading/showLoading', true)
    },
    hideLoading () {
      store.commit('Loading/hideLoading', false)
    }
  })
}
