<template>
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.33325 7.99984V2.6665M12.6666 13.3332V11.3332M3.33325 13.3332V10.6665M12.6666 8.6665V2.6665M7.99992 4.6665V2.6665M7.99992 13.3332V7.33317" :stroke="color" stroke-width="1.5" stroke-linecap="round" />
    <path d="M3.33333 10.6667C4.06971 10.6667 4.66667 10.0697 4.66667 9.33333C4.66667 8.59695 4.06971 8 3.33333 8C2.59695 8 2 8.59695 2 9.33333C2 10.0697 2.59695 10.6667 3.33333 10.6667Z" :stroke="color" stroke-width="1.5" stroke-linecap="round" />
    <path d="M8.00008 7.33317C8.73646 7.33317 9.33341 6.73622 9.33341 5.99984C9.33341 5.26346 8.73646 4.6665 8.00008 4.6665C7.2637 4.6665 6.66675 5.26346 6.66675 5.99984C6.66675 6.73622 7.2637 7.33317 8.00008 7.33317Z" :stroke="color" stroke-width="1.5" stroke-linecap="round" />
    <path d="M12.6666 11.3332C13.403 11.3332 13.9999 10.7362 13.9999 9.99984C13.9999 9.26346 13.403 8.6665 12.6666 8.6665C11.9302 8.6665 11.3333 9.26346 11.3333 9.99984C11.3333 10.7362 11.9302 11.3332 12.6666 11.3332Z" :stroke="color" stroke-width="1.5" stroke-linecap="round" />
  </svg>
</template>

<script>
export default {
  props: {
    color: {
      type: String,
      default: 'black'
    }
  }
}
</script>

  <style></style>
