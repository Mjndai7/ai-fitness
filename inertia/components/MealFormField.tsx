import React from 'react'

interface MealFormFieldProps {
  label: string
  name: string
  type?: string
  value?: any
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
  options?: string[]
}

export const MealFormField: React.FC<MealFormFieldProps> = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  options,
}) => {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-semibold" htmlFor={name}>
        {label}
      </label>
      {options ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full border rounded p-2"
        >
          <option value="">Select</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full border rounded p-2"
        />
      )}
    </div>
  )
}
