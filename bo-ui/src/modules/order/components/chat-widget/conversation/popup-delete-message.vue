<template>
  <div class="popup__container">
    <div class="modal__popup">
      <p class="popup__title">
        Hapus Pesan
      </p>
      <p class="popup__desc">
        Ingin menghapus pesan ini?
      </p>
      <div class="popup__buttom ">
        <button @click="$emit('onCancel')">
          Batal
        </button>
        <button @click="$emit('onDelete')">
          Hapus
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  mounted () {
    document.body.appendChild(this.$el)
  },
  beforeDestroy () {
    if (this.$el && this.$el.parentNode) {
      this.$el.parentNode.removeChild(this.$el)
    }
  }

}
</script>

<style lang="scss" scoped>
*{
  margin: 0;
  padding: 0;
}
.popup__container{
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background-color: rgba($color: #000000, $alpha: .5);
    z-index: 9999;
    display: flex;
    justify-content: center;
    padding-top: 100px;
}
.modal__popup{
  background-color: #ffff;
  padding: 24px;
  border-radius: 12px;
  height: max-content;
  width: 532px;
  display: flex;
  flex-direction: column;
 align-items: center;
}
.popup__title{
  color: #2D2D2d;
  font-size: 24px;
  font-weight: 500;
  border-bottom: 1px solid rgba($color: #DADDF6, $alpha: .4);
  padding-bottom: 16px;
  width: 100%;
  text-align: center;
}
.popup__desc{
  font-size: 16px;
  padding-top: 16px;
}
.popup__buttom{
  display: flex;
  align-items: center;
  font-size: 16px;
  font-weight: 500;
  gap: 20px;
  margin-top: 24px;
}
.popup__buttom >button:first-child{
  border: 1px solid #08A081;
  border-radius: 10px;
  color: #08A081;
  width: 110px;
  height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #ffff;
}
.popup__buttom >button:nth-child(2){
  border: 1px solid #08A081;
  background-color: #08A081;
  border-radius: 10px;
  color: #ffff;
  width: 110px;
  height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;

}
</style>
