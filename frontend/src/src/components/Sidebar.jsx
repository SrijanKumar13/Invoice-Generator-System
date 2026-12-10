
import {
  LayoutDashboard,
  FileText,
  Users
} from 'lucide-react'

function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">

      <h2>Ledgerly</h2>

      <nav>
        <a
          href="#"
          className={page === 'dashboard' ? 'active' : ''}
          onClick={(e) => {
            e.preventDefault()
            setPage('dashboard')
          }}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </a>

        
      </nav>

    </aside>
  )
}

export default Sidebar
