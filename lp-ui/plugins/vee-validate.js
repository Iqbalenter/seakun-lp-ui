import Vue from 'vue';
import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';
import { required, email, min, max, confirmed } from 'vee-validate/dist/rules';

extend('required', {
  ...required,
  message: 'Field ini wajib diisi',
});

extend('email', {
  ...email,
  message: 'Format email tidak valid',
});

extend('min', {
  ...min,
  message: 'Minimal {length} karakter',
});

extend('max', {
  ...max,
  message: 'Maksimal {length} karakter',
});

extend('secret', {
  validate: (value) => value === 'example',
  message: 'This is not the magic word',
});

extend('confirmed', {
  params: ['target', 'targetName'],
  validate(value, { target }) {
    return value === target;
  },
  message: (fieldName, values) => {
    return `${fieldName} harus sama dengan ${
      values.targetName || 'field target'
    }`;
  },
});

Vue.component('ValidationProvider', ValidationProvider);
Vue.component('ValidationObserver', ValidationObserver);
