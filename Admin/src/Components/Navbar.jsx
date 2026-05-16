import React from 'react'
import { User, Bell, Search, Menu } from 'lucide-react'
import logo from '../assets/logo.png'

const Navbar = ({ onMenuClick }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-md border-b border-gray-200 z-50 flex items-center justify-between px-4 md:px-6">

      <div className="flex items-center gap-3">

        {/* Hamburger — sirf mobile pe */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Menu size={22} />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="FoodDash Logo"
            className="w-18 h-18 object-contain rounded-lg"
          />
          <div className="flex flex-col">
            <h1 className="text-lg font-bold text-gray-800 leading-none">Food-Dash</h1>
            <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest">Admin Panel</span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-full w-96 border border-transparent focus-within:border-orange-300 focus-within:bg-white transition-all">
        <Search size={19} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search for orders..."
          className="bg-transparent border-none outline-none ml-2 w-full text-sm text-gray-700"
        />
      </div>

      {/* Bell + User */}
      <div className="flex items-center gap-3">
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">John Doe</p>
            <p className="text-[11px] text-gray-500 font-medium">Store Manager</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-orange-100 border-2 border-orange-500 flex items-center justify-center text-orange-600 cursor-pointer hover:scale-105 transition-transform">
            <User size={22} />
          </div>
        </div>
      </div>

    </nav>
  )
}

export default Navbar