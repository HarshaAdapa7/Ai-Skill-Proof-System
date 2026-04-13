import { useState } from "react"
import API from "../../services/api"
import toast from "react-hot-toast"
import { FaSearchDollar, FaUserTie, FaEnvelopeOpenText, FaSpinner, FaCoins } from "react-icons/fa"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { pageAnimation } from "../../components/animations/pageTransition"

export default function Offer() {
  const [skills, setSkills] = useState("")
  const [lpa, setLpa] = useState("")
  const [loading, setLoading] = useState(false)
  const [candidates, setCandidates] = useState([])
  const [hasSearched, setHasSearched] = useState(false)
  const navigate = useNavigate()

  const handleSearch = async () => {
    if (!skills || !lpa) {
      toast.error("Please enter both skills and required LPA.")
      return
    }

    setLoading(true)
    setHasSearched(true)
    
    try {
      const res = await API.get(`/hiring/recommend`, { 
         params: { skills: skills, lpa: parseInt(lpa) } 
      })
      const resultData = res.data.candidates ? res.data.candidates : (Array.isArray(res.data) ? res.data : [])
      setCandidates(resultData)
      if (resultData.length === 0) toast("No exact matches found. Try broadening criteria.", { icon: "ℹ️" })
    } catch {
      toast.error("Recommendation engine failed to fetch data.")
      setCandidates([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div 
      variants={pageAnimation} 
      initial="hidden" 
      animate="show" 
      className="max-w-6xl mx-auto space-y-8 pb-10"
    >
      
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-gray-200 pb-5">
        <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 text-white rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-pink-500/30">
          <FaEnvelopeOpenText />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Candidate Recommendations & Offers</h1>
          <p className="text-gray-500 mt-1 text-sm">Discover verified talent matching your technical constraints and issue precise offer letters.</p>
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="col-span-1 md:col-span-6">
            <label className="text-sm font-bold text-gray-700 block mb-2">Required Skills (Comma separated)</label>
            <input
              type="text"
              placeholder="e.g. React, Python, AWS"
              className="w-full pl-4 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all shadow-inner"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
          </div>
          <div className="col-span-1 md:col-span-3">
            <label className="text-sm font-bold text-gray-700 block mb-2">Max Expected Package (LPA)</label>
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                 <FaCoins />
               </div>
               <input
                 type="number"
                 placeholder="e.g. 15"
                 className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all shadow-inner"
                 value={lpa}
                 onChange={(e) => setLpa(e.target.value)}
               />
            </div>
          </div>
          <div className="col-span-1 md:col-span-3">
            <button
              onClick={handleSearch}
              disabled={loading}
              className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-600 to-rose-600 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-pink-500/30 hover:-translate-y-0.5 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:from-pink-700 hover:to-rose-700'}`}
            >
              {loading ? <FaSpinner className="animate-spin text-xl" /> : <FaSearchDollar className="text-xl" />} 
              {loading ? "Discovering..." : "Find Talent"}
            </button>
          </div>
        </div>
      </div>

      {/* Results View */}
      {hasSearched && !loading && candidates.length === 0 && (
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-12 shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 text-4xl mb-4">
               <FaUserTie />
            </div>
            <h3 className="font-bold text-gray-800 text-xl mb-2">No Candidates Match Your Filters</h3>
            <p className="text-gray-500 text-sm max-w-md">Try adjusting the technical skill requirements or increasing the maximum compensation limit to view more results.</p>
          </div>
      )}

      {loading && (
          <div className="flex flex-col items-center pt-10">
             <FaSpinner className="animate-spin text-pink-500 text-4xl mb-4" />
             <p className="font-bold text-gray-600 animate-pulse">Running advanced matchmaking...</p>
          </div>
      )}

      {candidates.length > 0 && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-[fade-in_0.4s_ease-out]">
             {candidates.map((candidate, idx) => (
                <div key={idx} className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:border-pink-200 transition-all hover:-translate-y-1 hover:shadow-xl group relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-24 h-24 bg-pink-50 rounded-bl-full -z-10 group-hover:bg-pink-100 transition-colors"></div>
                   
                   <div className="flex justify-between items-start mb-4">
                      <img src={`https://ui-avatars.com/api/?name=${candidate.name || 'User'}&background=fce7f3&color=be185d`} alt="Candidate" className="w-14 h-14 rounded-full border-2 border-white shadow-sm" />
                      <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                         {candidate.match_score || 95}% Match
                      </div>
                   </div>

                   <h3 className="font-bold text-gray-800 text-lg">{candidate.name || `Candidate #${candidate.user_id}`}</h3>
                   <p className="text-sm text-gray-500 mb-4 flex items-center gap-1"><FaCoins className="text-gray-400"/> Expected: <span className="font-bold text-gray-700">{candidate.expected_lpa || '--'} LPA</span></p>

                   <div className="flex flex-wrap gap-2 mb-6">
                      {(candidate.skills || ['React', 'Node']).map((s, i) => (
                         <span key={i} className="text-xs font-bold text-pink-700 bg-pink-50 px-2.5 py-1 rounded-md border border-pink-100">
                            {s}
                         </span>
                      ))}
                   </div>

                   <button 
                     onClick={() => navigate('/send-offer', { state: { email: candidate.email } })}
                     className="w-full py-2.5 bg-gray-50 hover:bg-pink-50 text-gray-700 hover:text-pink-700 border border-gray-200 hover:border-pink-200 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2"
                   >
                      <FaEnvelopeOpenText /> Issue Digital Offer
                   </button>
                </div>
             ))}
          </div>
      )}
    </motion.div>
  )
}
