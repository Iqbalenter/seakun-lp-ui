import { ref } from 'vue';

export function useClickOutside(callback) {
  const element = ref(null);

  const setElement = (el) => {
    element.value = el;
  };

  const handleClickOutside = (event) => {
    if (element.value && !element.value.contains(event.target)) {
      callback();
    }
  };

  onMounted(() => {
    document.addEventListener("click", handleClickOutside);
  });

  onUnmounted(() => {
    document.removeEventListener("click", handleClickOutside);
  });

  return {
    element,
    setElement,
  };
}

export function useIsWebView() {
  if (process.client) {
    const storedValue = localStorage.getItem('isWebView');
    if (storedValue) {
      return Boolean(storedValue);
    }
    return false;
  }
}
