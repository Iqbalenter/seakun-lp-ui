<template>
  <div class="content-header">
    <p class="text__title">
      Portfolio Settings
    </p>
    <div class="form__wrapper">
      <div>
        <div class="detail__item">
          <p>User : </p>
          <section>
            <p v-if="isLoading" class="shimmer" />
            <p v-else>
              {{ portfolioDetails.user }}
            </p>
          </section>
        </div>
        <div class="detail__item">
          <p>Transaction : </p>
          <section>
            <p v-if="isLoading" class="shimmer" />
            <p v-else>
              {{ portfolioDetails.transaction }}
            </p>
          </section>
        </div>
        <div class="detail__item">
          <p>Service : </p>
          <section>
            <p v-if="isLoading" class="shimmer" />
            <p v-else>
              {{ portfolioDetails.service }}
            </p>
          </section>
        </div>
        <div class="detail__item">
          <p>Rating :</p>
          <section>
            <p v-if="isLoading" class="shimmer" />
            <p v-else>
              {{ portfolioDetails.rating }}
            </p>
          </section>
        </div>
        <div class="detail__item">
          <p>Android Rating :</p>
          <section>
            <p v-if="isLoading" class="shimmer" />
            <p v-else>
              {{ portfolioDetails.androidRating }}
            </p>
          </section>
        </div>
        <div class="detail__item">
          <p>IOS Rating :</p>
          <section>
            <p v-if="isLoading" class="shimmer" />
            <p v-else>
              {{ portfolioDetails.iosRating }}
            </p>
          </section>
        </div>
        <div class="detail__item">
          <p>Modified By: </p>
          <section>
            <p v-if="isLoading" class="shimmer" />
            <p v-else>
              {{ portfolioDetails.modifiedBy }}
            </p>
          </section>
        </div>
        <div class="detail__item">
          <p>Modified At: </p>
          <section>
            <p v-if="isLoading" class="shimmer" />
            <p v-else>
              {{ formatDate(portfolioDetails.modifiedAt) }}
            </p>
          </section>
        </div>
      </div>
      <div v-if="isAllowedUser" class="button__style">
        <Button variant="primary" size="lg" :is-loading="isLoading" @click="showModal = !showModal">
          Change
        </Button>
      </div>
    </div>
    <ModalForm
      :is-show="showModal"
      :portfolio="portfolioDetails"
      @onClose="showModal = !showModal"
      @onConfirmation="editPortfolio"
    />
  </div>
</template>

<script>
import moment from 'moment'
import { extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import Button from 'components/button'
import MasterService from '../services'
import ModalForm from '../components/portfolio/modal-edit.vue'
import { superAdmin } from '../../../shared/constant/allowed-user'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  components: {
    Button,
    ModalForm
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      MasterService,
      isLoading: true,
      showModal: false,
      portfolioDetails: {
      }
    }
  },
  computed: {
    activeStatus () {
      return this.portfolioDetails.isActive === 1
    },
    modifiedAt () {
      const { modifiedAt } = this.portfolioDetails
      if (modifiedAt) {
        return moment.unix(modifiedAt).format('D MMMM YYYY, HH:mm')
      }
      return '_'
    },
    isAllowedUser () {
      const email = this.$cookies.get('username')
      return superAdmin.includes(email)
    }
  },

  mounted () {
    this.MasterService = new MasterService(this)
    this.fetchPortfolioDetails()
  },
  methods: {
    async fetchPortfolioDetails () {
      try {
        this.isLoading = true
        const fetchRes = await this.MasterService.getPortfolio()
        if (fetchRes.status === 200) {
          const { data } = fetchRes.data
          this.portfolioDetails = {
            ...data
          }
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    },
    async editPortfolio (dataPortfolio) {
      try {
        this.showModal = false
        this.isLoading = true
        const { uid, user, transaction, service, rating, androidRating, iosRating } = dataPortfolio
        const payload = {
          user,
          transaction,
          service,
          rating,
          androidRating,
          iosRating
        }
        const editRes = await this.MasterService.editPortfolio({ uid, payload })
        if (editRes.status === 200) {
          this.$notifier.showMessage({ content: 'Portfolio is updated successfully', color: 'bg-success', title: 'Success' })
          this.fetchPortfolioDetails()
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    },
    updateUnixTimestamp (date) {
      if (date) {
        return moment(date, 'YYYY-MM-DDTHH:mm').unix()
      }
    },
    formatDate (timestamp) {
      const time = moment.unix(timestamp)
      return time.format('D MMMM YYYY')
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
  width: 500px;
  background-color: white;
  padding: 24px;
  border-radius: 12px;

}
.form__wrapper> * + * {
  margin-top: 16px;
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

</style>
