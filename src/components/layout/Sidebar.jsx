import { NavLink } from 'react-router-dom'
import {
  CirclePlus,
  ClipboardList,
  Home,
  LogOut,
  MapPin,
  MessageCircle,
  Search,
  UserRound,
} from 'lucide-react'

const links = [
  ['Home', '/', Home],
  ['Report Item', '/report', CirclePlus],
  ['Find Items', '/find', Search],
  ['Your Reports', '/reports', ClipboardList],
  ['Messages', '/messages', MessageCircle],
  ['Profile', '/profile', UserRound],
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div>
        <div className="menu-label">MAIN MENU</div>

        <nav className="side-nav">
          {links.map(([label, path, Icon]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-note">
          <b>
            <MapPin size={16} /> TraceBack
          </b>
          <p>Helping people reconnect with their lost belongings.</p>
        </div>

        <button className="logout">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  )
}
