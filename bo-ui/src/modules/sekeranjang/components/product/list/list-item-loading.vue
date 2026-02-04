<template>
  <div class="item">
    <div class="item-header">
      <Shimmer />
    </div>
    <div class="item-body">
      <Row>
        <Column class="col-sm-4">
          <Shimmer class="shimmer-img" />
        </Column>
        <Column class="col-sm-8">
          <span>
            <Shimmer />
          </span>
          <p><Shimmer /></p>
          <div>
            <Shimmer />
          </div>
          <div>
            <Shimmer />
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
import Shimmer from 'components/shimmer'

export default {
  name: 'CustomerItem',
  components: {
    Row,
    Column,
    Shimmer
  },
  props: {
  },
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
        overflow: hidden;
        // margin : 20px 10px 5px 10px;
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
            .shimmer-img {
              width: 100%;
              height: 150px;
            }
        }
    }

</style>
