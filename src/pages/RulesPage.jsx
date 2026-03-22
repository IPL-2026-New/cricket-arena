import Header from '../components/layout/Header'

export default function RulesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Header />
      <main className="flex-1 p-6 sm:p-8 lg:p-12 max-w-3xl mx-auto">
        <h1 className="font-display text-4xl sm:text-5xl text-black mb-8">
          RULES
        </h1>
        <div className="space-y-4 text-black border-2 border-black rounded-[20px] p-8 bg-white">
          <h2 className="font-display text-xl">Auctioneer</h2>
          <p className="font-body">
            The auctioneer manages the live auction. Start players, advance to the next, and end the auction for each player.
          </p>
          <h2 className="font-display text-xl mt-6">Franchise</h2>
          <p className="font-body">
            Select your team, browse players up for auction, and place bids. Use power cards (Double Credit, Steal Credit, Purse Bonus) to gain an edge.
          </p>
          <h2 className="font-display text-xl mt-6">Bidding</h2>
          <p className="font-body">
            Place incremental bids (+1K, +5K, +10K, +20K) or enter a custom amount. Highest bidder when time runs out wins the player.
          </p>
        </div>
      </main>
    </div>
  )
}
