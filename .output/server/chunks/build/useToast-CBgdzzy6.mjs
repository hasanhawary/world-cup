import { h as useState } from './server.mjs';

let toastId = 0;
function useToast() {
  const toasts = useState("toasts", () => []);
  function show(message, type = "success", duration = 3e3) {
    const id = ++toastId;
    const toast = { id, message, type, visible: true };
    toasts.value.push(toast);
    setTimeout(() => {
      toast.visible = false;
      setTimeout(() => {
        toasts.value = toasts.value.filter((t) => t.id !== id);
      }, 300);
    }, duration);
  }
  function success(message) {
    show(message, "success");
  }
  function error(message) {
    show(message, "error", 5e3);
  }
  function info(message) {
    show(message, "info");
  }
  return { toasts, show, success, error, info };
}

export { useToast as u };
//# sourceMappingURL=useToast-CBgdzzy6.mjs.map
