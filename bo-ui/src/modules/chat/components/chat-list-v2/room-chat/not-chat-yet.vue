<template>
  <div class="room__wrapper">
    <svg width="150" height="99" viewBox="0 0 150 99" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M96.4189 38.2344L102.835 57.8585C103.291 59.2528 105.008 59.7511 106.139 58.8169L125.3 42.9997C125.3 42.9997 104.939 35.0575 104.939 35.4907C104.939 35.9239 96.4189 38.2344 96.4189 38.2344Z" fill="#00BA88" />
      <path d="M146.973 0.518086C134.46 5.46748 94.0705 22.0178 78.7838 28.2891C76.7654 29.1169 76.8865 32.0124 78.9647 32.6746L96.4185 38.2344L102.814 57.7966C103.071 58.5832 103.721 59.0904 104.445 59.2269C105.034 59.3374 105.902 43.3853 105.902 43.3853C105.902 43.3853 124.25 56.9926 132.953 63.4194C135.098 65.0025 138.159 63.8118 138.667 61.1957C141.259 47.8338 147.742 14.4237 149.958 3.00151C150.292 1.28347 148.599 -0.125119 146.973 0.518086Z" fill="#2FCBAB" />
      <path d="M104.445 59.2263C105.034 59.3368 105.901 43.3847 105.901 43.3847L136.045 15.0705C136.249 14.879 136.005 14.5564 135.765 14.6997L96.418 38.2343L102.814 57.7965C103.071 58.5831 103.721 59.0903 104.445 59.2263Z" fill="#08A081" />
      <path d="M0 97.6401C20.7042 97.5766 48.2266 85.9016 53.751 63.4836C55.9805 54.4369 53.9985 44.7434 46.828 38.1405C37.7666 29.7963 27.8175 37.4211 30.2655 49.067C34.2871 68.1987 57.653 82.3656 75.4126 82.566C85.6769 82.6819 95.3069 77.76 98.9969 67.702" stroke="#2FCBAB" stroke-width="2" stroke-miterlimit="10" stroke-dasharray="5 5" />
    </svg>
    <p class="title__content">
      Belum ada obrolan
    </p>
    <p class="text__content">
      Silakan kunci obrolan untuk memulai.
    </p>
  </div>
</template>

<script>
export default {

}
</script>

<style lang="scss" scoped>
*{
    padding: 0;
    margin: 0;
}
.room__wrapper{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
   height: 100%;
   background-color: #ffff;

}
.title__content{
    color: #2D2D2D;
    font-weight: 500;
    font-size: 16px;
    text-align: center;
}
.text__content{
    color: #474747;
    font-size: 14px;
    text-align: center;
}
</style>
