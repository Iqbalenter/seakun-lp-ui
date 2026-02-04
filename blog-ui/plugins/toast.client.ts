/* eslint-disable @typescript-eslint/no-explicit-any */
import { defineComponent, h, createApp, ref } from "vue";
import Toast from "~/components/base/Toast.vue";

export default defineNuxtPlugin((nuxtApp) => {
  const AlertConstructor = defineComponent({
    setup() {
      const toastRef = ref(null);

      const showToast = (data: {
        message: string;
        type: "success" | "error";
      }) => {
        if (toastRef.value) {
          const toastComponent = toastRef.value as any;
          if (toastComponent.showToast) {
            toastComponent.showToast(data);
          } else {
            console.error("showToast method not found on Toast component");
          }
        } else {
          console.error("Toast component not mounted properly");
        }
      };

      return { toastRef, showToast };
    },
    render() {
      return h(Toast, { ref: "toastRef" });
    },
  });

  const app = createApp(AlertConstructor);
  const alertInstance = app.mount(document.createElement("div"));

  nuxtApp.provide("toast", {
    show(data: { message: string; type: "success" | "error" }) {
      (alertInstance as any).showToast(data);
    },
  });

  document.body.appendChild(alertInstance.$el);
});
