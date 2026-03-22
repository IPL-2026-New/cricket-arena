import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header'
import Card from '../../components/ui/Card'
import { FRANCHISES } from '../../data/dummyData'
import { useApp } from '../../context/AppContext'

const TEAM_COLORS = {
  mumbai: 'bg-black',
  chennai: 'bg-black',
  delhi: 'bg-black',
  kolkata: 'bg-black',
  bangalore: 'bg-black',
  punjab: 'bg-black',
  rajasthan: 'bg-black',
  hyderabad: 'bg-black',
}

export default function SelectFranchise() {
  const navigate = useNavigate()
  const { setSelectedFranchise } = useApp()

  const handleSelect = (franchise) => {
    setSelectedFranchise(franchise)
    navigate('/team/up-for-auction')
  }

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Header
        showBack
        backTo="/team/login"
        rightContent={
          <span className="text-sm font-bold text-black">
            LOGGED IN: <span className="font-display">TEAM</span>
          </span>
        }
      />

      <main className="relative z-10 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="max-w-5xl mx-auto animate-fade-slide">
          <h1 className="font-display text-3xl sm:text-4xl text-black mb-8 text-center tracking-wider">
            SELECT FRANCHISE
          </h1>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {FRANCHISES.map((franchise) => (
              <button
                key={franchise.id}
                onClick={() => handleSelect(franchise)}
                className="group text-left"
              >
                <Card hover className="h-full transition-all duration-200 group-hover:scale-[1.02]">
                  <div
                    className={`h-2 rounded-lg mb-4 ${TEAM_COLORS[franchise.id] || 'bg-black'}`}
                  />
                  <h3 className="font-display text-base sm:text-lg text-black mb-1 truncate tracking-wider">
                    {franchise.name}
                  </h3>
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-bold border-2 border-black">
                    {franchise.status}
                  </span>
                </Card>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
