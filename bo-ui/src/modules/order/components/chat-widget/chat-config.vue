<template>
  <transition v-if="isShow" name="modal-wa-link">
    <div class="popup-chat-config">
      <section class="popup__header">
        <p class="popup__title">
          Chat Widget Config
        </p>
        <button type="button" class="close mb-1" @click="onClose">
          <span aria-hidden="true">×</span>
        </button>
      </section>
      <section class="toggle__wrapper">
        <Toggle
          v-model="autoUnlock"
          name="autoUnlock"
          label="Auto-Unlock Chat"
          :true-value="1"
          :false-value="0"
          :checked="autoUnlock === 1"
        />
        <Toggle
          v-model="autoClose"
          name="autoClose"
          label="Auto-Close Chat"
          :true-value="1"
          :false-value="0"
          :checked="autoClose === 1"
        />
        <Toggle
          v-model="autoFillTemplate"
          name="autoFillTemplate"
          label="Auto-Fill Template"
          :true-value="1"
          :false-value="0"
          :checked="autoFillTemplate === 1"
        />
        <div class="action__btn__wrapper">
          <button class="action__btn" @click="onClose">
            Cancel
          </button>
          <button class="action__btn" @click="onSave">
            Save
          </button>
        </div>
      </section>
    </div>
  </transition>
</template>

<script>
import { mapActions, mapGetters, mapMutations } from 'vuex'
import Toggle from 'components/input/togle'

export default {
  components: {
    Toggle
  },
  data () {
    return {
      autoUnlock: 0,
      autoClose: 0,
      autoFillTemplate: 0
    }
  },
  computed: {
    ...mapGetters({
      isShow: 'chatWidget/getIsShowChatConfig',
      getChatWidgetConfig: 'chatWidget/getChatWidgetConfig'
    })
  },
  watch: {
    isShow: {
      handler (newVal) {
        if (newVal) {
          this.setupChatConfig()
        }
      },
      immediate: true
    }
  },
  mounted () {
    document.body.appendChild(this.$el)
    this.setupChatConfig()
  },
  beforeDestroy () {
    if (this.$el && this.$el.parentNode) {
      this.$el.parentNode.removeChild(this.$el)
    }
  },
  methods: {
    ...mapActions({
      setIsShowChatConfig: 'chatWidget/setIsShowChatConfig'
    }),
    ...mapMutations({
      SET_CHAT_WIDGET_CONFIG: 'chatWidget/SET_CHAT_WIDGET_CONFIG'
    }),
    onClose () {
      this.setIsShowChatConfig(false)
    },
    setupChatConfig () {
      const config = this.getChatWidgetConfig

      if (config) {
        this.autoUnlock = config.autoUnlock || 0
        this.autoClose = config.autoClose || 0
        this.autoFillTemplate = config.autoFillTemplate || 0
      } else {
        this.setIsShowChatConfig(true)
      }
    },
    onSave () {
      const { autoUnlock, autoClose, autoFillTemplate } = this
      const config = {
        autoUnlock, autoClose, autoFillTemplate
      }
      this.SET_CHAT_WIDGET_CONFIG(config)

      this.onClose()
    }
  }
}
</script>
<style lang="scss" scoped>
*{
  margin: 0px;
  padding: 0px;
}
.modal-wa-link-enter-active, .modal-wa-link-leave-active {
  transition: all .3s
}
.modal-wa-link-enter, .modal-wa-link-leave-to {
  opacity: 0;
  right: -500px;
}
.popup-chat-config{
  background-color: #ffff;
  position: fixed;
  padding: 14px 20px;
  border-radius: 10px;
  width: 300px;
  top: 120px;
  right: 20px;
  z-index: 99;
  color: #2D2D2D;
  box-shadow: 0px 0px 1px rgba(62, 79, 102, 0.14), 0px 2px 2px rgba(97, 128, 168, 0.25);
}
.popup__title{
  font-size: 18px;
  font-weight: 600;
}
.popup__header{
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.toggle__wrapper{
  margin-top: 20px;
}
.toggle__wrapper  > * + * {
  margin-top: 12px;
}
.action__btn__wrapper{
  display: flex;
  align-items: center;
  justify-content: end;
  gap: 12px;
}
.action__btn{
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background-color: #08A081;
  color: #ffff;
  height: 36px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  padding-right: 12px;
  padding-left: 12px;
  min-width: 100px;
}
</style>
