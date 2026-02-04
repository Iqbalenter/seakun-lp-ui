<template>
  <div>
    <div class="img-active">
      <img class="object-contain-center" :src="activeImage.popFile" alt="active image">
      <div class="btn-edit-img" role="button" @click="$emit('onClickEditImage')">
        <IconEdit color="white" />
      </div>
    </div>
    <div class="img-list">
      <div
        v-for="(image, id) in images"
        :key="id"
        role="button"
        class="img-box"
        :class="{'border-active' : image.sequence === activeImage.sequence }"
        @click="onClickImage(image)"
      >
        <img class="object-cover-center" :src="image.popFile" alt="image list">
      </div>
    </div>
  </div>
</template>

<script>
import IconEdit from 'shared/components/icon/edit.vue'
export default {
  components: {
    IconEdit
  },
  props: {
    images: {
      type: Array,
      default: () => []
    }
  },
  data () {
    return {
      activeImage: {
        uid: '',
        sequence: 0,
        popFile: '',
        fileName: ''
      }
    }
  },
  mounted () {
    if (this.images && this.images.length > 0) {
      this.activeImage = this.images[0]
    }
  },
  methods: {
    onClickImage (image) {
      this.activeImage = image
    }
  }
}
</script>

<style>
.img-active {
    position: relative;
    background-color: black;
    width: 100%;
    height: 400px;
    overflow: hidden;
}
.img-list {
    margin-top: 10px;
    display: flex;
    gap: 10px;
}
.img-box {
    width: 100px;
    height: 100px;
    overflow: hidden;
}
.border-active {
    border: 3px solid #52AF9C;
}
.btn-edit-img {
  position: absolute;
  right: 10px;
  bottom: 10px;
  background-color: #fff;
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #86D0C1;
  border-radius: 50%;
  z-index: 2;
}
</style>
