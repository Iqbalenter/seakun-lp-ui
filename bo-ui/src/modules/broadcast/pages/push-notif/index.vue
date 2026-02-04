<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6">
            <h1 class="m-0 text-dark">
              Push Notification
            </h1>
          </Column>
        </Row>
      </Container>
    </div>
    <section class="content">
      <Container fluid>
        <Card>
          <template #card-body>
            <div>
              <Row>
                <Column class="col-4">
                  <div class="justify-content-between align-items-center">
                    <SelectOptions
                      v-model="type"
                      :init-value="type"
                      label="Type"
                      input-type="SelectOptions"
                      :data-list="broadcastTypes"
                    />
                    <Input
                      v-model="title"
                      :init-value="title"
                      class="mt-3"
                      label="Title"
                    />
                    <label for="broadcast-content" class="d-block mt-3">Message</label>
                    <textarea id="broadcast-content" v-model="content" class="form-control" rows="3" @input="updateCounter" />
                    <p class="float-right">
                      {{ contentCounter }}
                    </p>
                    <Input
                      v-model="redirectUrl"
                      :init-value="redirectUrl"
                      class="mt-3"
                      label="External URL"
                    />
                    <Button :is-loading="isLoadingBroadcast" class="mt-3" :disabled="isValid" @click="sendBroadcastPushNotif">
                      Broadcast
                    </Button>
                  </div>
                </Column>
                <Column class="col-8">
                  <NotifList ref="notifListRef" />
                </Column>
              </Row>
            </div>
          </template>
        </Card>
      </Container>
    </section>
  </div>
</template>

<script>
import {
  Container,
  Row,
  Column
} from 'components/grid'
import Input from 'components/input/input'
import Button from 'components/button'
import Card from 'components/card/card'
import NotificationService from 'broadcast/services'
import SelectOptions from 'components/input/select-options'
import NotifList from './notif-list'

export default {
  name: 'BroadcastPushNotif',
  components: {
    Container,
    Row,
    Column,
    Card,
    Input,
    Button,
    SelectOptions,
    NotifList
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data: () => ({
    NotificationService,
    type: 'info',
    title: '',
    content: '',
    redirectUrl: '',
    isLoadingBroadcast: false,
    broadcastTypes: [
      {
        text: 'Info',
        value: 'info'
      },
      {
        text: 'Article',
        value: 'article'
      },
      {
        text: 'Promo',
        value: 'promo'
      }
    ],
    contentCounter: 0
  }),
  computed: {
    isValid () {
      let inValid = false
      if (!this.title || !this.content) {
        inValid = true
      } else {
        inValid = false
      }
      return inValid
    }
  },
  mounted () {
    this.NotificationService = new NotificationService(this)
  },
  methods: {
    async sendBroadcastPushNotif () {
      if (this.redirectUrl && !this.redirectUrl.startsWith('https://')) {
        this.$notifier.showMessage({ content: 'External URL must start with https://', color: 'bg-danger', title: 'Invalid URL' })
        return
      }
      this.isLoadingBroadcast = true
      try {
        const payload = {
          type: this.type,
          category: this.type,
          title: this.title,
          content: this.content,
          redirectUrl: this.redirectUrl
        }
        const broadcastRes = await this.NotificationService.sendBroadcastNotif(payload)
        if (broadcastRes.status === 200) {
          this.$notifier.showMessage({ content: 'Broadcast Notification Sent', color: 'bg-success', title: 'Success' })
          this.title = ''
          this.content = ''
          this.redirectUrl = ''
          this.contentCounter = 0
          this.$refs.notifListRef.getBroadcastList()
        }
      } catch (error) {
        this.$notifier.showMessage({ content: error.message, color: 'bg-danger', title: 'Broadcast failed' })
      } finally {
        this.isLoadingBroadcast = false
      }
    },
    updateCounter () {
      this.contentCounter = this.content.length
    }
  }
}
</script>

<style>

</style>
