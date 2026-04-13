import { useState, useEffect } from "react"
import { FaLaptopCode, FaCheckDouble, FaHourglassHalf, FaSearch, FaEye, FaSpinner } from "react-icons/fa"
import api from "../../services/api"

export default function Assessments() {
  const [assessments, setAssessments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadAssessments() {
       try {
          const res = await api.get('/recruiter/assessments')
          if (res.data && res.data.length > 0) {
             setAssessments(res.data)
          } else {
             // Fallback if db is completely empty
             setAssessments([
               { id: 1, name: "React Architecture & Hooks", candidate: "John Doe", date: "Oct 24, 2026", status: "Completed", score: 94 },
               { id: 2, name: "Python Data Structures", candidate: "Sarah Johnson", date: "Oct 23, 2026", status: "Completed", score: 88 }
             ])
          }
       } catch (e) {
          console.error("Failed to load assessments", e)
       } finally {
          setLoading(false)
       }
    }
    loadAssessments()
  }, [])

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 text-white rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/30">
            <FaLaptopCode />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Assessment Hub</h1>
            <p className="text-gray-500 mt-1 text-sm">Review proctored evaluations and candidate technical submissions.</p>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <FaSearch />
          </div>
          <input 
            type="text" 
            placeholder="Search assessments..." 
            className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-colors shadow-inner w-64"
          />
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 min-h-[400px]">
        {loading ? (
            <div className="w-full h-full flex items-center justify-center pt-20">
               <FaSpinner className="animate-spin text-4xl text-indigo-500" />
            </div>
        ) : (
        <div className="grid gap-4">
          {assessments.map((item) => (
            <div 
              key={item.id} 
              className="group flex flex-col md:flex-row md:items-center justify-between p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-4 md:mb-0">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shrink-0 ${item.status === 'Completed' ? 'bg-emerald-50 text-emerald-500' : 'bg-amber-50 text-amber-500'}`}>
                  {item.status === 'Completed' ? <FaCheckDouble /> : <FaHourglassHalf />}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg mb-1">{item.name}</h3>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">{item.candidate}</span>
                    <span>• {item.date}</span>
                    <span className={`flex items-center gap-1 ${item.status === 'Completed' ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-6 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
                {item.score !== null ? (
                  <div className="text-right">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Final Score</p>
                    <div className="inline-flex items-center justify-center px-4 py-1.5 bg-gradient-to-br from-indigo-50 to-blue-50 text-indigo-700 font-bold text-lg rounded-xl border border-indigo-100 shadow-inner">
                      {item.score}%
                    </div>
                  </div>
                ) : (
                  <div className="text-right">
                     <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Final Score</p>
                     <p className="text-gray-400 font-medium px-4 py-1.5">Pending</p>
                  </div>
                )}
                
                <button className="flex items-center gap-2 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600 text-gray-600 bg-gray-50 hover:bg-indigo-50 px-4 py-2 rounded-xl text-sm font-bold transition-colors">
                  <FaEye /> View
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
