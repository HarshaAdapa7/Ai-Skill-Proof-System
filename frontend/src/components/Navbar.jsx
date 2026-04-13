import { useState, useRef, useEffect } from "react"
import { FaBell, FaSearch, FaEnvelope, FaCog, FaSignOutAlt, FaUserCircle, FaTimes, FaShieldAlt } from "react-icons/fa"
import { motion, AnimatePresence } from "framer-motion"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

export default function Navbar() {
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const navigate = useNavigate()

  // Click outside listener for dropdowns
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  const userName = localStorage.getItem("name") || "Admin User"
  const userEmail = localStorage.getItem("email") || "admin@platform.com"

  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false)
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.clear()
    navigate('/login')
  }

  const openSettings = () => {
    setShowSettingsModal(true)
    setShowProfile(false)
  }

  return (
    <>
      <div className="h-20 flex items-center justify-between px-8 bg-transparent relative z-40">
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/50 transition-all duration-300">
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-b-[10px] border-b-white border-r-[6px] border-r-transparent animate-pulse group-hover:scale-110 transition-transform"></div>
            </div>
            <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-600 tracking-tight">
              AI Skill Proof System
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-8">
          
          {/* Search Bar */}
          <div className="relative hidden md:block group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400 group-focus-within:text-brandPrimary transition-colors" />
            </div>
            <input 
              type="text" 
              placeholder="Search platform..." 
              className="pl-10 pr-4 py-2.5 bg-gray-50 hover:bg-white border border-gray-200 hover:border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brandPrimary/50 focus:bg-white focus:border-brandPrimary/30 transition-all shadow-inner w-64 focus:w-72"
            />
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-5 text-gray-500">
            
            {/* Notifications Dropdown */}
            <div className="relative" ref={notifRef}>
              <motion.button 
                whileHover={{ scale: 1.1 }} 
                whileTap={{ scale: 0.95 }} 
                onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
                className="relative hover:text-brandPrimary transition-colors pt-1"
              >
                <FaBell className="text-xl drop-shadow-sm" />
                <span className="absolute -top-0 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
              </motion.button>
              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-3 w-80 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 origin-top-right"
                  >
                    <div className="flex justify-between items-center p-4 border-b border-gray-50 bg-gray-50/50">
                      <h3 className="font-bold text-gray-700 text-sm">Notifications</h3>
                      <span className="text-xs font-bold text-brandPrimary bg-blue-50 px-2 py-0.5 rounded-md">1 New</span>
                    </div>
                    <div className="p-2 max-h-64 overflow-y-auto custom-scrollbar">
                      <div className="p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors flex gap-3">
                         <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                           <FaBell size={12} />
                         </div>
                         <div>
                            <p className="text-sm text-gray-800 font-medium">System Update</p>
                            <p className="text-xs text-gray-500 mt-0.5">Your AI Interview has been successfully generated and is ready.</p>
                         </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.1 }} 
              whileTap={{ scale: 0.95 }} 
              onClick={() => toast("Inbox feature is currently under active deployment.", { icon: "📨" })}
              className="hover:text-brandPrimary transition-colors pt-1 hidden md:block"
            >
              <FaEnvelope className="text-xl drop-shadow-sm" />
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 15 }} 
              whileTap={{ scale: 0.95 }} 
              onClick={openSettings}
              className="hover:text-brandPrimary transition-colors pt-1 hidden md:block"
            >
              <FaCog className="text-xl drop-shadow-sm" />
            </motion.button>
            
            <div className="h-8 w-px bg-gray-200 mx-1 hidden md:block"></div>

            {/* Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <motion.button 
                whileHover={{ scale: 1.05 }} 
                onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
                className="flex items-center gap-2 group"
              >
                <img
                  src="https://i.pravatar.cc/100?img=12"
                  alt="Profile"
                  className="w-10 h-10 rounded-full border-2 border-transparent group-hover:border-brandPrimary shadow-sm transition-all"
                />
              </motion.button>
              <AnimatePresence>
                {showProfile && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 origin-top-right py-2"
                  >
                    <div className="px-4 py-3 border-b border-gray-50 mb-2">
                       <p className="text-sm font-bold text-gray-800">{userName}</p>
                       <p className="text-xs text-gray-500">{userEmail}</p>
                    </div>
                    <button onClick={openSettings} className="w-full text-left px-4 py-2.5 hover:bg-gray-50 text-sm text-gray-700 font-medium transition-colors flex items-center gap-3">
                       <FaUserCircle className="text-gray-400" /> Account Settings
                    </button>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 hover:bg-red-50 text-sm text-red-600 font-medium transition-colors flex items-center gap-3 mt-1">
                       <FaSignOutAlt className="text-red-400" /> Logout Securely
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
          </div>

        </div>

      </div>

      {/* Settings Modal Overlay */}
      <AnimatePresence>
        {showSettingsModal && (
          <>
             <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowSettingsModal(false)}
                className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[100]"
             ></motion.div>
             <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-3xl shadow-2xl z-[101] overflow-hidden border border-gray-100"
             >
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brandPrimary text-white flex items-center justify-center text-xl shadow-sm">
                       <FaCog />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">Platform Settings</h2>
                      <p className="text-xs text-gray-500">Manage your global platform preferences.</p>
                    </div>
                  </div>
                  <button onClick={() => setShowSettingsModal(false)} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-full transition-colors">
                     <FaTimes />
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="p-4 border border-gray-200 rounded-2xl hover:border-brandPrimary/50 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3 mb-3">
                           <FaUserCircle className="text-2xl text-blue-500 group-hover:scale-110 transition-transform" />
                           <h3 className="font-bold text-gray-700">Account Details</h3>
                        </div>
                        <p className="text-xs text-gray-500">Update your email, password, and public display preferences.</p>
                     </div>
                     <div className="p-4 border border-gray-200 rounded-2xl hover:border-brandPrimary/50 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3 mb-3">
                           <FaShieldAlt className="text-2xl text-emerald-500 group-hover:scale-110 transition-transform" />
                           <h3 className="font-bold text-gray-700">Security Parameters</h3>
                        </div>
                        <p className="text-xs text-gray-500">Configure 2FA, session timeouts, and AI proctoring enforcement.</p>
                     </div>
                     <div className="p-4 border border-gray-200 rounded-2xl hover:border-brandPrimary/50 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3 mb-3">
                           <FaBell className="text-2xl text-amber-500 group-hover:scale-110 transition-transform" />
                           <h3 className="font-bold text-gray-700">Notification Alerts</h3>
                        </div>
                        <p className="text-xs text-gray-500">Select which system events trigger email or UI toast notifications.</p>
                     </div>
                  </div>
                </div>
                
                <div className="p-6 border-t border-gray-50 bg-gray-50/50 flex justify-end">
                  <button onClick={() => setShowSettingsModal(false)} className="px-6 py-2.5 bg-brandPrimary hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-colors text-sm">
                    Save Changes
                  </button>
                </div>
             </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}