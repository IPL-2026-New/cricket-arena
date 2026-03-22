import { Link } from 'react-router-dom'
import Header from '../components/layout/Header'

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-16 animate-fade-slide">
        <div className="w-full max-w-2xl flex flex-col items-center gap-12">
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-black text-center tracking-tight">
            PLAY HARD.
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full">
            <Link to="/auctioneer/login" className="flex-1 w-full max-w-sm">
              <button
                type="button"
                className="w-full py-6 px-10 rounded-[20px] font-display text-lg sm:text-xl tracking-wider bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-colors duration-200"
              >
                AUCTIONEER
              </button>
            </Link>

            <Link to="/team/login" className="flex-1 w-full max-w-sm">
              <button
                type="button"
                className="w-full py-6 px-10 rounded-[20px] font-display text-lg sm:text-xl tracking-wider bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-colors duration-200"
              >
                FRANCHISE
              </button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
