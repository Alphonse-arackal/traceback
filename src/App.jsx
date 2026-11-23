import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'

import MainLayout from './components/layout/MainLayout'

import Home from './pages/Home'
import ReportItem from './pages/ReportItem'
import FindItems from './pages/FindItems'
import YourReports from './pages/YourReports'
import Profile from './pages/Profile'
import ItemDetails from './pages/ItemDetails'

import Login from './pages/Login'
import Register from './pages/Register'

import { getItems } from './services/api'

// ============================================
// FORMAT BACKEND ITEM FOR FRONTEND
// ============================================
const formatItem = (item) => ({
  id: item._id,
  name: item.title,
  description: item.description,

  type:
    item.type.charAt(0).toUpperCase() +
    item.type.slice(1),

  category: item.category,
  image: item.image || '',
  location: item.location?.name || '',
  lat: item.location?.coordinates?.latitude,
  lng: item.location?.coordinates?.longitude,

  date: item.date
    ? new Date(item.date).toLocaleDateString()
    : '',

  contactName: item.contact?.name || '',
  contactPhone: item.contact?.phone || '',
  contactWhatsapp: item.contact?.whatsapp || '',
  contactEmail: item.contact?.email || '',

  status: item.status,
  createdAt: item.createdAt,
})

// ============================================
// APP
// ============================================
export default function App() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // ============================================
  // FETCH ITEMS FROM BACKEND
  // ============================================
  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true)
        setError('')

        const backendItems = await getItems()
        const formattedItems = backendItems.map(formatItem)

        setItems(formattedItems)
      } catch (err) {
        console.error('Failed to fetch items:', err)
        setError(err.message || 'Failed to load items')
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

  // ============================================
  // ADD ITEM
  // ============================================
  const addItem = (backendItem) => {
    const formattedItem = formatItem(backendItem)

    setItems(current => [
      formattedItem,
      ...current,
    ])
  }

  // ============================================
  // SHARED PROPS
  // ============================================
  const shared = useMemo(
    () => ({
      items,
      search,
      setSearch,
      selectedItem,
      setSelectedItem,
      loading,
      error,
    }),
    [
      items,
      search,
      selectedItem,
      loading,
      error,
    ]
  )

  // ============================================
  // ROUTES
  // ============================================
  return (
    <BrowserRouter>
      <Routes>

        {/* =====================================
            AUTHENTICATION PAGES
            NO HEADER OR SIDEBAR
        ====================================== */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* =====================================
            MAIN APPLICATION
            WITH HEADER AND SIDEBAR
        ====================================== */}

        <Route
          path="/*"
          element={
            <MainLayout
              search={search}
              setSearch={setSearch}
            >
              <Routes>

                <Route
                  path="/"
                  element={<Home {...shared} />}
                />

                <Route
                  path="/report"
                  element={<ReportItem addItem={addItem} />}
                />

                <Route
                  path="/explore"
                  element={<FindItems {...shared} />}
                />

                <Route
                  path="/item/:id"
                  element={<ItemDetails items={items} />}
                />

                <Route
                  path="/reports"
                  element={<YourReports {...shared} />}
                />

                <Route
                  path="/profile"
                  element={<Profile />}
                />

                <Route
                  path="/find"
                  element={<Navigate to="/explore" replace />}
                />

                <Route
                  path="*"
                  element={<Navigate to="/" replace />}
                />

              </Routes>
            </MainLayout>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}