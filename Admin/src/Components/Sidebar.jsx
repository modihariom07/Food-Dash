import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  PlusCircle,
  ListOrdered,
  ShoppingBag,
  Settings,
  LogOut
} from 'lucide-react'

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
    isActive
      ? 'bg-orange-600 text-white shadow-lg shadow-orange-200'
      : 'text-gray-600 hover:bg-gray-50'
  }`

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay — mobile pe bahar click karo toh band */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed left-0 top-0 md:top-16 bottom-0 w-64
        bg-white border-r border-gray-200
        py-6 px-4 flex flex-col justify-between
        z-50 transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0
      `}>

        {/* Navigation Links */}
        <div className="flex flex-col gap-2">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[2px] mb-4 px-4">
            Main Menu
          </p>

          <NavLink to="/" className={linkClass} onClick={onClose}>
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </NavLink>

          <NavLink to="/add" className={linkClass} onClick={onClose}>
            <PlusCircle size={20} />
            <span className="font-medium">Add Food Item</span>
          </NavLink>

          <NavLink to="/list" className={linkClass} onClick={onClose}>
            <ListOrdered size={20} />
            <span className="font-medium">Manage Menu</span>
          </NavLink>

          <NavLink to="/orders" className={linkClass} onClick={onClose}>
            <ShoppingBag size={20} />
            <span className="font-medium">Recent Orders</span>
          </NavLink>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col gap-2 pt-6 border-t border-gray-100">
          <button className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-all w-full text-left">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>

      </aside>
    </>
  )
}

export default Sidebar