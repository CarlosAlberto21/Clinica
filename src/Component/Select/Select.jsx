import React from 'react'

const Select = ({ label, options = [], ...props }) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <select
        className="
          w-full
          rounded-xl
          border
          border-slate-300
          px-4
          py-3
          shadow-sm
          appearance-none
          bg-white

          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-100
          focus:outline-none
          transition-all
        "
        {...props}
      >
        <option value="" disabled hidden>
          Seleccione una opción
        </option>

        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Select