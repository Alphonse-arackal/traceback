import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useMemo, useState } from 'react'
import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home'
import ReportItem from './pages/ReportItem'
import FindItems from './pages/FindItems'
import YourReports from './pages/YourReports'
import Messages from './pages/Messages'
import Profile from './pages/Profile'
import { initialItems } from './data/mockData'

export default function App() {
  const [items, setItems] = useState(initialItems)
  const [search, setSearch] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)
  const [activeChat, setActiveChat] = useState(0)

  const addItem = (item) => setItems(current => [{ ...item, id: Date.now(), createdAt: 'Just now' }, ...current])

  const shared = useMemo(() => ({
    items, search, setSearch, selectedItem, setSelectedItem, addItem,
    activeChat, setActiveChat
  }), [items, search, selectedItem, activeChat])

  return (
    <BrowserRouter>
      <MainLayout search={search} setSearch={setSearch}>
        <Routes>
          <Route path="/" element={<Home {...shared} />} />
          <Route path="/report" element={<ReportItem addItem={addItem} />} />
          <Route path="/find" element={<FindItems {...shared} />} />
          <Route path="/reports" element={<YourReports {...shared} />} />
          <Route path="/messages" element={<Messages {...shared} />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}
