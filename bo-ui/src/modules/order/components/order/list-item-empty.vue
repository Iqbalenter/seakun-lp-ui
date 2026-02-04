<template>
  <div class="item">
    <div />
    <div class="item-body">
      <Row v-if="isDefaultState" class="row align-items-center def">
        <Column>
          <h3 class="text-center text-primary font-weight-bold">
            Welcome to Order Page
          </h3>
        </Column>
      </Row>
      <Row v-else class="row align-items-center empty">
        <Column>
          <div class="text-center">
            No Order Found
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
    isDefaultState: {
      type: Boolean,
      default: false
    }
  },
  watch: {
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
        margin : 20px 10px 20px 10px;
        &-header{
            background-color: #EDEDF6;
            color: #000000;
            padding : 12px 32px
        }
        &-body {
            height: auto;
            span {
              font-weight: bold;
              font-size: 14px;
              color: #C1C1C1;
              margin-bottom: 18px;
            }
            .def {
              height: 300px;
            }
            .empty {
              height: 150px;
            }
        }
    }

</style>
