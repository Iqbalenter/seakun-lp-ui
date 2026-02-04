<template>
  <div class="shimmer__wrapper">
    <header class="header__shimmer animation-pulse" />
    <div class="shimmer__content" />
    <footer class="footer__shimmer ">
      <div class="flex--end">
        <section class="flex--gap--4">
          <div class="icon__shimmer animation-pulse" />
          <div class="icon__shimmer animation-pulse" />
          <div class="icon__shimmer animation-pulse" />
        </section>
        <section class="send__shimmer animation-pulse" />
      </div>
      <div class="text__area__shimmer">
        <div class="placeholder__himmer animation-pulse" />
      </div>
    </footer>
  </div>
</template>

<script>
export default {

}
</script>

<style lang="scss" scoped>
* {
    padding: 0;
    margin: 0;
}
.shimmer__wrapper{
    display: flex;
    flex-direction: column;
    height: 100%;
}
.shimmer__content{
    width: 100%;
    height: 100%;
    background-color: #ffff;
}
.header__shimmer{
    height: 72px;
    width: 100%;
    border-top-right-radius: 15px;
}
.footer__shimmer{
    width: 100%;
    height: 200px;
    background-color: #ffff;
    border-top: 1px solid #DCEEEA;
    padding: 20px 24px;
}
.flex--end{
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.icon__shimmer{
    width: 20px;
    height: 20px;
    border-radius: 4px;
}

.flex--gap--4{
    border: 1px solid rgba($color: #08A081, $alpha: .25);
    border-radius: 6px;
    padding: 8px 10px;
    display: flex;
    align-items: center;
    gap: 10px;
}
.send__shimmer{
    width: 91px;
    height: 36px;
    border-radius: 6px;
}
.text__area__shimmer{
    width: 100%;
    margin-top: 10px;
    height: 70px;
    border: 1px solid #C5E4DF;
    border-radius: 8px;
}
.placeholder__himmer{
    width: 100px;
    height: 20px;
    margin: 8px 12px 0;
    border-radius: 6px;
}
.animation-pulse{
    background-color: rgb(226 232 240);
    animation : pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
}

</style>
