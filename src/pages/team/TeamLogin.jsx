import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'

export default function TeamLogin() {
  const navigate = useNavigate()
  const [teamId, setTeamId] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/team/select-franchise')
    }, 800)
  }

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Header showBack backTo="/" />

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12 animate-fade-slide">
        <Card className="w-full max-w-md">
          <h2 className="font-display text-2xl text-black mb-6 text-center tracking-wider">
            TEAM LOGIN
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="TEAM ID (PRE-CREATED)"
              type="text"
              placeholder="Enter your team ID"
              value={teamId}
              onChange={(e) => setTeamId(e.target.value)}
              required
            />
            <Input
              label="PASSWORD"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-6"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  LOGGING IN...
                </span>
              ) : (
                'LOGIN'
              )}
            </Button>
          </form>
        </Card>
      </main>
    </div>
  )
}
