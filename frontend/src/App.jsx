
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import StatCard from './components/StatCard'
import ResourceChart from './components/ResourceChart'
import CostChart from './components/CostChart'

function Dashboard() {
  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Dashboard Overview
        </h1>

        <p className="text-slate-400">
          Monitor your AWS infrastructure and optimize cloud costs.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="Total AWS Resources"
          value="--"
          description="Waiting for first scan"
        />

        <StatCard
          title="Potential Monthly Savings"
          value="--"
          description="No cost analysis available"
        />

        <StatCard
          title="Optimization Findings"
          value="--"
          description="No findings available"
        />

        <StatCard
          title="Last Scan"
          value="Not scanned"
          description="Connect an AWS account to begin"
        />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
       <ResourceChart />
       <CostChart />
       </div>
    </DashboardLayout>
  )
}

function Login() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <h1 className="text-4xl font-bold text-blue-400">
        Flux Login
      </h1>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
