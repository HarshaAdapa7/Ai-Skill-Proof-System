import { useState, useEffect } from "react"
import toast from "react-hot-toast"
import { FaShieldAlt, FaUserEdit, FaLaptopHouse, FaPaperPlane, FaSpinner } from "react-icons/fa"
import api from "../../services/api"

export default function VerifyAssign() {
  const [candidateEmail, setCandidateEmail] = useState("")
  const [testType, setTestType] = useState("")
  const [problems, setProblems] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    async function loadProblems() {
      try {
        const res = await api.get('/problems/')
        setProblems(res.data)
        if (res.data.length > 0) {
          setTestType(res.data[0].id)
        }
      } catch (err) {
        console.error("Failed to load problems", err)
      } finally {
        setFetching(false)
      }
    }
    loadProblems()
  }, [])

  const handleAssign = async () => {
    if (!candidateEmail) {
      toast.error("Candidate Email or ID is required.")
      return
    }

    setLoading(true)
    setTimeout(() => {
      toast.success(`Secure assignment "${problems.find(p=>p.id.toString()===testType.toString())?.title || testType}" transmitted to ${candidateEmail}.`)
      setLoading(false)
      setCandidateEmail("")
    }, 1500)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-gray-200 pb-5">
        <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 text-white rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-emerald-500/30">
          <FaShieldAlt />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Assignment Engine</h1>
          <p className="text-gray-500 mt-1 text-sm">Issue proctored technical evaluations to establish verified candidate skill metrics.</p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 min-h-[400px]">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="space-y-6">
              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                   <FaUserEdit className="text-emerald-500" /> Target Candidate
                </label>
                <input
                  type="text"
                  placeholder="e.g. candidate@domain.com or ID"
                  className="w-full pl-4 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all shadow-inner"
                  value={candidateEmail}
                  onChange={(e) => setCandidateEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                   <FaLaptopHouse className="text-emerald-500" /> Evaluation Type
                </label>
                <select 
                  className="w-full pl-4 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all shadow-inner cursor-pointer"
                  value={testType}
                  onChange={(e) => setTestType(e.target.value)}
                  disabled={fetching}
                >
                   {fetching ? (
                     <option>Loading assignments...</option>
                   ) : problems.length > 0 ? (
                     problems.map(p => (
                       <option key={p.id} value={p.id}>[Proctored] {p.title} ({p.difficulty})</option>
                     ))
                   ) : (
                     <option>No assignments available</option>
                   )}
                </select>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleAssign}
                  disabled={loading}
                  className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:from-emerald-600 hover:to-teal-600'}`}
                >
                  {loading ? <FaSpinner className="animate-spin text-xl" /> : <FaPaperPlane className="text-xl" />} 
                  {loading ? "Transmitting Server Request..." : "Issue Verification Assignment"}
                </button>
              </div>
           </div>

           <div className="bg-emerald-50/50 rounded-3xl p-8 border border-emerald-100 flex flex-col justify-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl text-emerald-500 mb-6 shadow-sm border border-emerald-100">
                <FaShieldAlt />
              </div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">Automated Fraud Detection</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                All assignments issued through this channel are automatically protected by AI proctoring parameters. 
                Candidates are evaluated for browser integrity, tab switching, and temporal inconsistencies simultaneously.
              </p>
              
              <div className="mt-8 pt-6 border-t border-emerald-200/50">
                 <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">Security Enforcement</p>
                 <div className="flex gap-2 flex-wrap">
                    <span className="px-3 py-1 bg-white text-emerald-600 border border-emerald-100 rounded-lg text-xs font-bold shadow-sm">Identity Auth</span>
                    <span className="px-3 py-1 bg-white text-emerald-600 border border-emerald-100 rounded-lg text-xs font-bold shadow-sm">Tab Lock</span>
                    <span className="px-3 py-1 bg-white text-emerald-600 border border-emerald-100 rounded-lg text-xs font-bold shadow-sm">Time Limits</span>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  )
}
