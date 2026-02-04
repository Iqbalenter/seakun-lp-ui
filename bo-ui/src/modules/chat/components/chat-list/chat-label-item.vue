<template>
  <div class="label-chat" :class="[option.tagName]">
    <img class="chat-icon" :src="require(`images/icon/labels.png`)">
    <span class="option__title">{{ option.name }}</span>
  </div>
</template>

<script>
export default {
  props: {
    option: {
      type: Object,
      default: () => ({
        name: '',
        tagName: ''
      })
    }
  }

}
</script>

<style lang="scss" scoped>
.label-chat{
  background: #BA0000;
  color: #FFFFFF;
  width: 88%;
  padding: 6px 4px;
  border-radius: 12px;
  font-size: 12px;
  &.disney{
    background: #00B5D4;
    color: #2D2D2D;
  }
  &.canva{
    background: #FFC801;
    color: #2D2D2D;
  }
  &.spotify{
      background: #00BA88;
      color: #2D2D2D;
  }
  &.netflix{
      background: #BA0000;
    color: #FFFFFF;
  }
  &.gramedia {
    background: #7C6100;
    color: #FFFFFF;
  }
  img {
    width: 12px;
    height: 12px;
    margin: 0 4px;
  }
}
</style>
