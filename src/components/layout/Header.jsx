import { Link, useNavigate } from 'react-router-dom'

export default function Header({
  showBack = false,
  backTo = '/',
  rightContent = null,
}) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 sm:px-8 lg:px-12 py-4 bg-[#E8E8E8] border-b-2 border-black">
      <div className="flex items-center gap-4">
        {showBack && (
          <button
            onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
            className="flex items-center gap-2 text-black hover:bg-black hover:text-white transition-colors duration-200 p-2 -ml-2 rounded-lg"
            aria-label="Go back"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="hidden sm:inline text-sm font-bold">BACK</span>
          </button>
        )}
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          {/* Three overlapping circles */}
          <div className="flex items-center -space-x-2">
            <div className="w-6 h-6 rounded-full bg-black border-2 border-black" />
            <div className="w-6 h-6 rounded-full bg-black border-2 border-black" />
            <div className="w-6 h-6 rounded-full bg-black border-2 border-black" />
          </div>
          <span className="font-serif font-bold text-xl sm:text-2xl text-black">
            Cricket Tycoon
          </span>
        </Link>
      </div>
      <div className="flex items-center gap-6 sm:gap-8">
        {rightContent}
        <nav className="flex items-center gap-6 sm:gap-8">
          <Link to="/" className="font-display text-sm tracking-wider text-black hover:underline">
            HOME
          </Link>
          <Link to="/rules" className="font-display text-sm tracking-wider text-black hover:underline">
            RULES
          </Link>
          <Link to="/about" className="font-display text-sm tracking-wider text-black hover:underline">
            ABOUT
          </Link>
        </nav>
      </div>
    </header>
  )
}
