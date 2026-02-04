<template>
  <div class="container__service">
    <h1 class="text__title">
      Server Health
    </h1>
    <section class="card__wrapper">
      <ServiceCard v-for="(item, index) in serviceList" :key="index" :data="item" @onClickRestart="handleRestartService" />
    </section>
  </div>
</template>

<script>
import GatewayService from '../services/gateway'
import ServiceCard from '../components/server-health/service-card.vue'
export default {
  components: {
    ServiceCard
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      GatewayService,
      serviceList: [
        {
          name: 'Master',
          value: 'master',
          status: 'online',
          restartKey: 'getMasterHealth'
        },
        {
          name: 'Authentication',
          value: 'auth',
          status: 'online',
          restartKey: 'getAuthHealth'
        },
        {
          name: 'Order',
          value: 'order',
          status: 'online',
          restartKey: 'getOrderHealth'
        },
        {
          name: 'Payment',
          value: 'payment',
          status: 'online',
          restartKey: 'getPaymentHealth'
        },
        {
          name: 'User',
          value: 'user',
          status: 'online',
          restartKey: 'getUserHealth'
        },
        {
          name: 'Customer',
          value: 'customer',
          status: 'online',
          restartKey: 'getCustomerHealth'
        },
        {
          name: 'Notification',
          value: 'payment',
          status: 'online',
          restartKey: 'getNotificationHealth'
        },
        {
          name: 'Media',
          value: 'media',
          status: 'online'
        },
        {
          name: 'Chat',
          value: 'chat',
          status: 'online',
          restartKey: 'getChatHealth'
        }

      ],
      healthCheckInterval: null
    }
  },
  mounted () {
    this.GatewayService = new GatewayService(this)
    this.getHealthCheck()

    this.healthCheckInterval = setInterval(() => {
      this.getHealthCheck()
    }, 5000)
  },
  beforeDestroy () {
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval)
      this.healthCheckInterval = null
    }
  },
  methods: {
    async handleRestartService ({ resolve, reject, service }) {
      try {
        const payload = {
          service: service.value
        }
        const restartRes = await this.GatewayService.restartService(payload)
        resolve(restartRes)
      } catch (error) {
        reject(error)
        console.error('error', error)
      }
    },
    async getHealthCheck () {
      // optional: set "checking" state per item
      // this.serviceList = this.serviceList.map(it => ({ ...it, checking: true }))

      const tasks = this.serviceList.map(async (item) => {
        if (!item.restartKey) { return item }

        try {
          const res = await this.GatewayService[item.restartKey]()
          return { ...item, status: res?.status === 200 ? 'online' : 'offline' }
        } catch (e) {
          return { ...item, status: 'offline' }
        }
      })

      const updated = await Promise.all(tasks)

      this.serviceList = updated
    }

  }
}
</script>

<style scoped>
*{
  margin: 0px;
  padding: 0px;
}
.container__service{
  padding: 32px 40px;
}

.text__title{
  font-size: 24px;
  font-weight: 600;
}
.card__wrapper{
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 20px;
}
</style>
