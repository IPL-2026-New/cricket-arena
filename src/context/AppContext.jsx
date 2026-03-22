import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [selectedFranchise, setSelectedFranchise] = useState(null)
  const [auctionStatus, setAuctionStatus] = useState('IDLE') // IDLE | LIVE | SOLD
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0)
  const [currentBid, setCurrentBid] = useState(0)
  const [highestBidder, setHighestBidder] = useState(null)
  const [myLastBid, setMyLastBid] = useState(null)
  const [isWinning, setIsWinning] = useState(false)
  const [soldTo, setSoldTo] = useState(null)

  return (
    <AppContext.Provider
      value={{
        selectedFranchise,
        setSelectedFranchise,
        auctionStatus,
        setAuctionStatus,
        currentPlayerIndex,
        setCurrentPlayerIndex,
        currentBid,
        setCurrentBid,
        highestBidder,
        setHighestBidder,
        myLastBid,
        setMyLastBid,
        isWinning,
        setIsWinning,
        soldTo,
        setSoldTo,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
