import React from 'react'

const Input = ({
  label,
  name,            // 👈 CRÍTICO: Faltaba recibir el name
  value,           // 👈 CRÍTICO: Faltaba recibir el valor del estado
  onChange,        // 👈 CRÍTICO: Faltaba recibir el manejador de cambio
  type = "text",
  placeholder = "",
  required = false
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-slate-700">
        {label}
        {required && (
          <span className="ml-1 text-red-500">*</span>
        )}
      </label>

      <input
        type={type}
        name={name}               // 👈 Sincroniza con el name del formData
        value={value ?? ''}       // 👈 Controla el input con el estado de React
        onChange={onChange}       // 👈 Dispara el handleChange al escribir
        placeholder={placeholder}
        required={required}       // 👈 Atributo HTML nativo de validación
        className="
          w-full
          rounded-xl
          border
          border-slate-300
          bg-white
          px-4
          py-3
          text-slate-700
          shadow-sm
          transition-all
          duration-200

          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-100
          focus:outline-none
        "
      />
    </div>
  )
}

export default Input