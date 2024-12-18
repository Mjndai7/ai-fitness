import { useToast } from "~/components/ui/use-toast"
import { Toast } from "~/components/ui/toast"

export function ToastNotification() {
  const { toast } = useToast()

  return (
    <Toast />
  )
}

export function showToast(message: string) {
  const { toast } = useToast()
  toast({
    title: "meal added successfully",
    description: message,
  })
}

