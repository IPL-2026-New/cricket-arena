export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center font-display rounded-[20px] border-2 border-black transition-colors duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary:
      'bg-white text-black hover:bg-black hover:text-white',
    secondary:
      'bg-black text-white hover:bg-white hover:text-black',
    outline:
      'bg-transparent text-black border-black hover:bg-black hover:text-white',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm tracking-wider',
    md: 'px-6 py-3 text-base tracking-wider',
    lg: 'px-8 py-4 text-lg tracking-wider',
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
