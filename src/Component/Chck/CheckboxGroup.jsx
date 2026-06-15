import React from 'react'

const CheckboxGroup = ({
  label,
  name,
  options = [],
  values = [],
  onChange,
  required = false
}) => {

  const handleChange = (e) => {
    const { value, checked } = e.target

    let nuevosValores = [...values]

    if (checked) {
      nuevosValores.push(value)
    } else {
      nuevosValores = nuevosValores.filter(
        (item) => item !== value
      )
    }

    onChange({
      target: {
        name,
        value: nuevosValores
      }
    })
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-slate-700">
        {label}
        {required && (
          <span className="ml-1 text-red-500">*</span>
        )}
      </label>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {options.map((option) => (
          <label
            key={option}
            className="
              flex items-center gap-3
              rounded-xl
              border
              border-slate-300
              bg-white
              px-4
              py-3
              cursor-pointer
              shadow-sm
              hover:border-blue-500
              hover:bg-blue-50
              transition-all
            "
          >
            <input
              type="checkbox"
              value={option}
              checked={values.includes(option)}
              onChange={handleChange}
              className="h-4 w-4"
            />

            <span className="text-slate-700">
              {option}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}

export default CheckboxGroup