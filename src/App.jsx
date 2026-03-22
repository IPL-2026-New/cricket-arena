import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import LandingPage from './pages/LandingPage'
import RulesPage from './pages/RulesPage'
import AboutPage from './pages/AboutPage'
import AuctioneerLogin from './pages/auctioneer/AuctioneerLogin'
import AuctioneerPanel from './pages/auctioneer/AuctioneerPanel'
import TeamLogin from './pages/team/TeamLogin'
import SelectFranchise from './pages/team/SelectFranchise'
import UpForAuction from './pages/team/UpForAuction'
import TeamAuctionPanel from './pages/team/TeamAuctionPanel'

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/rules" element={<RulesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/auctioneer/login" element={<AuctioneerLogin />} />
          <Route path="/auctioneer/panel" element={<AuctioneerPanel />} />
          <Route path="/team/login" element={<TeamLogin />} />
          <Route path="/team/select-franchise" element={<SelectFranchise />} />
          <Route path="/team/up-for-auction" element={<UpForAuction />} />
          <Route path="/team/auction-panel" element={<TeamAuctionPanel />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
