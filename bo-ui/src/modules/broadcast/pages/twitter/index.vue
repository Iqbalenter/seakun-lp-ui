<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6">
            <h1 class="m-0 text-dark">
              Tweet Sender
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
                <Column class="col-4 pt-1">
                  <div class="justify-content-between align-items-center">
                    <textarea
                      id="broadcast-content"
                      v-model="form.content"
                      placeholder="Write something awesome!"
                      class="form-control"
                      rows="7"
                    />
                    <p v-if="error.content" class="text-danger">
                      {{ error.content }}
                    </p>
                    <div class="mt-3">
                      <InputFile
                        v-if=" form.file.length < 4"
                        name="image"
                        placeholder="Add File"
                        add-class="img-input"
                        variant="long"
                        accept="video/*,image/*"
                        :max="4"
                        @onUploadFile="onUnploadFile"
                      />
                      <div v-if="form.file.length > 0" class="file__wrapper mt-3">
                        <section v-for="(file,idx) in form.file" :key="idx">
                          <div class="media-wrapper">
                            <div class="file-name">
                              {{ file.name }}
                            </div>
                            <div role="button" class="rounded-full delete-icon bg-danger" @click="deleteFile(file)">
                              <IconDelete class="delete" color="white" />
                            </div>
                          </div>
                        </section>
                      </div>

                      <Button class="mt-3 w-100 py-2" :is-loading="isLoading" @click="handleSubmit">
                        Tweet
                      </Button>
                    </div>
                  </div>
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

import Button from 'components/button'
import Card from 'components/card/card'
import NotificationService from 'broadcast/services'
import IconDelete from 'shared/components/icon/delete.vue'
import InputFile from '../../../../shared/components/input/input-file.vue'

export default {
  name: 'Twitter',
  components: {
    Container,
    Row,
    Column,
    Card,
    InputFile,
    Button,
    IconDelete
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data: () => ({
    NotificationService,
    isLoading: false,
    type: 'info',
    form: {
      content: '',
      file: []
    },
    error: {
      content: false
    }
  }),

  mounted () {
    this.NotificationService = new NotificationService(this)
  },
  methods: {
    onUnploadFile (e) {
      const file = e.target.files[0]
      if (file) {
        // size <= 5mb
        const maxSizeInBytes = 5 * 1024 * 1024
        if (file.size > maxSizeInBytes) {
          this.$notifier.showMessage({
            content: 'File size must be less than or equal to 5MB.',
            color: 'bg-danger',
            title: 'Error'
          })
        } else {
          this.form.file.push(file)
        }
      }
    },
    deleteFile ({ name }) {
      this.form.file = this.form.file.filter(item => item.name !== name)
    },
    async handleSubmit () {
      try {
        this.isLoading = true
        if (!this.form.content) {
          this.error.content = ' This field is required'
          return
        }
        this.error.content = ''

        const { file, content } = this.form

        const hasFile = Array.isArray(file) && file.length > 0 ? 1 : 0

        const formData = new FormData()
        file.forEach((file) => {
          formData.append('file', file)
        })
        formData.append('content', content)
        formData.append('hasMedia', hasFile)

        const postres = await this.NotificationService.uploadTweet(formData)
        if (postres.status === 200) {
          this.$notifier.showMessage({ content: 'Tweet sent', color: 'bg-success', title: 'Success' })
          this.form = {
            file: [],
            content: ''
          }
        }
      } catch (error) {
        this.$notifier.showMessage({ content: error.message, color: 'bg-danger', title: 'Sending tweet failed' })
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>

<style scoped>
.file-name{
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.media-wrapper {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
  padding: 10px;
  border: 1px solid #52af9c;
  border-radius: 10px;
}
.delete-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}
.delete {
  width: 15px;
}
.file__wrapper > * + *{
  margin-top: 12px;
}
</style>
