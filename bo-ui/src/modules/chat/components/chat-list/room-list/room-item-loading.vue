<template>
  <div
    class="chat-item"
  >
    <div class="chat-item-top d-flex justify-content-between align-items-end">
      <p class="h5 font-weight-light">
        <Shimmer size="custom-shimmer-w-80" />
      </p>
    </div>
    <div class="chat-item-bottom d-flex justify-content-between align-items-end">
      <Shimmer size="custom-shimmer-w-100-percent" />
    </div>
  </div>
</template>

<script>
import Labels from 'components/label'
import Shimmer from 'components/shimmer'

export default {
  components: {
    Labels,
    Shimmer
  }

}
</script>

  <style lang="scss" scoped>
  .chat-item {
      background: #FFFFFF;
      width: 88%;
      box-sizing: border-box;
      margin: 10px 20px;
      padding: 16px 24px;
      margin-left: 0;
      box-shadow: 0px 0px 1px rgba(62, 79, 102, 0.14), 0px 2px 2px rgba(97, 128, 168, 0.25);
      border-radius: 20px;
      cursor: pointer;
      p {
          margin: 0;
      }

      .chat-item-top{
          margin-bottom: 12px;
      }
      &.is-active{
        background: #F4F9F8;
        border-radius: 20px;
        border: 2px solid #4BAC99;
        color: #4BAC99;
      }
  }

  </style>
