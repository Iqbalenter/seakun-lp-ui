<template>
  <transition name="fade">
    <div
      v-if="visible"
      class="popup-overlay"
      @click.self="hide"
    >
      <div class="popup-box">
        <h5>
          Select the platform to copy
        </h5>

        <div class="popup-buttons">
          <button
            v-for="type in types"
            :key="type"
            class="popup-btn"
            @click="copy(type)"
          >
            {{ type.name }}
          </button>
        </div>

        <button type="button" class="popup-close" @click="hide">
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  </transition>
</template>

<script>
import copyTextWithSource from 'helper/utils/copyText'
import UserServices from 'user/services'

export default {
  data () {
    return {
      UserServices,
      visible: false,
      message: '',
      userUid: '',
      types: [
        {
          name: 'WA',
          slug: 'wa'
        },
        {
          name: 'EMAIL',
          slug: 'email'
        },
        {
          name: 'DEFAULT',
          slug: 'default'
        }
      ]
    }
  },
  mounted () {
    this.UserServices = new UserServices(this)
  },
  methods: {
    show (message, userUid) {
      this.message = message
      this.userUid = userUid
      this.visible = true
    },
    hide () {
      this.visible = false
    },
    async copy (source) {
      try {
        await copyTextWithSource(this.message, source.slug)
        this.hide()
        if (source.slug === 'wa') {
          this.updateReminderChannel()
        }

        if (this.$notifier) {
          this.$notifier.showMessage({
            content: `Copied to clipboard (${source.name})`,
            color: 'bg-success',
            title: 'Success'
          })
        } else {
          alert(`Disalin ke clipboard (source=${source.name})`)
        }
      } catch (err) {
        console.error('[CopyPopup] copy error', err)
      }
    },
    async updateReminderChannel () {
      try {
        await this.UserServices.updateReminderChannel({ userUid: this.userUid, reminderChannel: 'WA' })
      } catch (error) {
        console.error(error)
      }
    }
  }
}
</script>

<style scoped>

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.popup-box {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  padding: 24px;
  width: 90%;
  max-width: 350px;
  text-align: center;
  animation: popup-scale 0.2s ease;
  position: relative;
}

@keyframes popup-scale {
  from {
    transform: scale(0.95);
    opacity: 0.5;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.popup-buttons {
  display: flex;
  justify-content: center;
  gap: 14px;
  margin: 32px 0 16px 0px;
}

.popup-btn {
  background-color: #f5f5f5;
  border: none;
  border-radius: 10px;
  padding: 8px 16px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.2s;
}

.popup-btn:hover {
  background-color: #e5e5e5;
}

.popup-close {
  background: none;
  border: none;
  color: #2d2d2d;
  font-size: 20px;
  cursor: pointer;
  position: absolute;
  top: 0;
  right: 10px;
  font-weight: 800;
}

</style>
