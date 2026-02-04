<template>
  <div class="modal__edit__container">
    <div class="popup__wrapper">
      <header class="popup__header">
        <p>Edit Profile</p>
        <!-- close btn -->
        <div class="cursor--pointer" @click="$emit('onClose')">
          <svg width="32" height="33" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.2556 8.87103C8.93016 8.54559 8.40252 8.54559 8.07709 8.87103C7.75165 9.19647 7.75165 9.72411 8.07709 10.0495L14.8212 16.7936L8.07709 23.5377C7.75165 23.8631 7.75165 24.3908 8.07709 24.7162C8.40252 25.0416 8.93016 25.0416 9.2556 24.7162L15.9997 17.9721L22.7438 24.7162C23.0692 25.0416 23.5968 25.0416 23.9223 24.7162C24.2477 24.3908 24.2477 23.8631 23.9223 23.5377L17.1782 16.7936L23.9223 10.0495C24.2477 9.72411 24.2477 9.19647 23.9223 8.87103C23.5968 8.54559 23.0692 8.54559 22.7438 8.87103L15.9997 15.6151L9.2556 8.87103Z" fill="#474747" />
          </svg>
        </div>
      </header>
      <div style="margin-top: 20px;">
        <label class="popup__label" for="">Name</label>
        <input v-model="customerData.name" :disabled="isLoading" class="popup__input" type="text">
        <label class="popup__label mt--12" for="">Email</label>
        <input v-model="customerData.email" :disabled="isLoading" class="popup__input" type="text">
        <label class="popup__label mt--12" for="">Phone Number</label>
        <input v-model="customerData.phoneNumber" :disabled="isLoading" class="popup__input" type="text">
      </div>
      <footer class="popup__footer">
        <button class="btn__popup btn__popup--primary" :disabled="isLoading" @click="$emit('onClose')">
          Cancel
        </button>
        <button class="btn__popup btn__popup--secondary" :disabled="isLoading" @click="updateCustomer">
          Save Changes
        </button>
      </footer>
    </div>
  </div>
</template>

<script>
import CustomerService from '../../../../../customer/services/index'
export default {
  props: {
    customerUid: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      Service: null,
      customerData: {
        name: '',
        email: '',
        phoneNumber: ''
      },
      isLoading: false
    }
  },
  created () {
    this.Service = new CustomerService(this)
  },
  mounted () {
    const { customerUid } = this

    if (customerUid) {
      this.getCustomerById(customerUid)
    }
  },
  methods: {
    async getCustomerById (id) {
      this.isLoading = true
      try {
        const customerRes = await this.Service.getCustomerById(id)

        const { email, name, phoneNumber } = customerRes.data.data

        this.customerData = {
          email, name, phoneNumber
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoading = false
    },
    async updateCustomer () {
      this.isLoading = true
      try {
        const id = this.customerUid
        const payload = this.customerData
        const customerRes = await this.Service.updateCustomer(id, payload)

        const { meta } = customerRes.data

        if (meta.status === 200) {
          this.$notifier.showMessage({ content: 'Customer is updated', color: 'bg-success', title: 'Success' })
          this.$emit('onClose')
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.log('erorr', error)
      }
      this.isLoading = false
    }
  }

}
</script>

<style lang="scss" scoped>
*{
    padding: 0;
    margin: 0;
}
.modal__edit__container{
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba($color: #000000, $alpha: .4);
    display: flex;
    justify-content: center;
    padding-top: 70px;
    z-index: 9999;
}
.popup__wrapper{
    background-color: #ffff;
    border-radius: 12px;
    padding: 24px;
    height: max-content;
    min-width: 532px;
}
.popup__header{
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 20px;
    font-weight: 500;
    color: #2D2D2D;
}
.cursor--pointer{
    cursor: pointer;
}
.popup__label{
    display: block;
    font-size: 16px;
    color: #2D2D2D;
}
.mt--12{
    margin-top: 12px;
}
.popup__input{
    outline: 2px solid transparent;
    font-size: 16px;
    color: #2D2D2D;
    border: 1px solid rgba($color: #A0A3BD, $alpha: .4);
    border-radius: 6px;
    padding: 8px 12px;
    margin-top: 12px;
    width: 100%;
}
.popup__footer{
    display: flex;
    justify-content: end;
    margin-top: 20px;
    gap: 20px;
}
.btn__popup{
    min-width: 110px;
    border: 1px solid;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 500;
    padding:8px;
}
.btn__popup--primary{
    background-color: white;
    border-color: #08A081;
    color: #08A081;

}
.btn__popup--secondary{
    background-color: #08A081;
    border-color: #08A081;
    color: #ffff;

}
</style>
