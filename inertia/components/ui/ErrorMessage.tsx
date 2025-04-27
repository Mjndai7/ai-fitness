type Props = {
  message: string
  detail?: string
}

export default function ErrorMessage({ message, detail }: Props) {
  return (
    <div
      className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded"
      role="alert"
    >
      <p className="font-bold">{message}</p>
      {detail && <p className="mt-1">{detail}</p>}
    </div>
  )
}
