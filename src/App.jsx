import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LayoutDashboard from './components/layout/LayoutDashboard'
import DashboardPage from './pages/Dashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <LayoutDashboard>
           <DashboardPage />
      </LayoutDashboard>
    </>
  )
}

export default App
