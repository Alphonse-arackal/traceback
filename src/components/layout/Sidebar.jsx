import { NavLink } from 'react-router-dom'
import {
  CirclePlus, ClipboardList, Home, LogOut, MapPin,
  MessageCircle, Search, UserRound,
} from 'lucide-react'

const links = [
  ['Home', '/', Home],
  ['Report Item', '/report', CirclePlus],
  ['Find Items', '/find', Search],
  ['Your Reports', '/reports', ClipboardList],
  ['Messages', '/messages', MessageCircle],
  ['Profile', '/profile', UserRound],
]

function NavigationLinks({ mobile = false }) {
  return links.map(([label, path, Icon]) => (
    <NavLink
      key={path}
      to={path}
      end={path === '/'}
      aria-label={label}
      title={label}
      className={({ isActive }) => `${mobile ? 'mobile-nav-link' : 'side-link'} ${isActive ? 'active' : ''}`}
    >
      <Icon size={mobile ? 20 : 20} />
      <span>{mobile && label === 'Report Item' ? 'Report' : label}</span>
    </NavLink>
  ))
}

export default function Sidebar() {
  return (
    <>
      <aside className="sidebar">
        <div>
          <div className="menu-label">MAIN MENU</div>
          <nav className="side-nav"><NavigationLinks /></nav>
        </div>
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <b><MapPin size={16} /> TraceBack</b>
            <p>Helping people reconnect with their lost belongings.</p>
          </div>
          <button className="logout" type="button"><LogOut size={18} /> Logout</button>
        </div>
      </aside>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <NavigationLinks mobile />
      </nav>
    </>
  )
}
