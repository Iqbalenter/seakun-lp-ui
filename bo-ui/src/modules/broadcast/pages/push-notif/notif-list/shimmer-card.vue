<template>
  <div class="notif__card">
    <header class="d-flex justify-content-between">
      <section>
        <div style="text-transform: capitalize; gap:10px" class="d-flex">
          <div class="shimmer" style="width: 50px; height: 20px;" />
          <div class="shimmer" style="width: 80px; height: 20px;" />
        </div>
      </section>

      <div class="shimmer" style="width: 30px; height: 20px;" />
    </header>
    <div class="mt-3">
      <div class="shimmer" style="width: 230px; height: 20px;" />
      <div class="shimmer mt-3" style="width: 230px; height: 15px; display: block;" />
      <div class="shimmer mt-2" style="width: 330px; height: 15px; display: block;" />
      <div class="shimmer mt-2" style="width: 280px; height: 15px; display: block;" />
    </div>
  </div>
</template>

<style scoped>
*{
    margin: 0;
    padding: 0;
}
.notif__card{
    padding: 12px;
    border: 1px solid rgb(209, 203, 203);
    border-radius: 10px;
}
.notif__title{
    font-weight: 700;
    font-size: 16px;
}
.text__content{
    font-size: 14px;
    margin-top: 12px;
}
.label-green {
  background-color: green !important;
  color: white !important;
}
</style>
