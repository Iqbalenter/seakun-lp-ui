<template>
  <div class="editor__wrapper">
    <img id="emoticon-btn" :src="require(`images/icon/message-editor/emoticon.svg`)" alt="chat" class="cursor--pointer" @click="$emit('clickEmoticon')">
    <div class="editor__line" />
    <img id="template-chat-btn" :src="require(`images/icon/message-editor/template.svg`)" alt="chat" class="cursor--pointer" @click="$emit('onClickTemplate')">
    <div class="editor__line" />
    <div class="editor__attachment">
      <img :src="require(`images/icon/message-editor/attachment.svg`)" alt="chat" class="cursor--pointer editor__attachment">
      <input
        id="upload-image"
        ref="inputFileChatWidget"
        type="file"
        accept=".pdf, .mp4, image/jpeg, image/jpg, image/png"
        class="input__attachment"
        @change="onUploadFile"
      >
    </div>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'

export default {
  methods: {
    ...mapMutations({
      SET_ATTACHMENT_FILE: 'chatWidget/SET_ATTACHMENT_FILE'
    }
    ),
    onUploadFile (e) {
      const file = e.target.files[0]
      this.SET_ATTACHMENT_FILE(file)
    },
    resetFile () {
      const input = document.getElementById('upload-image')
      if (input) {
        input.value = null
      }
    }
  }
}
</script>

<style lang="scss" scoped>
*{
  margin: 0;
  padding: 0
}
.cursor--pointer{
  cursor: pointer ;
}
.editor__wrapper{
  display: flex;
  align-items: center;
  border: 1px solid rgba(8, 160, 129, 0.25);
  border-radius: 6px;
  padding: 8px;
  gap: 8px;
}
.editor__line{
  height: 14px;
  width: 1px;
  background-color:  #A3CEC0;
}
.editor__attachment{
  position: relative;
  cursor: pointer !important;

}
.input__attachment{
  cursor: pointer;
  position: absolute;
  opacity: 0;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 12;
}

</style>
