<template>
  <div class="ReactSwipeButton" :style="`width: ${swipeWidth};`">
    <div
      ref="container"
      :class="`rsbContainer ${ unlocked ? 'rsbContainerUnlocked' : '' }`"
      @touchstart="startDrag($event, 'touch')"
      @touchmove="onDrag($event, 'touch')"
      @touchend="stopDrag($event, 'touch')"
      @mousedown="startDrag($event)"
      @mousemove="onDrag($event)"
      @mouseup="stopDrag($event)"
    >
      <div
        ref="slider"
        class="rsbcSlider bg-primary"
        @touchstart="startDrag($event, 'touch')"
        @touchmove="onDrag($event, 'touch')"
        @touchend="stopDrag($event, 'touch')"
        @mousedown="startDrag($event)"
        @mousemove="onDrag($event)"
        @mouseup="stopDrag($event)"
      >
        <span v-if="unlocked" class="rsbcSliderText">{{ textUnlocked }}</span>
        <span v-if="!unlocked" class="rsbcSliderArrow text-white" />
        <span class="rsbcSliderCircle bg-primary" :class="disabled ? 'bg-disabled' : 'bg-primary'" />
      </div>
      <div class="rsbcText">
        {{ confirmLabel }}
      </div>
    </div>
  </div>
</template>

<script>

export default {
  props: {
    swipeWidth: {
      type: String,
      default: '150px'
    },
    textUnlocked: {
      type: String,
      default: 'OK'
    },
    confirmLabel: {
      type: String,
      default: 'OK'
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      isDragging: false,
      unlocked: false,
      sliderLeft: null,
      containerWidth: null,
      startX: null
    }
  },
  mounted () {
    this.containerWidth = this.$refs.container.clientWidth - 40
  },
  methods: {
    startDrag (e, mode) {
      if (!this.disabled) {
        if (this.unlocked) { return }
        this.isDragging = true
        if (mode === 'touch') {
          this.startX = e.touches[0].clientX
        } else {
          this.startX = e.clientX
        }
      }
    },
    onDrag (e, mode) {
      if (this.unlocked) { return }
      if (this.isDragging) {
        if (mode === 'touch') {
          this.sliderLeft = Math.min(Math.max(0, e.touches[0].clientX - this.startX), this.containerWidth)
        } else {
          this.sliderLeft = Math.min(Math.max(0, e.clientX - this.startX), this.containerWidth)
        }
        this.updateSliderStyle()
      }
    },
    stopDrag (e) {
      if (this.unlocked) { return }
      if (this.isDragging) {
        this.isDragging = false
        if (this.sliderLeft > this.containerWidth * 0.75) {
          this.sliderLeft = this.containerWidth
          this.onSuccess()
        } else {
          this.sliderLeft = 0
        }
        this.updateSliderStyle()
      }
    },
    updateSliderStyle () {
      if (this.unlocked) { return }
      this.$refs.slider.style.left = (this.sliderLeft + 40) + 'px'
    },
    onSuccess () {
      this.$refs.container.style.width = this.$refs.container.clientWidth + 'px'
      this.unlocked = true
      this.$emit('click')
    }
  }
}
</script>

<style>
.ReactSwipeButton {
  float: left;
  /* width: 250px; */
  height: 40px;
  position: relative;
}
.ReactSwipeButton,
.ReactSwipeButton * {
  -webkit-touch-callout: none; /* iOS Safari */
  -webkit-user-select: none;   /* Chrome/Safari/Opera */
  -khtml-user-select: none;    /* Konqueror */
  -moz-user-select: none;      /* Firefox */
  -ms-user-select: none;       /* Internet Explorer/Edge */
  user-select: none;           /* Non-prefixed version, currently
                                  not supported by any browser */
}
.rsbContainer{
  float: left;
  width: 100%;
  height: 100%;
  background: #eee;
  border-radius: 50px;
  position: relative;
  /* box-shadow: inset 1px 1px 4px rgba(0,0,0,0.1); */
  overflow: hidden;
}
.rsbContainerUnlocked{
  width: 50%!important;
  margin-left: 25%;
  transition: 0.5s;
  cursor: default;
}
.rsbContainerUnlocked .rsbcSlider{
  left: 100%!important;
  cursor: default;
  pointer-events: none;
}
.rsbContainerUnlocked .rsbcSliderArrow {
  transition: 0.5s;
  margin-right: -60px;
}
.rsbContainerUnlocked .rsbcSliderCircle {
  transition: 0.5s;
  margin-right: -60px;
}
.rsbcSlider {
  float: left;
  width: 100%;
  position: absolute;
  height: 40px;
  top:0;
  left: 40px;
  margin-left:-100%;
  background: #333;
  border-radius: 25px;
  z-index: 100;
  /* box-shadow: 1px 1px 5px rgba(0,0,0,0.3); */
  cursor: pointer;
}
.rsbcSliderText{
  position: absolute;
  top:0;
  left:0;
  right:0;
  line-height: 40px;
  text-align: center;
  font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
  letter-spacing: 2px;
  color: #fff;
  font-size: 13px;

}
.sliderLabel {
  font-weight: 600;
  margin: 0 !important;
  position: absolute;
  z-index: 10;
  float: left;
  top: 7px;
  right: 10px;
}
.rsbcSliderArrow{
  float: left;
  position: absolute;
  transform: rotate(45deg);
  border: 2px solid #fff;
  height: 8px;
  width: 8px;
  top:50%;
  right: 18px;
  margin-top: -4px;
  border-left-color: transparent;
  border-bottom-color: transparent;
  transform-origin: center;
  z-index: 10;
}
.rsbcSliderCircle {
  position: absolute;
  right: 0;
  background: #444;
  top:0;
  height: 40px;
  width: 40px;
  border-radius: 100%;
  border: 3px solid white;
}
.rsbcText {
  float: left;
  position: absolute;
  top:0;
  right: 12px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
  letter-spacing: 2px;
  font-size: 13px;
  color: #aaa;
}
.bg-disabled {
  background-color: rgb(189, 189, 189) !important;
}
</style>
