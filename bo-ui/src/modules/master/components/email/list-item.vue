<template>
  <div class="item">
    <div class="item-header">
      <Row class=" align-items-center">
        <Column class="col-sm-6 d-flex align-items-center">
          <div>
            id : {{ dataItem.seakunEmailId }}
          </div>
        </Column>
        <Column class="col-sm-6 d-flex align-items-center justify-content-end">
          <div>{{ moment.unix(dataItem.createdAt).format('MMMM d, YYYY HH:mm') }}</div>
        </Column>
      </Row>
    </div>
    <div class="item-body">
      <Row>
        <Column class="col-sm-6">
          <span>Email</span>
          <p>{{ dataItem.email }}</p>
          <span>Password</span>
          <p>{{ dataItem.password }}</p>
          <!-- <span>Start At</span>
          <p>{{ moment.unix(dataItem.startAt).format('YYYY-MM-DD') }}</p> -->
        </Column>
        <Column class="col-sm-6">
          <span>Provider</span>
          <div>
            <ul>
              <li v-for="(itemProvider,index) in dataItem.seakunEmailUsage" :key="index" :dataItem="item">
                {{ itemProvider.seakunEmailProvider.name }}
              </li>
            </ul>
          </div>
          <!-- <span>Start At</span>
          <p>{{ moment.unix(dataItem.startAt).format('YYYY-MM-DD') }}</p> -->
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
import moment from 'moment'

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
  },
  data: () => ({
    moment
  }),
  watch: {
    dataItem (val) {
      console.log(val)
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
