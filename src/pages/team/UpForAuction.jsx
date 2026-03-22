import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Header from '../../components/layout/Header'
import Card from '../../components/ui/Card'
import { PLAYERS, PLAYER_ROLES } from '../../data/dummyData'
import { useApp } from '../../context/AppContext'

function formatAmount(amount) {
  if (amount >= 1000000) return `₹${(amount / 1000000).toFixed(1)}L`
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`
  return `₹${amount}`
}

export default function UpForAuction() {
  const navigate = useNavigate()
  const { selectedFranchise } = useApp()
  const [activeCategory, setActiveCategory] = useState('Batsman')

  useEffect(() => {
    if (!selectedFranchise) navigate('/team/select-franchise')
  }, [selectedFranchise, navigate])

  const franchiseName = selectedFranchise?.name || 'Franchise'

  const filteredPlayers =
    activeCategory === 'All'
      ? PLAYERS
      : PLAYERS.filter(
          (p) =>
            p.role.toLowerCase().replace(/\s/g, '') ===
            activeCategory.toLowerCase().replace(/\s/g, '')
        )

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Header
        showBack
        backTo="/team/select-franchise"
        rightContent={
          <span className="text-sm font-bold text-black">
            {franchiseName.toUpperCase()}
          </span>
        }
      />

      <main className="relative z-10 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto animate-fade-slide">
          <h1 className="font-display text-3xl sm:text-4xl text-black mb-6 text-center tracking-wider">
            UP FOR AUCTION
          </h1>

          <div className="flex flex-wrap gap-2 justify-center mb-8">
            <button
              onClick={() => setActiveCategory('All')}
              className={`px-4 py-2 rounded-[20px] font-display text-sm tracking-wider border-2 border-black transition-colors ${
                activeCategory === 'All'
                  ? 'bg-black text-white'
                  : 'bg-white text-black hover:bg-black hover:text-white'
              }`}
            >
              ALL
            </button>
            {PLAYER_ROLES.map((role) => (
              <button
                key={role}
                onClick={() => setActiveCategory(role)}
                className={`px-4 py-2 rounded-[20px] font-display text-sm tracking-wider border-2 border-black transition-colors ${
                  activeCategory === role
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-black hover:text-white'
                }`}
              >
                {role.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredPlayers.map((player) => (
              <Card key={player.id} hover className="overflow-hidden group">
                <div className="aspect-square rounded-xl bg-[#E8E8E8] border-2 border-black flex items-center justify-center mb-4">
                  <span className="text-4xl font-display text-black">
                    {player.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-display text-lg text-black mb-1 truncate tracking-wider">
                  {player.name}
                </h3>
                <p className="text-sm text-black mb-2 font-body">{player.role}</p>
                <div className="flex justify-between text-sm font-bold">
                  <span>Base: {formatAmount(player.basePrice)}</span>
                  <span>{player.creditPoints} pts</span>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-[20px] bg-white border-2 border-black">
            <p className="text-black font-bold flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-black" />
              </span>
              WAITING FOR AUCTIONEER...
            </p>
            <Link
              to="/team/auction-panel"
              className="flex items-center gap-2 font-display text-black hover:underline tracking-wider"
            >
              ENTER AUCTION
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
