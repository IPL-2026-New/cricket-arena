export default function Card({
  children,
  className = '',
  hover = false,
  padding = true,
  ...props
}) {
  return (
    <div
      className={`
        rounded-[20px] bg-white border-2 border-black
        ${padding ? 'p-6' : ''}
        ${hover ? 'transition-all duration-200 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}
