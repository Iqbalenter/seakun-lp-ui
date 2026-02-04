<template>
  <div class="template__card__shimmer">
    <div>
      <div class="shimmer__title shine" />
      <div class="shimmer__text shine" />
    </div>
    <div class="shimmer__kebab shine" />
  </div>
</template>
<style scoped>
.template__card__shimmer{
    border: 1px solid #E6F1EE;
    width: 100%;
    height: 96px;
    border-radius: 10px;
    padding: 20px 16px 20px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.shimmer__title{
    width: 150px;
    height: 26px;
    border-radius: 6px;

}
.shimmer__text{
    width: 200px;
    height: 26px;
    border-radius: 6px;
   margin-top: 6px;
}
.shimmer__kebab{
    width: 8px;
    height: 24px;
}
.shine {
  background: #f6f7f8;
  background-image: linear-gradient(to right, #f6f7f8 0%, #edeef1 20%, #f6f7f8 40%, #f6f7f8 100%);
  background-repeat: no-repeat;
  background-size: 800px 104px;
  display: block;
  position: relative;
  -webkit-animation-duration: 1s;
  -webkit-animation-fill-mode: forwards;
  -webkit-animation-iteration-count: infinite;
  -webkit-animation-name: placeholderShimmer;
  -webkit-animation-timing-function: linear;
  }

  @-webkit-keyframes placeholderShimmer {
  0% {
    background-position: -468px 0;
  }

  100% {
    background-position: 468px 0;
  }
}
</style>
