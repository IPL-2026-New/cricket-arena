export default function PageTransition({ children, className = '' }) {
  return (
    <div
      className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${className}`}
      style={{
        animation: 'fadeSlideIn 0.5s ease-out forwards',
      }}
    >
      {children}
    </div>
  )
}
