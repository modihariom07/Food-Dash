import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import Sidebar from './Components/Sidebar'
import AppRoutes from './routes/AppRoutes'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {

const [sidebarOpen, setSidebarOpen] = useState(false)

 

return (
<div className="min-h-screen bg-gray-50">
  <ToastContainer />
  
  {/* Navbar (Top) */}
  <Navbar onMenuClick={() => setSidebarOpen(true)} />

  {/* Main Layout */}
  <div className="flex">

    {/* Sidebar (Left) */}
    <Sidebar 
      isOpen={sidebarOpen} 
      onClose={() => setSidebarOpen(false)} 
    />

    {/* Routes / Pages (Right Content) */}
    <div className="flex-1 mt-16 p-6 md:p-10 md:ml-64 transition-all duration-300">
      <AppRoutes />
    </div>

  </div>
</div>

)
}

export default App
