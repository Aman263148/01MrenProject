
import { useAuthStore } from '../Store/useAuthStore'
import logoImage from './../assets/Logo.png'
import { Link } from 'react-router-dom'
import { LogOutIcon, Settings, User } from 'lucide-react'

const Navbar = () => {
  const { LogOut, authUser } = useAuthStore()
  const handleLogout = (e) => {
    e.preventDefault()
    LogOut()

  }
  return (
    <div className="w-full  bg-gray-900 border-b border-white/10 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between">

        {/* Logo Section */}
        <Link
          className="flex items-center gap-2 cursor-pointer"
          to={'/'}
        >
          <img
            src={logoImage}
            alt="Logo"
            className="h-9 w-auto object-contain"
          />
          <span className="hidden sm:block text-white font-semibold text-lg">
            Aman Gupta
          </span>
        </Link>

        {/* Right Side Links */}
        {authUser ? (
          <div className="flex items-center justify-between gap-4">

  {/* Left: Profile & Logout */}
  <div className="flex items-center gap-3 sm:gap-6">

    {/* Profile */}
    <Link
  to="/profile"
  className="
    group
    flex items-center gap-2
    px-3 py-2 rounded-lg
    text-gray-300 text-sm font-medium
    hover:text-indigo-400
    hover:bg-white/5
    transition-all duration-300
    focus:outline-none focus:ring-2 focus:ring-indigo-500
  "
>
  {/* Avatar / Icon */}
  {authUser.profile ? (
    <img
      src={authUser.profile}
      alt="Profile"
      className="
        w-7 h-7
        rounded-full object-cover
        border border-white/20
        group-hover:border-indigo-400/60
        transition
      "
    />
  ) : (
    <User className="size-5 text-gray-400 group-hover:text-indigo-400 transition" />
  )}

  {/* Text */}
  <span className="hidden sm:inline">
    Profile
  </span>
</Link>


    {/* Logout */}
    <button
      onClick={handleLogout}
      className="
        flex items-center gap-2
        px-3 py-2 rounded-lg
        text-gray-300 text-sm font-medium
        hover:text-red-400
        hover:bg-red-500/10
        transition-all duration-300
        focus:outline-none focus:ring-2 focus:ring-red-500
        cursor-pointer
      "
    >
      <LogOutIcon className="size-5" />
      <span className="hidden sm:inline">Logout</span>
    </button>

  </div>

  {/* Right: Settings */}
  <div className="flex items-center">
    <Link
      to="/settings"
      className="
        flex items-center gap-2
        px-3 py-2 rounded-lg
        text-gray-300 text-sm font-medium
        hover:text-indigo-400
        hover:bg-white/5
        transition-all duration-300
        focus:outline-none focus:ring-2 focus:ring-indigo-500
      "
    >
      <Settings className="w-4 h-4" />
      <span className="hidden sm:inline">Settings</span>
    </Link>
  </div>

</div>

        ) : (
          <div className="flex items-center">
            <Link
              to="/settings"
              className="
      flex items-center gap-2
      px-3 py-2 rounded-lg
      text-gray-300 text-sm font-medium
      hover:text-indigo-400
      hover:bg-white/5
      transition-all duration-300
      focus:outline-none focus:ring-2 focus:ring-indigo-500
    "
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </Link>
          </div>
        )}
      </div>
    </div>

  )
}

export default Navbar