import { usePage } from '@inertiajs/react'
import { useEffect, useState } from 'react'

type FlashMessages = {
  success?: string
  error?: string
  errors?: Record<string, string>
}

export default function Notification() {
  const { flash = {} } = usePage<{ flash?: FlashMessages }>().props
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (flash.success || flash.error) {
      setVisible(true)
      const timer = setTimeout(() => setVisible(false), 5000)
      return () => clearTimeout(timer)
    }
  }, [flash])

  if (!visible || (!flash.success && !flash.error)) return null

  return (
    <div className="fixed top-4 right-4 z-50">
      {flash.success && (
        <div className="bg-green-500 text-white px-4 py-2 rounded shadow-lg flex items-center">
          <span>{flash.success}</span>
          <button
            onClick={() => setVisible(false)}
            className="ml-4 text-white hover:text-gray-200"
            aria-label="Close notification"
          >
            &times;
          </button>
        </div>
      )}
      {flash.error && (
        <div className="bg-red-500 text-white px-4 py-2 rounded shadow-lg flex items-center">
          <span>{flash.error}</span>
          <button
            onClick={() => setVisible(false)}
            className="ml-4 text-white hover:text-gray-200"
            aria-label="Close notification"
          >
            &times;
          </button>
        </div>
      )}
    </div>
  )
}
