import { Search, Bell, MapPin } from 'lucide-react'

export default function Header({ search, setSearch }) {
  return <header className="topbar">
    <a className="brand" href="/">
      <span className="brand-pin"><MapPin size={25} /></span>
      <span className="brand-copy"><strong>Find &amp; Search</strong><small>LOST &amp; FOUND</small></span>
    </a>
    <label className="global-search">
      <Search size={19} />
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search lost items or location..." />
    </label>
    <div className="top-actions">
      <button className="icon-button notification" aria-label="Notifications"><Bell size={22}/><i /></button>
      <button className="user-chip"><span className="user-avatar">A</span><span><b>Alphonse</b><small>User</small></span></button>
    </div>
  </header>
}
