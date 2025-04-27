import React from 'react'

type Option = {
  label: string
  value: string | number
}

type SelectFieldProps = {
  label: string
  options: Option[]
  error?: string
} & React.SelectHTMLAttributes<HTMLSelectElement>

const SelectField = React.forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, options = [], error, ...rest }, ref) => {
    return (
      <div className="mb-4">
        <label className="block mb-1 font-medium">{label}</label>
        <select
          ref={ref}
          className={`w-full border rounded px-3 py-2 ${error ? 'border-red-500' : 'border-gray-300'}`}
          {...rest}
        >
          <option value="">Select an option</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
    )
  }
)

SelectField.displayName = 'SelectField'

export default SelectField
