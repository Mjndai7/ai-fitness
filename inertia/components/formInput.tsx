import React from 'react'

interface FormInputProps {
  name: string
  label: string
  type?:
    | 'text'
    | 'email'
    | 'tel'
    | 'number'
    | 'radio'
    | 'checkbox'
    | 'dropdown'
    | 'multi-select'
    | 'date'
    | 'textarea'
  value: string | boolean | string[]
  options?: string[] // For radio, dropdown, and multi-select
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => void
  onBlur?: () => void
  error?: string
}

const FormInput: React.FC<FormInputProps> = ({
  name,
  label,
  type = 'text',
  value,
  options,
  onChange,
  onBlur,
  error,
}) => {
  // Handle Multi-Select changes
  const handleMultiSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValues = Array.from(e.target.selectedOptions, (option) => option.value)
    onChange({
      target: { name, value: selectedValues },
    } as unknown as React.ChangeEvent<HTMLInputElement>)
  }

  // Handle Checkbox changes properly
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e) // ✅ No need to manually construct the event
  }

  // Common styles
  const inputClassName =
    'w-full py-2 px-2 rounded-lg border border-gray-300 focus:border-orange-300 focus:ring-orange-300 focus:ring-1 focus:ring-opacity-75'

  if (type === 'radio' && options) {
    return (
      <div className="space-y-2">
        <p className="font-medium">{label}</p>
        {options.map((option) => (
          <label key={option} className="flex items-center space-x-2">
            <input
              type="radio"
              name={name}
              value={option.toLowerCase()}
              checked={value === option.toLowerCase()}
              onChange={onChange}
            />
            <span>{option}</span>
          </label>
        ))}
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
    )
  }

  if (type === 'checkbox') {
    return (
      <div className="space-y-2">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            name={name}
            checked={!!value}
            onChange={handleCheckboxChange} // ✅ Properly handling checkbox changes
          />
          <span>{label}</span>
        </label>
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
    )
  }

  if (type === 'dropdown' && options) {
    return (
      <div className="space-y-2">
        <label htmlFor={name} className="font-medium">
          {label}
        </label>
        <select name={name} value={value as string} onChange={onChange} className={inputClassName}>
          <option value="">Select an option</option>
          {options.map((option) => (
            <option key={option} value={option.toLowerCase()}>
              {option}
            </option>
          ))}
        </select>
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
    )
  }

  if (type === 'multi-select' && options) {
    return (
      <div className="space-y-2">
        <label htmlFor={name} className="font-medium">
          {label}
        </label>
        <select
          name={name}
          multiple
          value={value as string[]}
          onChange={handleMultiSelectChange}
          className={inputClassName}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
    )
  }

  if (type === 'textarea') {
    return (
      <div className="space-y-2">
        <label htmlFor={name} className="font-medium">
          {label}
        </label>
        <textarea
          name={name}
          id={name}
          value={value as string}
          onChange={onChange}
          onBlur={onBlur}
          className={inputClassName + ' h-24 resize-none'}
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      <input
        type={type}
        name={name}
        id={name}
        value={value as string}
        onChange={onChange}
        onBlur={onBlur}
        className={inputClassName}
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  )
}

export default FormInput
