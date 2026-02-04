<template>
    <div :class="position">
      <div class="loading-spinner">
        <div v-for="n in 3" :key="n" class="circle" :class="`circle-${n}`" />
      </div>
    </div>
  </template>
  <script>
  export default {
    props: {
      position: {
        type: String,
        default: '',
      },
    },
  };
  </script>
  
  <style scoped>
  .loading-spinner {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
  }
  
  .circle {
    border-radius: 50%;
    background-color: #2fcbab;
    animation: scale 1.4s infinite ease-in-out;
  }
  
  .circle-1 {
    width: 16px;
    height: 16px;
    animation-delay: 0s;
  }
  
  .circle-2 {
    width: 18px;
    height: 18px;
    animation-delay: 0.15s;
  }
  
  .circle-3 {
    width: 25px;
    height: 25px;
    animation-delay: 0.3s;
  }
  
  @keyframes scale {
    0%,
    100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.5);
    }
  }
  
  @media (min-width: 600px) {
    .loading-spinner {
      gap: 10px;
    }
  
    .circle-1 {
      width: 24px;
      height: 24px;
    }
  
    .circle-2 {
      width: 25px;
      height: 25px;
    }
  
    .circle-3 {
      width: 32px;
      height: 32px;
    }
  }
  
  @media (min-width: 900px) {
    .loading-spinner {
      gap: 15px;
    }
  
    .circle-1 {
      width: 28px;
      height: 28px;
    }
  
    .circle-2 {
      width: 29px;
      height: 29px;
    }
  
    .circle-3 {
      width: 36px;
      height: 36px;
    }
  }
  </style>