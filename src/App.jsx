import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import RFPList from './pages/RFPList'
import RFPDetail from './pages/RFPDetail'
import RFPCreate from './pages/RFPCreate'
import Suppliers from './pages/Suppliers'
import Proposals from './pages/Proposals'
import Evaluation from './pages/Evaluation'
import './App.css'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/rfps" element={<RFPList />} />
          <Route path="/rfps/create" element={<RFPCreate />} />
          <Route path="/rfps/:id" element={<RFPDetail />} />
          <Route path="/suppliers" element={<Suppliers />} />
          <Route path="/proposals" element={<Proposals />} />
          <Route path="/evaluation" element={<Evaluation />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

