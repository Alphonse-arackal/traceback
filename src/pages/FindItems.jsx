import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'

import MapView from '../components/common/MapView'
import ItemCard from '../components/common/ItemCard'

const ALL_CATEGORIES = 'All Categories'
const ALL_TYPES = 'All'

export default function FindItems({
  items = [],
  search,
  setSearch,
  selectedItem,
  setSelectedItem,
}) {
  const [category, setCategory] = useState(ALL_CATEGORIES)
  const [type, setType] = useState(ALL_TYPES)

  const categories = useMemo(
    () => [ALL_CATEGORIES, ...new Set(items.map((item) => item.category))],
    [items],
  )

  const filteredItems = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return items.filter((item) => {
      const searchableText = [item.name, item.location, item.description]
        .join(' ')
        .toLowerCase()

      const matchesSearch =
        !normalizedSearch || searchableText.includes(normalizedSearch)
      const matchesCategory =
        category === ALL_CATEGORIES || item.category === category
      const matchesType = type === ALL_TYPES || item.type === type

      return matchesSearch && matchesCategory && matchesType
    })
  }, [items, search, category, type])

  const handleSearchChange = (event) => setSearch(event.target.value)
  const handleCategoryChange = (event) => setCategory(event.target.value)
  const handleTypeChange = (event) => setType(event.target.value)

  return (
    <section className="find-page">
      <div className="find-list-panel">
        <div className="find-tools">
          <label>
            <Search size={17} />
            <input
              value={search}
              onChange={handleSearchChange}
              placeholder="Search lost items, keywords, or location..."
            />
          </label>

          <button className="filter-icon" title="Filter" type="button">
            <SlidersHorizontal size={18} />
          </button>
        </div>

        <div className="filter-row">
          <select value={category} onChange={handleCategoryChange}>
            {categories.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <select value={type} onChange={handleTypeChange}>
            <option value={ALL_TYPES}>All Status</option>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
        </div>

        <div className="list-heading">
          <h2>Lost &amp; Found Items</h2>
          <span>{filteredItems.length} results</span>
        </div>

        <div className="item-list">
          {filteredItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              selected={selectedItem?.id === item.id}
              onClick={() => setSelectedItem(item)}
            />
          ))}

          {!filteredItems.length && (
            <p className="empty-state">No items match your search.</p>
          )}
        </div>
      </div>

      <div className="find-map">
        <MapView items={filteredItems} onSelect={setSelectedItem} />
      </div>
    </section>
  )
}
