import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import { useApp } from '../../context/AppContext'
import { PLAYERS as PLAYERS_DATA, POWER_CARDS as POWER_CARDS_DATA } from '../../data/dummyData'

function formatAmount(amount) {
  if (!amount) return '₹0'
  if (amount >= 1000000) return `₹${(amount / 1000000).toFixed(1)}L`
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`
  return `₹${amount}`
}

export default function TeamAuctionPanel() {
  const navigate = useNavigate()
  const { selectedFranchise } = useApp()

  useEffect(() => {
    if (!selectedFranchise) navigate('/team/select-franchise')
  }, [selectedFranchise, navigate])

  const [timer, setTimer] = useState(60)
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0)
  const [currentBid, setCurrentBid] = useState(0)
  const [highestBidder, setHighestBidder] = useState('Kolkata Riders')
  const [soldTo, setSoldTo] = useState(null)
  const [myLastBid, setMyLastBid] = useState(null)
  const [isWinning, setIsWinning] = useState(false)
  const [customBid, setCustomBid] = useState('')
  const [powerCards] = useState(POWER_CARDS_DATA)

  const franchiseName = selectedFranchise?.name || 'Franchise'
  const purse = 95000000
  const currentPlayer = PLAYERS_DATA[currentPlayerIndex]
  const basePrice = currentPlayer?.basePrice || 0

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => (t > 0 ? t - 1 : 0))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const bidIncrements = [1000, 5000, 10000, 20000]

  const handleBid = (amount) => {
    const newBid = currentBid + amount
    setCurrentBid(newBid)
    setMyLastBid(newBid)
    setHighestBidder(franchiseName)
    setIsWinning(true)
  }

  const handleCustomBid = (e) => {
    e.preventDefault()
    const amount = parseInt(customBid.replace(/\D/g, ''), 10)
    if (amount && amount > currentBid) {
      setCurrentBid(amount)
      setMyLastBid(amount)
      setHighestBidder(franchiseName)
      setIsWinning(true)
      setCustomBid('')
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Header
        showBack
        backTo="/team/up-for-auction"
        rightContent={
          <div className="flex items-center gap-3 sm:gap-6">
            <span className="text-sm font-bold text-black">{franchiseName.toUpperCase()}</span>
            <span className="hidden sm:inline text-sm font-bold">
              PURSE: <span className="font-display">{formatAmount(purse)}</span>
            </span>
            <div className="px-3 py-1.5 rounded-[20px] font-mono font-bold text-sm bg-white border-2 border-black">
              {String(Math.floor(timer / 60)).padStart(2, '0')}:
              {String(timer % 60).padStart(2, '0')}
            </div>
          </div>
        }
      />

      <main className="relative z-10 flex-1 p-4 sm:p-6 lg:p-8 pb-32">
        <div className="max-w-7xl mx-auto animate-fade-slide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4">
              <Card>
                <h3 className="font-display text-sm text-black uppercase tracking-wider mb-4">
                  Current Player
                </h3>
                <div className="aspect-square max-w-xs mx-auto rounded-[20px] bg-[#E8E8E8] border-2 border-black flex items-center justify-center mb-4">
                  <span className="text-6xl font-display text-black">
                    {currentPlayer?.name?.charAt(0) || '?'}
                  </span>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <Card>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-display text-black uppercase mb-1">Player Name</p>
                    <p className="font-display text-lg">{currentPlayer?.name}</p>
                  </div>
                  <div>
                    <p className="text-xs font-display text-black uppercase mb-1">Role</p>
                    <p className="font-body font-bold">{currentPlayer?.role}</p>
                  </div>
                  <div>
                    <p className="text-xs font-display text-black uppercase mb-1">Base Price</p>
                    <p className="font-body font-bold">{formatAmount(basePrice)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-display text-black uppercase mb-1">Credit Points</p>
                    <p className="font-body font-bold">{currentPlayer?.creditPoints}</p>
                  </div>
                  <div>
                    <p className="text-xs font-display text-black uppercase mb-1">Highest Bidder</p>
                    <p className="font-body font-bold">{highestBidder || '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-display text-black uppercase mb-1">Current Bid</p>
                    <p className="font-display text-xl">{formatAmount(currentBid)}</p>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="font-display text-sm text-black uppercase tracking-wider mb-4">
                  Place Bid
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {bidIncrements.map((amt) => (
                    <Button
                      key={amt}
                      variant="secondary"
                      size="sm"
                      onClick={() => handleBid(amt)}
                      className="min-w-[70px]"
                    >
                      +{formatAmount(amt)}
                    </Button>
                  ))}
                </div>
                <form onSubmit={handleCustomBid} className="flex gap-2">
                  <Input
                    placeholder="Enter amount"
                    value={customBid}
                    onChange={(e) => setCustomBid(e.target.value.replace(/\D/g, ''))}
                    className="flex-1"
                  />
                  <Button type="submit" variant="primary">
                    ENTER
                  </Button>
                </form>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card className="h-full min-h-[200px] flex flex-col justify-center">
                <h3 className="font-display text-sm text-black uppercase tracking-wider mb-4">
                  Sold to
                </h3>
                <div className="flex-1 flex items-center justify-center rounded-[20px] bg-[#E8E8E8] border-2 border-dashed border-black">
                  <p className="font-body text-black">{soldTo || '—'}</p>
                </div>
              </Card>
            </div>
          </div>

          <div className="mt-8">
            <Card>
              <h3 className="font-display text-sm text-black uppercase tracking-wider mb-4">
                Power Cards
              </h3>
              <div className="flex flex-wrap gap-4">
                {powerCards.map((card) => (
                  <button
                    key={card.id}
                    disabled={!card.available}
                    className={`px-6 py-3 rounded-[20px] font-display text-sm tracking-wider border-2 border-black transition-all ${
                      card.available
                        ? 'bg-white text-black hover:bg-black hover:text-white'
                        : 'bg-[#E8E8E8] text-gray-500 border-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {card.name}
                  </button>
                ))}
              </div>
            </Card>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 p-6 rounded-[20px] bg-white border-2 border-black">
            <div className="flex items-center gap-6">
              <div>
                <span className="font-body text-sm font-bold">Your Last Bid: </span>
                <span className="font-display">{myLastBid ? formatAmount(myLastBid) : '—'}</span>
              </div>
              <div
                className={`px-4 py-2 rounded-[20px] font-display text-sm border-2 border-black ${
                  isWinning ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                Status: {isWinning ? 'WINNING' : 'LOSING'}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
