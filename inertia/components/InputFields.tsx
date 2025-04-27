import React from 'react'
import { useFormContext } from 'react-hook-form'

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string
  label: string
}

const InputField: React.FC<InputFieldProps> = ({ name, label, ...props }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext()

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block font-medium mb-1">
        {label}
      </label>
      <input id={name} {...register(name)} {...props} className="border rounded w-full px-3 py-2" />
      {errors[name] && <p className="text-red-500 text-sm mt-1">{(errors[name] as any).message}</p>}
    </div>
  )
}

export default InputField
