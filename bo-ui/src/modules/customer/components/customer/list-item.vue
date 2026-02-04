<template>
  <div class="item">
    <div />
    <div class="item-header">
      Id : {{ dataItem.customerId }}
    </div>
    <div class="item-body">
      <Row>
        <Column class="col-sm-6">
          <span>Info Akun</span>
          <p>{{ dataItem.name }}</p>

          <div v-if="dataItem.customerEmail">
            <p v-for="(email,index) in dataItem.customerEmail" :key="index">
              {{ email.email }}
            </p>
          </div>

          <div v-if="dataItem.customerPhone">
            <p v-for="(phone,index) in dataItem.customerPhone" :key="index">
              {{ phone.phoneNumber }}
            </p>
          </div>
        </Column>
      </Row>
    </div>
  </div>
</template>

<script>
import {
  Row,
  Column
} from 'components/grid/'
export default {
  name: 'CustomerItem',
  components: {
    Row,
    Column
  },
  props: {
    dataItem: {
      type: Object,
      default: () => ({})
    }
  }
}
</script>

<style lang="scss" scoped>
    .item {
        width: 100%;
        min-height: 50px;
        background: #FFFFFF;
        box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
        border-radius: 5px;
        margin : 20px 10px 5px 10px;
        &-header{
            background-color: #EDEDF6;
            color: #000000;
            padding : 12px 32px
        }
        &-body {
            padding : 12px 32px;
            span {
              font-weight: bold;
              font-size: 14px;
              color: #C1C1C1;
              margin-bottom: 18px;
            }
        }
    }

</style>
