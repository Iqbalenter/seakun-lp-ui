<template>
  <div>
    <div
      class="card mb-3"
      style="max-width: 100%; overflow: hidden;"
    >
      <div
        class="row no-gutters"
        style="height: 150px; overflow: hidden;"
      >
        <div class="col-md-2">
          <Shimmer class="shimmer-img" />
        </div>
        <div class="col-md-6">
          <div class="card-body">
            <Shimmer class="shimmer-title d-block w-75" />
            <Shimmer class="shimmer-text d-block mt-3 w-100" />
            <Shimmer class="shimmer-text d-block mt-1 w-100" />
            <Shimmer class="shimmer-text d-block mt-1 w-25" />
            <Shimmer class="d-block mt-3 w-50" />
          </div>
        </div>
        <div class="col-md-2" />
        <div class="col-md-2 p-4">
          <Shimmer class="shimmer-title d-block w-75 float-right" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Shimmer from 'components/shimmer'
export default {
  name: 'BlogCardLoading',
  components: {
    Shimmer
  }
}
</script>

  <style scoped>
.shimmer-title {
    height: 22px !important;
}
.shimmer-text {
    height: 15px !important;
}
.shimmer-img {
    width: 100%;
    height: 100%;
}
  </style>
