import './App.css'

interface AppCardProps {
  title: string
  type: 'Front Office' | 'Back Office'
  category: 'Recharge' | 'Libre'
  port: number
  description: string
}

function AppCard({ title, type, category, port, description }: AppCardProps) {
  const handleOpen = () => {
    window.open(`http://localhost:${port}`, '_blank')
  }

  return (
    <div className="app-card">
      <div className="card-header">
        <h3>{title}</h3>
        <div className="badges">
          <span className={`badge badge-${type === 'Front Office' ? 'front' : 'back'}`}>
            {type}
          </span>
          <span className="badge badge-category">{category}</span>
        </div>
      </div>
      <p className="description">{description}</p>
      <button className="btn-open" onClick={handleOpen}>
        <span>Ouvrir</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 10H15M15 10L11 6M15 10L11 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <div className="port-info">Port: {port}</div>
    </div>
  )
}

function App() {
  return (
    <div className="container">
      <header className="header">
        <div className="logo-container">
          <svg className="logo-orange" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="45" fill="#F97316"/>
            <circle cx="50" cy="50" r="35" fill="white"/>
            <circle cx="50" cy="50" r="25" fill="#F97316"/>
            <text x="50" y="58" fontSize="20" fontWeight="bold" fill="white" textAnchor="middle">O</text>
          </svg>
          <div className="logo-text">
            <span className="agency-name">Orange Telecom</span>
            <span className="demo-label">Demo Platform</span>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="intro">
          <h1>Démo – Vente Libre & Recharge</h1>
          <p className="subtitle">
            Plateforme de démonstration des applications de vente
          </p>
        </div>

        <div className="grid">
          <AppCard
            title="Vente Recharge"
            type="Front Office"
            category="Recharge"
            port={3001}
            description="Interface client pour la vente de recharges téléphoniques"
          />
          <AppCard
            title="Vente Recharge"
            type="Back Office"
            category="Recharge"
            port={3002}
            description="Tableau de bord administrateur pour gérer les recharges"
          />
          <AppCard
            title="Vente Libre"
            type="Front Office"
            category="Libre"
            port={3003}
            description="Interface client pour la vente de terminaux mobiles"
          />
          <AppCard
            title="Vente Libre"
            type="Back Office"
            category="Libre"
            port={3004}
            description="Tableau de bord administrateur pour gérer les ventes"
          />
        </div>
      </main>

      <footer className="footer">
        <p>© 2026 Orange Telecom - Plateforme de démonstration</p>
      </footer>
    </div>
  )
}

export default App
