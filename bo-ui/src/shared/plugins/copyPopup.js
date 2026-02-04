import Vue from 'vue'
import CopyPopup from '../components/modal/copy-popup.vue'

let instance = null

export default (context, inject) => {
  if (!process.client) { return }

  function initInstance () {
    if (!instance) {
      const PopupConstructor = Vue.extend(CopyPopup)
      instance = new PopupConstructor({

        ...context
      })
      instance.$mount()
      document.body.appendChild(instance.$el)
    }
  }

  inject('copyPopup', {
    show (message, userUid) {
      initInstance()
      instance.show(message, userUid)
    },
    hide () {
      if (instance) { instance.hide() }
    }
  })
}
