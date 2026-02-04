<template>
  <div>
    <Card>
      <template #card-header>
        <Row>
          <Column class="col-2">
            <Shimmer />
          </Column>
          <Column>
            <div>
              <!-- <div class="ml-4 btn-primary pl-2 pr-2 pt-1 pb-1 text-center">
                <Shimmer />
              </div> -->
            </div>
          </Column>
          <Column class="col-4 offset-md-2 text-right">
            <Shimmer />
          </Column>
        </Row>
      <!-- <div class="d-flx">
      </div> -->
      </template>
      <template #card-body>
        <Row>
          <Column>
            <Shimmer />
          </Column>
          <Column>
            <Shimmer />
          </Column>
        </Row>
        <Row>
          <Column>
            <Shimmer />
          </Column>
          <Column>
            <Shimmer />
          </Column>
        </Row>
        <Row>
          <Column>
            <Shimmer />
          </Column>
          <Column>
            <Shimmer />
          </Column>
        </Row>
        <Row>
          <Column>
            <Shimmer />
          </Column>
          <Column>
            <p class="font-weight-bold color-green">
              <Shimmer />
            </p>
          </Column>
        </Row>
        <Row />
      </template>
    </Card>
    <div>
      <Card >
        <Row>
          <Column>
            <Row>
              <Column>
                  <Shimmer />
              </Column>
              <Column>
                   <Shimmer />
              </Column>
            </Row>
          </Column>
        </Row>
        <Row>
          <Column>
               <Shimmer />
          </Column>
          <Column class="d-flex align-items-start flex-column justify-content-center">
            <div>
                <Shimmer />
            </div>
          </Column>
        </Row>
      </Card>
    </div>
  </div>
</template>

<script>

import Card from 'components/card/card'
import Shimmer from 'components/shimmer'

import {
  Row,
  Column
} from 'components/grid/'
export default {
  name: 'OrderDetailLoading',
  components: {
    Card,
    Row,
    Column,
    Shimmer
  },
  props: {
    dataOrder: {
      type: Object,
      default: () => ({})
    },
    isLoadingOrderData: {
      type: Boolean,
      default: false
    }
  }
}
</script>

<style>

</style>
