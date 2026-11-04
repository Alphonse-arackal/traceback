import { MapPin } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import MapView from '../components/common/MapView'

function EmptyPinState() {
  return (
    <div className="pin-empty">
      <MapPin size={42} />
      <p>
        Click on the map to pin the location of lost/found item.
      </p>
    </div>
  )
}

export default function Home({ items, setSelectedItem }) {
  const navigate = useNavigate()

  return (
    <section className="home-page">
      <div className="home-map-area">
        <MapView
          items={items}
          onSelect={setSelectedItem}
        />
      </div>

      <aside className="pin-panel">
        <h2>PIN LOCATION</h2>

        <EmptyPinState />

        <button
          type="button"
          className="primary-button"
          onClick={() => navigate('/report')}
        >
          Report an Item
        </button>
      </aside>
    </section>
  )
}
