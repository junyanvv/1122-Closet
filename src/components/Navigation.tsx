import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Shirt, 
  Sparkles, 
  ShoppingBag, 
  Users, 
  User,
  Settings
} from 'lucide-react'
import { useAppStore } from '../store'

const Navigation: React.FC = () => {
  const location = useLocation()
  const { currentUser, isLoggedIn } = useAppStore()

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/closet', label: 'My Closet', icon: Shirt },
    { path: '/stylist', label: 'AI Stylist', icon: Sparkles },
    { path: '/marketplace', label: 'Marketplace', icon: ShoppingBag },
    { path: '/community', label: 'Community', icon: Users }
  ]

  const isActive = (path: string) => {
    return location.pathname === path
  }

  return (
    <nav className="bg-white shadow-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-green-700 to-stone-700 text-white p-2 rounded-xl">
              <Shirt className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-green-800 to-stone-800 bg-clip-text text-transparent tracking-wide">
                Fitura
              </h1>
              <p className="text-xs md:text-sm text-gray-700 font-semibold italic underline decoration-green-500">Fit + Aura</p>
            </div>
          </Link>

          {/* 导航菜单 */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-green-700 to-stone-700 text-white shadow-lg'
                      : 'text-gray-700 hover:text-green-700 hover:bg-green-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* 用户信息 */}
          <div className="flex items-center gap-3">
            {isLoggedIn && currentUser ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-sm font-medium text-gray-800">{currentUser.name}</span>
                  <span className="text-xs text-gray-500">Carbon Saved {currentUser.stats.carbonSaved}kg</span>
                </div>
                <div className="relative">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-pink-200"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-200 flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* 移动端导航 */}
      <div className="md:hidden border-t border-gray-100">
        <div className="flex justify-around py-2">
          {navItems.map(item => {
            const Icon = item.icon
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                  isActive(item.path)
                    ? 'text-pink-600 bg-pink-50'
                    : 'text-gray-500 hover:text-pink-600'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default Navigation
