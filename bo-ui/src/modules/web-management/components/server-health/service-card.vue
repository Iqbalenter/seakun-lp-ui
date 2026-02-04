<template>
  <div class="monitor-card" :class="status">
    <div class="info">
      <p class="status-text">
        {{ data.name }}
      </p>
      <p class="server-name">
        {{ isOnline ? 'ONLINE' : 'OFFLINE' }}
      </p>
    </div>

    <div class="bar-container" :class="{ disabled: !isOnline }">
      <div
        v-for="n in 6"
        :key="n"
        :class="[isRestarting ? 'bar__restarting' :'bar']"
        :style="{
          animationDelay: (Math.random() * 2).toFixed(2) + 's'
        }"
      />
    </div>

    <button class="restart-btn" :disabled="isRestarting || !isAllowedRestartUsers" @click="onClickRestart">
      {{ isRestarting ? 'Restarting...' : 'Restart' }}
    </button>
  </div>
</template>

<script>
import { allowedRestartUsers } from 'constant/allowed-user'
export default {
  props: {
    data: {
      type: Object,
      default: () => ({})
    }
  },
  data () {
    return {
      allowedRestartUsers,
      isRestarting: false,
      serviceData: {}
    }
  },
  computed: {
    isOnline () {
      return this.serviceData.status === 'online'
    },
    status () {
      return this.isOnline ? 'online' : 'offline'
    },
    isAllowedRestartUsers () {
      const username = this.$cookies.get('username')
      return this.allowedRestartUsers.includes(username)
    }
  },
  watch: {
    data: {
      handler (val) {
        if (val) {
          this.serviceData = { ...val }
        }
      },
      immediate: true
    }
  },
  methods: {
    async onClickRestart () {
      try {
        this.isRestarting = true
        const service = this.data
        const restartRes = await new Promise((resolve, reject) => {
          this.$emit('onClickRestart', { resolve, reject, service })
        })
        if (restartRes.status === 200) {
          this.serviceData.status = 'offline'
          this.$notifier.showMessage({ content: 'Server restarted successfully.', color: 'bg-success', title: 'Success' })
          setTimeout(() => {
            this.serviceData.status = 'online'
          }, 500)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error Occured, please Try Again Later', color: 'bg-danger', title: 'Error' })
        console.error(error)
      } finally {
        this.isRestarting = false
      }
    }
  }
}
</script>

<style scoped>
.monitor-card {
  width: 240px;
  height: 180px;
  background-color: #2b2b2b;
  border: 2px solid #444;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 0 10px rgba(0,0,0,0.3);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  font-family: 'Segoe UI', sans-serif;
}

.monitor-card.online {
  border-color: #00ff80;
}

.monitor-card.offline {
  border-color: #ff4d4d;
}

.info {
  text-align: center;
}

.status-text {
  font-size: 16px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 4px;
}

.server-name {
  font-size: 14px;
  color: #ccc;
}

/* Bar Animation Area */
.bar-container {
  display: flex;
  gap: 6px;
  align-items: flex-end;
  height: 60px;
  margin: 10px 0;
}

.bar {
  width: 10px;
  height: 100%;
  background-color: #00ff80;
  border-radius: 2px;
  animation: barWave 18s ease-in-out infinite;
  transform-origin: bottom center;
}

.bar__restarting{
  width: 10px;
  height: 100%;
  background-color: #00ff80;
  border-radius: 4px;
  animation: barWaveLoading 8s forwards;
  transform-origin: bottom center;
}

.bar-container.disabled .bar {
  animation: none;
  height: 10px;
  background-color: #ff4d4d;
}

@keyframes barWaveLoading{
  0% {
    transform: scaleY(1);
  }
  25% {
    transform: scaleY(0.9);
  }
  50% {
    transform: scaleY(0.6);
  }
  75% {
    transform: scaleY(0.4);
  }
  100% {
    transform: scaleY(0.1);
  }
}

@keyframes barWave {
  0% {
    transform: scaleY(0.4);
  }
  25% {
    transform: scaleY(0.9);
  }
  50% {
    transform: scaleY(0.6);
  }
  75% {
    transform: scaleY(1);
  }
  100% {
    transform: scaleY(0.4);
  }
}

.restart-btn {
  padding: 6px 14px;
  background-color: #f0f0f0;
  color: #222;
  border: none;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.restart-btn:hover {
  background-color: #dddddd;
}
.restart-btn:disabled,
.restart-btn[disabled] {
  background-color: #e5e5e5;
  color: #aaa;
  cursor: not-allowed;
  opacity: 0.7;
}

</style>
