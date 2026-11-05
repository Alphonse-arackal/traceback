import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal, X, MapPin, ArrowUpRight } from 'lucide-react'
import MapView from '../components/common/MapView'

export default function FindItems({ items = [], search, setSearch, selectedItem, setSelectedItem }) {
  const navigate = useNavigate()
  const [category, setCategory] = useState('All categories')
  const [type, setType] = useState('Lost')
  const [showFilters, setShowFilters] = useState(false)
  const categories = useMemo(() => ['All categories', ...new Set(items.map(item => item.category))], [items])
  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase()
    return items.filter(item => {
      const text = [item.name, item.location, item.description, item.category].join(' ').toLowerCase()
      return (!q || text.includes(q)) && (type === 'All' || item.type === type) && (category === 'All categories' || item.category === category)
    })
  }, [items, search, type, category])
  const selected = selectedItem && filteredItems.find(item => String(item.id) === String(selectedItem.id)) ? selectedItem : null

  return <section className="explore-page">
    <div className="explore-topbar">
      <div><span className="explore-eyebrow">DISCOVER NEARBY</span><h1>Explore lost items</h1><p>Tap a pin to see what was lost and how to contact the reporter.</p></div>
      <div className="explore-controls">
        <label className="explore-search"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search item or location"/></label>
        <button className={`explore-filter-button ${showFilters ? 'active' : ''}`} onClick={() => setShowFilters(v => !v)} type="button"><SlidersHorizontal size={17}/><span>Filters</span></button>
      </div>
    </div>
    <div className="explore-filter-row">
      {['Lost','Found','All'].map(value => <button key={value} className={type === value ? 'active' : ''} onClick={() => setType(value)}>{value === 'All' ? 'All reports' : `${value} items`}</button>)}
      {showFilters && <select value={category} onChange={e => setCategory(e.target.value)}>{categories.map(value => <option key={value}>{value}</option>)}</select>}
      <span className="explore-count">{filteredItems.length} map {filteredItems.length === 1 ? 'pin' : 'pins'}</span>
    </div>
    <div className="explore-map-wrap">
      <MapView items={filteredItems} onSelect={setSelectedItem} />
      {selected && <article className="map-item-preview">
        <button className="preview-close" type="button" onClick={() => setSelectedItem(null)} aria-label="Close preview"><X size={17}/></button>
        <img src={selected.image} alt={selected.name}/>
        <div className="preview-copy">
          <span className={`status-pill ${selected.type.toLowerCase()}`}>{selected.type}</span>
          <h2>{selected.name}</h2>
          <p><MapPin size={14}/>{selected.location}</p>
          <small>{selected.category} · {selected.date}</small>
          <div className="preview-contact-row">
            {selected.contactPhone && <a href={`tel:${selected.contactPhone.replace(/[^\\d+]/g, '')}`}>Call</a>}
            {(selected.contactWhatsapp || selected.contactPhone) && <a href={`https://wa.me/${(selected.contactWhatsapp || selected.contactPhone).replace(/\\D/g, '')}`} target="_blank" rel="noreferrer">WhatsApp</a>}
            <button className="preview-details-button" onClick={() => navigate(`/item/${selected.id}`)}>Details <ArrowUpRight size={15}/></button>
          </div>
        </div>
      </article>}
      {!filteredItems.length && <div className="map-empty-state">No reports match these filters. Try another search or show all reports.</div>}
    </div>
    <div className="explore-map-legend"><span><i className="legend-dot lost-dot"/> Lost item</span><span><i className="legend-dot found-dot"/> Found item</span><span>Tap a pin to preview a report</span></div>
  </section>
}
