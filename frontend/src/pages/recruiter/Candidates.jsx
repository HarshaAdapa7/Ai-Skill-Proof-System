import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { FaUserGraduate, FaSearch, FaEnvelope } from "react-icons/fa"
import api from "../../services/api"

export default function Candidates() {
  const navigate = useNavigate()
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadCandidates() {
      try {
        // Updated endpoint to match backend router
        const res = await api.get("/recruiter/top-candidates?skills=python")
        setCandidates(res.data)
      } catch {
        setError("Failed to load candidates. Server might be resetting.")
      } finally {
        setLoading(false)
      }
    }
    loadCandidates()
  }, [])

  return (
    <div className="space-y-6 pb-10 max-w-5xl mx-auto">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Candidate Pipeline</h1>
          <p className="text-gray-500 mt-1">Review and manage matched candidates based on skills.</p>
        </div>
        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search candidates..." 
            className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm shadow-sm focus:ring-2 focus:ring-brandPrimary/50 outline-none w-64"
          />
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-glass border border-gray-100 overflow-hidden min-h-[400px] relative">
        {loading && (
           <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm z-10">
             <div className="w-8 h-8 border-4 border-brandPrimary border-t-transparent rounded-full animate-spin"></div>
           </div>
        )}
        
        {error && (
          <div className="p-8 text-center text-red-500 font-medium">
            {error}
          </div>
        )}

        {!loading && !error && candidates.length === 0 && (
          <div className="p-16 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-blue-50 text-blue-300 rounded-full flex items-center justify-center text-2xl mb-4">
              <FaUserGraduate />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">No candidates found</h3>
            <p className="text-gray-500 text-sm mt-1 max-w-sm">No users currently match your required skillset in the database.</p>
          </div>
        )}

        {!loading && candidates.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
            {candidates.map((c, i) => (
              <div key={i} className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow hover:border-brandPrimary/30 bg-gray-50/50 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-tr from-brandSidebar to-blue-700 rounded-full flex justify-center items-center text-white text-xl font-bold shadow-sm">
                    {c.user_id.toString().charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{c.name || `Candidate #${c.user_id}`}</h3>
                    <p className="text-sm text-gray-500 font-medium text-brandPrimary border border-blue-100 bg-blue-50 rounded px-2 py-0.5 inline-block mt-1">
                      Score: {c.final_score || c.skill_score || 0}%
                    </p>
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                  <span className="text-xs text-gray-500">Matched via AI Engine</span>
                  <button onClick={() => navigate('/send-offer')} className="flex items-center gap-2 text-sm bg-white border border-gray-200 shadow-sm hover:bg-gray-50 px-3 py-1.5 rounded transition-colors text-brandTextDark font-medium">
                    <FaEnvelope className="text-gray-400" /> Send Offer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}