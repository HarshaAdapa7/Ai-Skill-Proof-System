import { useEffect, useState } from "react"
import API from "../../services/api"
import toast from "react-hot-toast"
import { FaTrophy, FaMedal, FaStar } from "react-icons/fa"

export default function Leaderboard(){
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        const res = await API.get("/scores/leaderboard")
        setUsers(res.data)
      } catch {
        toast.error("Failed to load leaderboard")
      } finally {
        setLoading(false)
      }
    }
    loadLeaderboard()
  }, [])

  const getRankBadge = (index) => {
    if (index === 0) return <FaTrophy className="text-yellow-400 text-2xl drop-shadow-md" />
    if (index === 1) return <FaMedal className="text-gray-300 text-2xl drop-shadow-md" />
    if (index === 2) return <FaMedal className="text-amber-600 text-2xl drop-shadow-md" />
    return <span className="font-bold text-gray-400 text-lg">#{index + 1}</span>
  }

  return(
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      
      {/* Header section with glass styling */}
      <div className="flex items-center gap-4 border-b border-gray-200 pb-5">
        <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-amber-600 text-white rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-amber-500/30">
          <FaStar />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Global Leaderboard</h1>
          <p className="text-gray-500 mt-1 text-sm">Top verified talent across all skill domains.</p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 min-h-[400px]">
        
        {loading ? (
          <div className="flex justify-center items-center h-48 space-x-2 animate-pulse text-brandPrimary">
            <div className="w-3 h-3 bg-brandPrimary rounded-full"></div>
            <div className="w-3 h-3 bg-brandPrimary rounded-full delay-75"></div>
            <div className="w-3 h-3 bg-brandPrimary rounded-full delay-150"></div>
          </div>
        ) : users.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-gray-400">
            <FaTrophy className="text-4xl mb-3 opacity-20" />
            <p>No ranking data available yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            
            {/* Headers */}
            <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <div className="col-span-2 text-center">Rank</div>
              <div className="col-span-8">Candidate Profile</div>
              <div className="col-span-2 text-right">Skill Score</div>
            </div>

            {/* List */}
            <div className="space-y-3">
              {users.map((u, i) => (
                <div 
                  key={i} 
                  className={`grid grid-cols-12 gap-4 items-center p-4 rounded-2xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${i < 3 ? 'bg-gradient-to-r from-gray-50 to-white border border-gray-100/80 shadow-sm' : 'bg-white border border-transparent hover:border-gray-100'}`}
                >
                  <div className="col-span-2 flex justify-center items-center">
                    {getRankBadge(i)}
                  </div>
                  
                  <div className="col-span-8 flex items-center gap-4">
                    <img 
                      src={`https://ui-avatars.com/api/?name=${u.user_id}&background=${i % 2 === 0 ? 'eff6ff' : 'f0fdf4'}&color=${i % 2 === 0 ? '2563eb' : '16a34a'}`} 
                      alt="Avatar" 
                      className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
                    />
                    <div>
                      <h3 className="font-bold text-gray-800">{u.user_id}</h3>
                      <p className="text-xs text-gray-400">Verified Professional</p>
                    </div>
                  </div>

                  <div className="col-span-2 text-right">
                    <div className="inline-flex items-center justify-center px-4 py-2 bg-gradient-to-br from-indigo-50 to-purple-50 text-indigo-700 font-bold rounded-xl border border-indigo-100/50 shadow-inner">
                      {Math.round(u.score)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}