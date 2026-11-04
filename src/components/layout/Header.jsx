import { Link } from 'react-router-dom'
import { Search, Bell, MapPin } from 'lucide-react'

export default function Header({ search, setSearch }) {
  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="TraceBack home">
        <span className="brand-pin"><MapPin size={24} /></span>
        <span className="brand-copy">
          <strong>TraceBack</strong>
          <small>LOST &amp; FOUND</small>
        </span>
      </Link>

      <label className="global-search">
        <Search size={19} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search lost items or location..."
          aria-label="Search lost items"
        />
      </label>

      <div className="top-actions">
        <button className="icon-button notification" type="button" aria-label="Notifications">
          <Bell size={21} /><i />
        </button>
        <Link className="user-chip" to="/profile" aria-label="Open profile">
          <span className="user-avatar">A</span>
          <span className="user-details"><b>Alphonse</b><small>User</small></span>
        </Link>
      </div>
    </header>
  )
}
