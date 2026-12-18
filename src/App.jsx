import { Navigate, Route, Routes } from 'react-router-dom'
import SitePage from './site/SitePage.jsx'
import AdminPage from './admin/AdminPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SitePage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
