import Vue from 'vue';

Vue.directive('click-outside', {
  bind(el, binding, vnode) {
    let ignoreFirstClick = true;

    el.clickOutsideEvent = (event) => {
      if (ignoreFirstClick) {
        ignoreFirstClick = false;
        return;
      }

      if (!(el === event.target || el.contains(event.target))) {
        binding.value(event);
      }
    };

    document.addEventListener('click', el.clickOutsideEvent);
  },
  unbind(el) {
    document.removeEventListener('click', el.clickOutsideEvent);
  },
});
