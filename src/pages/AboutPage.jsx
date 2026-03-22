import Header from '../components/layout/Header'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Header />
      <main className="flex-1 p-6 sm:p-8 lg:p-12 max-w-3xl mx-auto">
        <h1 className="font-display text-4xl sm:text-5xl text-black mb-8">
          ABOUT
        </h1>
        <div className="space-y-4 text-black border-2 border-black rounded-[20px] p-8 bg-white">
          <p className="font-body">
            Cricket Tycoon is a player auction simulation. Build your dream franchise by outbidding others in the auction.
          </p>
          <p className="font-body">
            Choose to run the auction as an auctioneer or participate as a franchise team. Play hard.
          </p>
        </div>
      </main>
    </div>
  )
}
