export default function FloatingField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  required = false,
  icon: Icon,
  rightElement = null,
}) {
  return (
    <div className="relative">
      {Icon && (
        <Icon className="pointer-events-none z-10 absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500 transition-colors" />
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder=" "
        className={`peer w-full rounded-xl glass-input py-3 text-sm ${
          Icon ? 'pl-10' : 'pl-3.5'
        } ${rightElement ? 'pr-10' : 'pr-3.5'}`}
      />
      <label
        htmlFor={id}
        className={`pointer-events-none absolute top-0 -translate-y-1/2 left-3 z-10 px-1.5 text-[11px] font-semibold text-emerald-600 floating-label-mask transition-all duration-200
          peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 ${
            Icon ? 'peer-placeholder-shown:left-10' : 'peer-placeholder-shown:left-3.5'
          } peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:text-stone-400 peer-placeholder-shown:bg-none peer-placeholder-shown:px-0
          peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:left-3 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-emerald-600 peer-focus:px-1.5`}
      >
        {label}
      </label>
      {rightElement}
    </div>
  );
}
