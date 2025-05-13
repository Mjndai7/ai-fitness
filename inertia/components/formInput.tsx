'use client'

import type React from 'react'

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
    e:
      | React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
      | { target: { name: string; value: any } }
  ) => void
  onBlur?: () => void
  error?: string
  helperText?: string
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
  helperText,
}) => {
  const inputClass =
    'w-full py-2.5 px-3 rounded-md border bg-gray-100 border-gray-100 focus:border-brand focus:ring-0 focus:outline-none transition-all duration-200 text-sm'

  const handleCheckboxChange = () => {
    onChange({ target: { name, value: !value } })
  }

  const handleMultiSelectToggle = (option: string) => {
    const currentValues = Array.isArray(value) ? value : []
    const updated = currentValues.includes(option)
      ? currentValues.filter((v) => v !== option)
      : [...currentValues, option]

    onChange({ target: { name, value: updated } })
  }

  const handleRadioSelect = (selected: string) => {
    onChange({ target: { name, value: selected } })
  }

  if (type === 'checkbox') {
    if (options) {
      // Multiple checkbox options
      return (
        <div className="space-y-2">
          <p className="font-medium text-gray-700 text-base">{label}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {options.map((option) => {
              const isSelected = Array.isArray(value) && value.includes(option)
              return (
                <div
                  key={option}
                  onClick={() => handleMultiSelectToggle(option)}
                  className="flex items-center space-x-3 cursor-pointer p-2 rounded-md hover:bg-gray-50"
                >
                  <div
                    className={`w-5 h-5 border rounded flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-[#95E792] border-[#95E792]' : 'border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-3.5 w-3.5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm font-medium text-darkgray">{option}</span>
                </div>
              )
            })}
          </div>
          {error && <p className="text-red-500 text-xs">{error}</p>}
          {helperText && !error && <p className="text-gray-400 text-xs">{helperText}</p>}
        </div>
      )
    }

    // Single checkbox
    return (
      <div className="space-y-2">
        <label className="flex items-center space-x-3 cursor-pointer">
          <div
            onClick={handleCheckboxChange}
            className={`w-5 h-5 border rounded flex items-center justify-center transition-colors ${
              value ? 'bg-[#95E792] border-[#95E792]' : 'border-gray-300'
            }`}
          >
            {value && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3.5 w-3.5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </div>
          <span className="text-sm font-medium text-darkgray">{label}</span>
        </label>
        {error && <p className="text-red-500 text-xs">{error}</p>}
        {helperText && !error && <p className="text-gray-400 text-xs">{helperText}</p>}
      </div>
    )
  }

  if (type === 'radio' && options) {
    return (
      <div className="space-y-2">
        <p className="font-medium text-gray-700 text-base">{label}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleRadioSelect(option)}
              className={`py-2.5 px-3 rounded-md border flex items-center text-sm ${
                value === option
                  ? 'border-gray-400 bg-gray-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div
                className={`w-3.5 h-3.5 rounded-full mr-2.5 ${
                  value === option ? 'bg-brand border border-brand' : 'border border-gray-400'
                }`}
              />
              <span>{option}</span>
            </button>
          ))}
        </div>
        {error && <p className="text-red-500 text-xs">{error}</p>}
        {helperText && !error && <p className="text-gray-400 text-xs">{helperText}</p>}
      </div>
    )
  }

  if (type === 'dropdown' && options) {
    return (
      <div className="space-y-2">
        <label htmlFor={name} className="font-medium text-gray-700 text-base">
          {label}
        </label>
        <select
          id={name}
          name={name}
          value={value as string}
          onChange={onChange}
          onBlur={onBlur}
          className={inputClass}
        >
          <option value="">Select an option</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {error && <p className="text-red-500 text-xs">{error}</p>}
        {helperText && !error && <p className="text-gray-400 text-xs">{helperText}</p>}
      </div>
    )
  }

  if (type === 'multi-select' && options) {
    return (
      <div className="space-y-2">
        <p className="font-medium text-gray-700 text-base">{label}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {options.map((option) => {
            const selected = Array.isArray(value) && value.includes(option)
            return (
              <button
                key={option}
                type="button"
                onClick={() => handleMultiSelectToggle(option)}
                className={`py-2.5 px-3 rounded-md border flex items-center text-sm ${
                  selected ? 'border-gray-400 bg-gray-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded mr-2.5 flex items-center justify-center ${
                    selected ? 'bg-gray-700' : 'border border-gray-400'
                  }`}
                >
                  {selected && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3 w-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                <span>{option}</span>
              </button>
            )
          })}
        </div>
        {error && <p className="text-red-500 text-xs">{error}</p>}
        {helperText && !error && <p className="text-gray-400 text-xs">{helperText}</p>}
      </div>
    )
  }

  if (type === 'textarea') {
    return (
      <div className="space-y-2">
        <label htmlFor={name} className="font-medium text-gray-700 text-base">
          {label}
        </label>
        <textarea
          name={name}
          id={name}
          value={value as string}
          onChange={onChange}
          onBlur={onBlur}
          className={`${inputClass} h-32 resize-none`}
          placeholder={`Enter your ${name.toLowerCase()}...`}
        />
        {error && <p className="text-red-500 text-xs">{error}</p>}
        {helperText && !error && <p className="text-gray-400 text-xs">{helperText}</p>}
      </div>
    )
  }

  // Default input types (text, email, number, date, etc.)
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="font-medium text-gray-700 text-base">
        {label}
      </label>
      <input
        type={type}
        name={name}
        id={name}
        value={value as string}
        onChange={onChange}
        onBlur={onBlur}
        className={inputClass}
      />
      {error && <p className="text-red-500 text-xs">{error}</p>}
      {helperText && !error && <p className="text-gray-400 text-xs">{helperText}</p>}
    </div>
  )
}

export default FormInput
