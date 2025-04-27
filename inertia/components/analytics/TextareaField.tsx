interface TextareaFieldProps {
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
}

export function TextareaField({ label, value, onChange }: TextareaFieldProps) {
  return (
    <div className="flex flex-col">
      <label className="mb-1 font-medium">{label}</label>
      <textarea
        className="border rounded p-2"
        value={value}
        onChange={onChange}
        rows={4}
      ></textarea>
    </div>
  )
}
