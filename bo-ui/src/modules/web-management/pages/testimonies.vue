<template>
  <div class="content-header">
    <p class="text__title">
      Testimonies
    </p>
    <div class="form__wrapper ">
      <header class="d-flex justify-content-between flex__gap">
        <Button variant="primary" size="lg" @click="handleCreateModal">
          Add testimonials
        </Button>
        <div>
          <Button v-if="!isEditSquence" variant="primary" size="lg" @click="isEditSquence = !isEditSquence">
            Edit Sequence
          </Button>
          <Button
            v-else
            variant="primary"
            size="lg"
            :is-loading="isEditingSquance"
            @click="editSquance"
          >
            Save
          </Button>
        </div>
      </header>
      <div class="card__wrapper hide-scrollbar mt-4">
        <div class="d-flex flex-wrap" style="gap: 20px;">
          <div
            v-for="(card, index) in testimonies"
            :key="card.id"
            :draggable="isEditSquence"
            :role="isEditSquence ? 'button' : ''"
            class="card mb-0 cursor-move rounded-lg shadow"
            style="width: 18rem"
            @dragstart="onDragStart(index)"
            @dragover.prevent
            @drop="onDrop(index)"
          >
            <div class="card-body" style="display: block !important;">
              <div class="d-flex align mb-2">
                <h5 class="card-title one-line">
                  {{ card.name }}
                </h5>
              </div>
              <div class="d-flex align mb-3">
                <h6 class="card-text text-info" style="font-size: 14px;">
                  {{ formatDate(card) }}
                </h6>
              </div>
              <a :href="card.source" target="_blank" class="card-text three-lines mb-3" style="color: green;">
                {{ card.source }}
              </a>
              <div class="d-flex">
                <p role="button" class="text-info mb-0" @click="handleEditModal(card)">
                  Edit
                </p>
                <p class="ml-3 mb-0 text-danger" role="button" @click="openDeleteModal(card)">
                  Delete
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <ModalTestimonial
      :is-show="isShowModal"
      :is-loading="isSubmitting"
      :testimony-data="selectedTestimony"
      @createTestimonial="onCreateTestimonial"
      @editTestimonial="onEditTestimonial"
      @onClose="isShowModal = !isShowModal"
    />
    <ModalDeleteConfirmation
      :is-show="isShowDeleteModal"
      :data="selectedTestimony"
      :is-loading="isDeleting"
      @onClose="isShowDeleteModal = !isShowDeleteModal"
      @delete="deleteTestimony"
    />
  </div>
</template>

<script>
import Button from 'components/button'
import moment from 'moment'
import ModalTestimonial from '../components/testimonies/modal-testimonial.vue'
import MasterService from '../services'
import ModalDeleteConfirmation from '../components/testimonies/modal-delete-confirmation.vue'

export default {
  components: {
    Button,
    ModalTestimonial,
    ModalDeleteConfirmation
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      MasterService,
      isFetchingTestimonies: false,
      draggedIndex: null,
      isShowModal: false,
      isShowDeleteModal: false,
      isEditSquence: false,
      testimonies: [],
      isSubmitting: false,
      isDeleting: false,
      selectedTestimony: null,
      isEditingSquance: false
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
    this.getTestimonies()
  },
  methods: {
    onDragStart (index) {
      this.draggedIndex = index
    },
    onDrop (dropIndex) {
      const draggedCard = this.testimonies[this.draggedIndex]
      this.testimonies.splice(this.draggedIndex, 1)
      this.testimonies.splice(dropIndex, 0, draggedCard)
      this.draggedIndex = null
    },
    handleEditModal (data) {
      this.selectedTestimony = data
      this.isShowModal = !this.isShowModal
    },
    handleCreateModal () {
      this.selectedTestimony = {}
      this.isShowModal = !this.isShowModal
    },
    async getTestimonies () {
      try {
        this.isFetchingTestimonies = true
        const testimoniesRes = await this.MasterService.getTestimonies()
        const { data } = testimoniesRes.data
        if (data) {
          const sortList = data.sort((a, b) => { return a.sequence - b.sequence })
          this.testimonies = sortList
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isFetchingTestimonies = false
      }
    },
    async onCreateTestimonial (payload) {
      try {
        this.isSubmitting = true
        const createRes = await this.MasterService.createTestimonial(payload)
        if (createRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Testimony Successfully Created',
            color: 'bg-success',
            title: 'Success'
          })
          this.getTestimonies()
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isSubmitting = false
        this.isShowModal = false
      }
    },
    async onEditTestimonial (payload) {
      try {
        this.isSubmitting = true
        const { uid } = this.selectedTestimony
        const createRes = await this.MasterService.editTestimonial({ uid, payload })
        if (createRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Testimony Successfully Updated',
            color: 'bg-success',
            title: 'Success'
          })
          this.getTestimonies()
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isSubmitting = false
        this.isShowModal = false
      }
    },
    openDeleteModal (data) {
      this.isShowDeleteModal = !this.isShowDeleteModal
      this.selectedTestimony = data
    },
    async deleteTestimony ({ uid }) {
      try {
        this.isDeleting = true
        const deleteRes = await this.MasterService.deleteTestimony(uid)
        if (deleteRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Testimony Successfully Deleted',
            color: 'bg-success',
            title: 'Success'
          })
          this.getTestimonies()
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isDeleting = false
        this.isShowDeleteModal = false
      }
    },
    async editSquance () {
      try {
        this.isEditingSquance = true
        const uids = this.testimonies.map(item => item.uid)
        const paylaod = {
          testimonyUID: uids
        }
        const editRes = await this.MasterService.editSquance(paylaod)
        if (editRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Testimony Successfully Updated',
            color: 'bg-success',
            title: 'Success'
          })
          this.getTestimonies()
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isEditSquence = false
        this.isEditingSquance = false
      }
    },
    formatDate ({ date }) {
      return moment.unix(date).format('D MMMM YYYY')
    }
  }

}
</script>
<style scoped>

.text__title{
  font-size: 24px;
  font-weight: 600;
}
.form__wrapper{
  min-width: 500px;
  background-color: white;
  padding: 24px;
  border-radius: 12px;

}

.button__style{
  display: flex;
  justify-content: end;
}

.detail__item{
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.edit-btn{
    position: absolute;
    top: 5px;
    right: 5px;
    z-index: 20;
}
.card__wrapper{
    overflow-x: scroll;
}
.testimony__card{
    border: 1px solid rgba(0, 0, 0, 0.125);
    border-radius: 12px;
    min-width: 200px;
    max-width: 200px;
    font-size: 14px;
    height: 250px;
}
.border__primary{
  border: 1px solid #86D0C1 !important;
}

.card__name{
    min-height: 50px;
}
.truncate{
    max-width: 180px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    margin-top: -10px;
}
.truncate:hover{
    color: #86D0C1;
}
.delete-btn{
  position: absolute;
  top: 45px;
  right: 5px;
  z-index: 20;
}

</style>
