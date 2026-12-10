


function Dashboard({ setPage }) {

  return (
    <div className="dashboard-home">

      {/* Website Name */}
      <h1>Ledgerly.</h1>

      {/* Welcome Section */}
      <div className="dashboard-content">

        {/* Slogan */}
        <h2>Simple invoicing. Made effortless.</h2>

        {/* Description */}
        <p>
          Create professional invoices in minutes.
        </p>

        {/* Create Invoice Button */}
        <button onClick={() => setPage('create')}>
          Create Invoice
        </button>

      </div>

    </div>
  )
}

export default Dashboard
