export const useToast = () => {
  const { $toast } = useNuxtApp();
  const toastSuccess = (message) => {
    $toast.show({ message: message, type: "success" });
  };
  const toastError = (message) => {
    $toast.show({ message: message, type: "error" });
  };
  return {
    toastSuccess,
    toastError,
  };
};
