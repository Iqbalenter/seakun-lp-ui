export default ({ app, store }, inject) => {
  inject('notifier', {
    showMessage ({ content = '', color = '', title = '' }) {
      store.commit('Snackbar/showMessage', { content, color, title })
    }
  })
}
