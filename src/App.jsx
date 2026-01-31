import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Companies from './pages/Companies'
import CompanyDetail from './pages/CompanyDetail'
import Analytics from './pages/Analytics'
import ComingSoon from './pages/ComingSoon'

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="companies" element={<Companies />} />
                <Route path="companies/:id" element={<CompanyDetail />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="skills" element={<ComingSoon title="Skills" reason="activates when skill & role tables are integrated" />} />
                <Route path="innovation" element={<ComingSoon title="Innovation" reason="shows IP & research roadmap" />} />
            </Route>
        </Routes>
    )
}

export default App
