

import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import CreateInvoice from './pages/CreateInvoice'
import './App.css'

function App() {

  const [page, setPage] = useState('dashboard')

  return (
    <div className="app">

      <Sidebar
        page={page}
        setPage={setPage}
      />

      <main className="main">

        {page === 'dashboard' ? (
          <Dashboard setPage={setPage} />
        ) : (
          <CreateInvoice setPage={setPage} />
        )}

      </main>

    </div>
  )
}

export default App
