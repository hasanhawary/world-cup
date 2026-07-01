interface Toast {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
  visible: boolean
}

let toastId = 0

export function useToast() {
  const toasts = useState<Toast[]>('toasts', () => [])

  function show(message: string, type: 'success' | 'error' | 'info' = 'success', duration = 3000) {
    const id = ++toastId
    const toast: Toast = { id, message, type, visible: true }
    toasts.value.push(toast)
    setTimeout(() => {
      toast.visible = false
      setTimeout(() => {
        toasts.value = toasts.value.filter(t => t.id !== id)
      }, 300)
    }, duration)
  }

  function success(message: string) {
    show(message, 'success')
  }

  function error(message: string) {
    show(message, 'error', 5000)
  }

  function info(message: string) {
    show(message, 'info')
  }

  return { toasts, show, success, error, info }
}
