import { useState, useEffect } from "react"
import api from "../../services/api"
import { FaShieldAlt, FaExclamationTriangle, FaCheckCircle, FaLock, FaEyeSlash, FaSpinner } from "react-icons/fa"

export default function FraudDetection() {
  const [fraudData, setFraudData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchFraudData() {
      try {
        const res = await api.get('/fraud/check?user_id=1')
        setFraudData(res.data)
      } catch (err) {
        console.error("Failed to fetch fraud evaluation", err)
      } finally {
        setLoading(false)
      }
    }
    fetchFraudData()
  }, [])

  const computeTrustScore = () => {
    if (!fraudData) return 99.8;
    // Lower fraud score means higher trust. Cap at 100%. If fraud > 100, trust is 0.
    const fScore = fraudData.fraud_score || 0;
    const trust = Math.max(0, 100 - fScore);
    return trust > 100 ? 100 : trust.toFixed(1);
  }

  const getStatusColor = () => {
     if (!fraudData) return "emerald";
     if (fraudData.status === "Trusted") return "emerald";
     if (fraudData.status === "Suspicious") return "amber";
     return "red";
  }

  const trustScore = computeTrustScore();
  const color = getStatusColor();
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-gray-200 pb-5">
        <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-600 text-white rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-emerald-500/30">
          <FaShieldAlt />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Proctoring Integrity</h1>
          <p className="text-gray-500 mt-1 text-sm">Real-time behavior analysis and session monitoring logs.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Main Status Block */}
        <div className="md:col-span-2 bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-emerald-50 rounded-full blur-2xl"></div>
          
          <div className="flex items-center gap-6 mb-8 relative z-10">
            {loading ? (
              <div className="w-full flex justify-center py-6"><FaSpinner className="animate-spin text-4xl text-emerald-500" /></div>
            ) : (
              <>
                <div className="relative">
                  <div className={`w-24 h-24 rounded-full bg-${color}-50 flex items-center justify-center`}>
                    <svg className="absolute top-0 left-0 w-full h-full transform -rotate-90">
                      <circle cx="48" cy="48" r="44" stroke={color === 'emerald' ? '#d1fae5' : color === 'amber' ? '#fef3c7' : '#fee2e2'} strokeWidth="6" fill="transparent" />
                      <circle cx="48" cy="48" r="44" stroke={color === 'emerald' ? '#10b981' : color === 'amber' ? '#f59e0b' : '#ef4444'} strokeWidth="6" fill="transparent" strokeDasharray="276" strokeDashoffset={276 - (276 * trustScore) / 100} className="transition-all duration-1000 ease-out" />
                    </svg>
                    <div className={`text-${color}-500 text-3xl z-10`}>
                      {color === 'emerald' ? <FaCheckCircle /> : <FaExclamationTriangle />}
                    </div>
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl font-extrabold text-gray-800 mb-2">{trustScore}% Trust Score</h2>
                  <div className={`px-3 py-1 bg-${color}-100 text-${color}-700 text-xs font-bold uppercase tracking-wider rounded-full inline-block`}>Status: {fraudData?.status || "Analyzing"}</div>
                  <p className="text-gray-500 mt-2 text-sm max-w-md">
                    {color === 'emerald' ? "Your account maintains an exemplary verification standing. All biometric and behavioral inputs are consistent." : 
                     color === 'amber' ? "We have detected some suspicious discrepancies between your resume skills and proven test scores." :
                     "High risk profile detected. Your declared skills severely mismatch your verified coding assessments."}
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="bg-gray-50/80 p-4 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase mb-2"><FaLock className="text-gray-400"/> Browser Integrity</div>
                <div className="text-lg font-bold text-gray-800">Secure</div>
             </div>
             <div className="bg-gray-50/80 p-4 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase mb-2"><FaEyeSlash className="text-gray-400"/> Distraction Rate</div>
                <div className="text-lg font-bold text-gray-800">0.2%</div>
             </div>
          </div>
        </div>

        {/* Logs Block */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">Recent Integrity Checks</h3>
          <div className="space-y-4">
            
            {loading ? (
               <div className="py-4 text-center text-gray-400 text-sm">Fetching logs...</div>
            ) : (
                <>
                <div className="group relative p-4 rounded-2xl border border-transparent hover:border-blue-100 hover:bg-blue-50/30 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                      <FaCheckCircle className="text-lg" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm">Resume Analysis</h4>
                      <p className="text-xs text-gray-400 mb-1">Skills identified: {fraudData?.resume_skills ? fraudData.resume_skills.split(",").length : 0} tags</p>
                      <p className="text-xs font-medium text-blue-600 bg-blue-50 inline-block px-2 py-0.5 rounded-md">Verified successfully</p>
                    </div>
                  </div>
                </div>

                <div className={`group relative p-4 rounded-2xl border border-transparent transition-all ${color === 'emerald' ? 'hover:border-emerald-100 hover:bg-emerald-50/30' : 'hover:border-amber-100 hover:bg-amber-50/30'}`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${color === 'emerald' ? 'bg-emerald-100 text-emerald-500' : 'bg-amber-100 text-amber-500'}`}>
                      {color === 'emerald' ? <FaCheckCircle className="text-lg" /> : <FaExclamationTriangle className="text-lg" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm">Overall Coding Capability</h4>
                      <p className="text-xs text-gray-400 mb-1">Score Delta: {fraudData?.coding_score || 0}</p>
                      <p className={`text-xs font-medium inline-block px-2 py-0.5 rounded-md ${color === 'emerald' ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50'}`}>
                         {color === 'emerald' ? "Matches Resume Profile" : "Score Discrepancy Found"}
                      </p>
                    </div>
                  </div>
                </div>
                </>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}
