import React from 'react'

const InputField = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
}: {
  label: string
  name: string
  value: string | number
  onChange: (e: React.ChangeEvent<any>) => void
  type?: string
}) => (
  <div className="flex flex-col">
    <label className="mb-1 font-medium">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="border rounded px-3 py-2"
    />
  </div>
)

export default InputField
