import { FaTools } from "react-icons/fa"
import { useLocation } from "react-router-dom"

export default function PlaceholderPage() {
  const location = useLocation()
  
  // Create a nice readable title from the path
  const pathName = location.pathname.split('/').pop() || 'Feature'
  const title = pathName.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] w-full text-center">
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-glass border border-white/50 p-12 max-w-lg w-full flex flex-col items-center">
        <div className="w-20 h-20 bg-brandBgLight rounded-full flex items-center justify-center text-4xl mb-6 shadow-inset">
          <FaTools className="text-brandPrimary text-3xl opacity-50" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight mb-3">
          {title}
        </h1>
        <p className="text-gray-500 max-w-sm mx-auto leading-relaxed">
          We're actively building this feature. It will seamlessly integrate advanced AI profiling when finalized. Stay tuned!
        </p>
        <button 
          onClick={() => window.history.back()}
          className="mt-8 px-6 py-2.5 bg-brandPrimary text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Go Back
        </button>
      </div>
    </div>
  )
}
