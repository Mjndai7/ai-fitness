import React from 'react'

interface Option {
  id: number | string
  name: string
}

interface SelectFieldProps {
  label: string
  name: string
  value: number | string
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
  options: Option[]
}

const SelectField: React.FC<SelectFieldProps> = ({ label, name, value, onChange, options }) => (
  <div className="flex flex-col">
    <label htmlFor={name} className="mb-1 font-medium">
      {label}
    </label>
    <select
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      className="border rounded px-3 py-2"
    >
      <option value="">Select {label}</option>
      {options.map((option) => (
        <option key={option.id} value={option.id}>
          {option.name}
        </option>
      ))}
    </select>
  </div>
)

export default SelectField
