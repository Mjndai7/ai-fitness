interface InputFieldProps {
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function InputField({ label, value, onChange }: InputFieldProps) {
  return (
    <div className="flex flex-col">
      <label className="mb-1 font-medium">{label}</label>
      <input type="text" className="border rounded p-2" value={value} onChange={onChange} />
    </div>
  )
}
