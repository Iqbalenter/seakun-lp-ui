<template>
  <div class="welcome__wrapper">
    <div class="content">
      <img :src="require('images/illustration/404.webp')" alt="welcome" class="img__illustration">
      <p>{{ description }}</p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    description: {
      type: String,
      default: ''
    }
  }
}
</script>

  <style scoped>
  *{
      margin: 0px;
      padding: 0px;
  }
  .welcome__wrapper{
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;

  }
  .img__illustration{
      width: 116px;
      height: 52px;
      margin-bottom: 24px;
  }
  .content{
    display: flex;
    align-items: center;
    flex-direction: column;
  }
  .description{
      font-size: 16px;
      font-weight: 500;
      text-align: center;

  }
  </style>
