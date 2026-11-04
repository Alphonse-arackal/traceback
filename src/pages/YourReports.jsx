import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function YourReports({ items, setSelectedItem }) {
  const [tab, setTab] = useState('All')

  const myReports = items.filter((item) => tab === 'All' || item.type === tab)

  return (
    <section className="reports-page">
      <div className="page-title-row">
        <div>
          <h1>Your Reports</h1>
          <p>Manage and track the items you've reported.</p>
        </div>

        <Link className="primary-button add-report" to="/report">
          <Plus size={17} /> Report Item
        </Link>
      </div>

      <div className="report-tabs">
        {['All', 'Lost', 'Found'].map((option) => (
          <button
            className={tab === option ? 'active' : ''}
            onClick={() => setTab(option)}
            key={option}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="reports-grid">
        {myReports.map((item) => (
          <div className="report-tile" key={item.id}>
            <img src={item.image} />

            <div>
              <span className={`status-pill ${item.type.toLowerCase()}`}>
                {item.type}
              </span>
              <h3>{item.name}</h3>
              <p>{item.location}</p>
              <small>{item.date}</small>
              <button onClick={() => setSelectedItem(item)}>View report</button>
            </div>
          </div>
        ))}
      </div>

      {!myReports.length && (
        <p className="empty-state">You haven't created any reports yet.</p>
      )}
    </section>
  )
}
