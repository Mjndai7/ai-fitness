'use client'

import type React from 'react'
import type { formSteps } from '~/context/formSteps'
import { ChevronRight } from 'lucide-react'

interface FormInputProps {
  field: (typeof formSteps)[number]['fields'][number]
  value: any
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => void
  onBlur: (field: string) => void
  error?: string
}

export default function FormInput({ field, value, onChange, onBlur, error }: FormInputProps) {
  const handleBlur = () => {
    onBlur(field.name)
  }

  return (
    <div className="">
      <div className="mb-4">
        <label htmlFor={field.name} className="block text-lg font-medium text-gray-800 mb-2">
          {field.label}
        </label>
        {field.helperText && <p className="text-sm text-gray-500 mb-3">{field.helperText}</p>}
      </div>

      {field.type === 'text' || field.type === 'email' || field.type === 'tel' ? (
        <input
          id={field.name}
          name={field.name}
          type={field.type}
          value={value || ''}
          onChange={onChange}
          onBlur={handleBlur}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
          placeholder={`Enter your ${field.name.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
          required={field.required}
        />
      ) : field.type === 'number' ? (
        <input
          id={field.name}
          name={field.name}
          type="number"
          value={value || ''}
          onChange={onChange}
          onBlur={handleBlur}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
          placeholder={`Enter your ${field.name.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
          required={field.required}
        />
      ) : field.type === 'date' ? (
        <input
          id={field.name}
          name={field.name}
          type="date"
          value={value || ''}
          onChange={onChange}
          onBlur={handleBlur}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
          required={field.required}
        />
      ) : field.type === 'textarea' ? (
        <textarea
          id={field.name}
          name={field.name}
          value={value || ''}
          onChange={onChange}
          onBlur={handleBlur}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
          rows={4}
          placeholder={`Enter your ${field.name.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
          required={field.required}
        />
      ) : field.type === 'radio' && field.options ? (
        <div className="space-y-3">
          {field.options.map((option) => (
            <label
              key={option}
              className={`flex items-center justify-between p-3 border ${
                value === option.toLowerCase() ? 'border-brand bg-brand/10' : 'border-gray-200'
              } rounded-md cursor-pointer hover:border-brand/50 transition-colors`}
            >
              <div className="flex items-center">
                <input
                  type="radio"
                  id={`${field.name}-${option}`}
                  name={field.name}
                  value={option.toLowerCase()}
                  checked={value === option.toLowerCase()}
                  onChange={onChange}
                  onBlur={handleBlur}
                  className="sr-only"
                  required={field.required}
                />
                <span className="text-gray-700">{option}</span>
              </div>
              {value === option.toLowerCase() && (
                <div className="h-5 w-5 rounded-full bg-brand flex items-center justify-center">
                  <ChevronRight className="h-4 w-4 text-white" />
                </div>
              )}
            </label>
          ))}
        </div>
      ) : field.type === 'checkbox' && Array.isArray(field.options) ? (
        <div className="space-y-3">
          {field.options.map((option) => {
            const isChecked = Array.isArray(value) && value.includes(option.toLowerCase())
            return (
              <label
                key={option}
                className={`flex items-center justify-between p-4 border ${
                  isChecked ? 'border-brand bg-brand/5' : 'border-gray-200'
                } rounded-md cursor-pointer hover:border-brand/50 transition-colors`}
              >
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id={`${field.name}-${option}`}
                    name={field.name}
                    value={option.toLowerCase()}
                    checked={isChecked}
                    onChange={(e) => {
                      // Create a custom event that mimics the behavior needed for multi-select
                      const currentValues = Array.isArray(value) ? [...value] : []
                      const newValues = e.target.checked
                        ? [...currentValues, option.toLowerCase()]
                        : currentValues.filter((val) => val !== option.toLowerCase())

                      const customEvent = {
                        target: {
                          name: field.name,
                          value: newValues,
                          type: 'checkbox',
                          checked: e.target.checked,
                        },
                      } as unknown as React.ChangeEvent<HTMLInputElement>

                      onChange(customEvent)
                    }}
                    onBlur={handleBlur}
                    className="sr-only"
                    required={field.required}
                  />
                  <span className="text-gray-700">{option}</span>
                </div>
                {isChecked && (
                  <div className="h-5 w-5 rounded-full bg-brand flex items-center justify-center">
                    <ChevronRight className="h-4 w-4 text-white" />
                  </div>
                )}
              </label>
            )
          })}
        </div>
      ) : field.type === 'checkbox' ? (
        <label
          className={`flex items-center justify-between p-4 border ${
            value ? 'border-brand bg-brand/5' : 'border-gray-200'
          } rounded-md cursor-pointer hover:border-brand/50 transition-colors`}
        >
          <div className="flex items-center">
            <input
              type="checkbox"
              id={field.name}
              name={field.name}
              checked={!!value}
              onChange={onChange}
              onBlur={handleBlur}
              className="sr-only"
              required={field.required}
            />
            <span className="text-gray-700">{field.label}</span>
          </div>
          {value && (
            <div className="h-5 w-5 rounded-full bg-brand flex items-center justify-center">
              <ChevronRight className="h-4 w-4 text-white" />
            </div>
          )}
        </label>
      ) : null}

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  )
}
