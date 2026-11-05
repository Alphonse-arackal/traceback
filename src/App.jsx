import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useMemo, useState } from 'react'
import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home'
import ReportItem from './pages/ReportItem'
import FindItems from './pages/FindItems'
import YourReports from './pages/YourReports'
import Profile from './pages/Profile'
import ItemDetails from './pages/ItemDetails'
import { initialItems } from './data/mockData'

export default function App() {
  const [items, setItems] = useState(initialItems)
  const [search, setSearch] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)

  const addItem = (item) => setItems(current => [{ ...item, id: Date.now(), createdAt: 'Just now' }, ...current])
  const shared = useMemo(() => ({ items, search, setSearch, selectedItem, setSelectedItem }), [items, search, selectedItem])

  return (
    <BrowserRouter>
      <MainLayout search={search} setSearch={setSearch}>
        <Routes>
          <Route path="/" element={<Home {...shared} />} />
          <Route path="/report" element={<ReportItem addItem={addItem} />} />
          <Route path="/explore" element={<FindItems {...shared} />} />
          <Route path="/item/:id" element={<ItemDetails items={items} />} />
          <Route path="/reports" element={<YourReports {...shared} />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/find" element={<Navigate to="/explore" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}
