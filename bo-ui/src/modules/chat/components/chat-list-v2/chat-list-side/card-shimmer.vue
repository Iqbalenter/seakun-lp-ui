<template>
  <div class="chat__card">
    <section class="card__name">
      <p class="text__name animation-pulse" />
      <div class="chat__count animation-pulse" />
    </section>

    <section class="text__message">
      <div>
        <p class="last__message animation-pulse" />
      </div>
    </section>
    <section class="card__footer">
      <p class="text__date animation-pulse" />
      <div class="flex--gap-3">
        <div class="card__locked animation-pulse" />
        <div class="card__locked__name animation-pulse" />
      </div>
    </section>
  </div>
</template>

<script>

</script>

  <style  scoped>
  *{
      margin: 0;
      padding: 0;
  }
  .chat__card{
      padding:12px;
      border-radius: 8px;
      cursor: pointer;
      border: 1px solid #DADADA;
  }
  .chat__card--locked{
    border: 1px solid #FF6E79;
  }

  .chat__card--locked--byme{
    border: 1px solid #08A081;

  }
  .chat__card--unread{
    border: 1px solid #74CEE2;
  }
  .chat__card--default{
    border: 1px solid #DADADA;
  }

  .card__name{
      display: flex;
      justify-content: space-between;
  }
  .text__name{
    height: 15px;
    width: 100px;
  }
    .last__message{
    height: 15px;
    width: 180px;
    }
  .chat__count{
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 4px;

      font-size: 12px;
      font-weight: 700;
      width: 20px;
      height: 20px;
  }

  .text__message{
      color: #2D2D2D;
      padding-top: 4px;
      font-size: 14px;
      line-height: 20px;
      overflow: hidden;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 1;
  }

  .card__footer{
      display: flex;
      margin-top: 5px;
      justify-content: space-between;
      align-items: center;
      margin-top: 20px;
  }

  .text__date{
    width: 50px;
    height: 15px;

  }
  .card__locked{
    width: 20px;
    height: 15px;
  }
  .card__locked__name{
    width: 40px;
    height: 15px;
  }
  .deleted__message{
    font-size: 13px;
    color: #135648;
    font-style: italic;
    font-weight: 500;
  }
  .flex--gap-3{
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .card__selected{
    background-color: #F0FAF8 !important;
  }
.animation-pulse{
    border-radius: 4px;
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
