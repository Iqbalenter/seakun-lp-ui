<template>
  <div class="w-100 px-3">
    <Card class="w-100">
      <template #card-header>
        <div class="">
          <Shimmer />
        </div>
      </template>
      <template #card-body>
        <div class="border p-3 bg-light">
          <Row>
            <Column class="col-sm-6">
              <div>
                <Shimmer />
              </div>
              <div>
                <Shimmer />
              </div>
              <div>
                <Shimmer />
              </div>
              <div>
                <Shimmer />
              </div>
            </Column>
          </Row>
        </div>
      </template>
    </Card>
  </div>
</template>

<script>
import {
  Row,
  Column
} from 'components/grid/'
import Card from 'components/card/card'
import Shimmer from 'components/shimmer'

export default {
  name: 'CustomerItem',
  components: {
    Row,
    Column,
    Shimmer,
    Card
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

</style>
