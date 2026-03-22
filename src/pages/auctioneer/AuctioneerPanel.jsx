import { useState, useEffect } from 'react'
import Header from '../../components/layout/Header'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { PLAYERS, LIVE_BIDS } from '../../data/dummyData'

function formatAmount(amount) {
  if (amount >= 1000000) return `₹${(amount / 1000000).toFixed(1)}L`
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`
  return `₹${amount}`
}

export default function AuctioneerPanel() {
  const [auctionStatus, setAuctionStatus] = useState('IDLE')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentBid, setCurrentBid] = useState(0)
  const [highestBidder, setHighestBidder] = useState(null)
  const [bidLog, setBidLog] = useState(LIVE_BIDS)
  const [timer, setTimer] = useState(60)

  const currentPlayer = PLAYERS[currentIndex]
  const basePrice = currentPlayer?.basePrice || 0

  useEffect(() => {
    if (auctionStatus !== 'LIVE') return
    const interval = setInterval(() => {
      setTimer((t) => (t > 0 ? t - 1 : 0))
    }, 1000)
    return () => clearInterval(interval)
  }, [auctionStatus])

  const handleStartAuction = () => {
    setAuctionStatus('LIVE')
    setCurrentBid(basePrice)
    setHighestBidder(null)
    setTimer(60)
    setBidLog([...LIVE_BIDS])
  }

  const handleNextPlayer = () => {
    setAuctionStatus('IDLE')
    setCurrentIndex((i) => (i + 1) % PLAYERS.length)
    setCurrentBid(0)
    setHighestBidder(null)
    setTimer(60)
  }

  const handleEndAuction = () => {
    setAuctionStatus('SOLD')
  }

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Header
        showBack
        backTo="/"
        rightContent={
          <div className="flex items-center gap-4">
            <span
              className={`px-4 py-2 rounded-[20px] font-display text-sm border-2 border-black ${
                auctionStatus === 'LIVE'
                  ? 'bg-black text-white'
                  : auctionStatus === 'SOLD'
                    ? 'bg-black text-white'
                    : 'bg-white text-black'
              }`}
            >
              {auctionStatus === 'LIVE' && '● '}{auctionStatus}
            </span>
            <div className="px-4 py-2 rounded-[20px] font-mono font-bold text-lg bg-white border-2 border-black">
              {String(Math.floor(timer / 60)).padStart(2, '0')}:
              {String(timer % 60).padStart(2, '0')}
            </div>
          </div>
        }
      />

      <main className="relative z-10 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-slide">
          <Card className="lg:col-span-1">
            <h3 className="font-display text-sm text-black uppercase tracking-wider mb-4">
              Current Player
            </h3>
            <div className="aspect-square rounded-[20px] bg-[#E8E8E8] border-2 border-black flex items-center justify-center mb-4">
              <span className="text-6xl font-display text-black">
                {currentPlayer?.name?.charAt(0) || '?'}
              </span>
            </div>
            <h4 className="font-display text-xl text-black">{currentPlayer?.name}</h4>
            <p className="font-body font-bold text-black">{currentPlayer?.role}</p>
          </Card>

          <Card>
            <h3 className="font-display text-sm text-black uppercase tracking-wider mb-4">
              Auction Details
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b-2 border-black">
                <span className="font-body font-bold">Current Bid</span>
                <span className="font-display text-2xl">{formatAmount(currentBid)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b-2 border-black">
                <span className="font-body font-bold">Base Price</span>
                <span className="font-display text-xl">{formatAmount(basePrice)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b-2 border-black">
                <span className="font-body font-bold">Credit Points</span>
                <span className="font-display text-xl">{currentPlayer?.creditPoints}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="font-body font-bold">Status</span>
                <span className="font-display">
                  {auctionStatus === 'SOLD' ? 'SOLD' : auctionStatus === 'LIVE' ? 'LIVE' : 'UNSOLD'}
                </span>
              </div>
            </div>
          </Card>

          <div className="space-y-6">
            <Card>
              <h3 className="font-display text-sm text-black uppercase tracking-wider mb-3">
                Highest Bidding Team
              </h3>
              <div className="p-4 rounded-[20px] bg-[#E8E8E8] border-2 border-black mb-4">
                <p className="font-display text-xl">{highestBidder?.team || '—'}</p>
                {highestBidder && (
                  <p className="font-body font-bold">{formatAmount(highestBidder.amount)}</p>
                )}
              </div>
              <h4 className="font-display text-xs text-black uppercase tracking-wider mb-2">
                Live Bid Log
              </h4>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {bidLog.map((bid, i) => (
                  <div key={i} className="flex justify-between text-sm py-1 px-2 font-body">
                    <span>{bid.team}</span>
                    <span className="font-bold">{formatAmount(bid.amount)}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="font-display text-sm text-black uppercase tracking-wider mb-4">
                Auction Controls
              </h3>
              <div className="flex flex-col gap-3">
                <Button variant="primary" onClick={handleStartAuction} disabled={auctionStatus === 'LIVE'}>
                  Start Auction
                </Button>
                <Button variant="secondary" onClick={handleNextPlayer} disabled={auctionStatus === 'LIVE'}>
                  Next Player
                </Button>
                <Button variant="outline" onClick={handleEndAuction} disabled={auctionStatus !== 'LIVE'}>
                  End Auction
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
