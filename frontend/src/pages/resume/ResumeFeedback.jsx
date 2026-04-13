import { useState } from "react"
import API from "../../services/api"
import toast from "react-hot-toast"
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts"
import { FaChartLine, FaMagic, FaSpinner } from "react-icons/fa"
import { motion } from "framer-motion"
import { pageAnimation } from "../../components/animations/pageTransition"

export default function ResumeFeedback() {
  const [skills, setSkills] = useState([])
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [analyzed, setAnalyzed] = useState(false)

  const loadFeedback = async () => {
    setLoading(true)
    try {
      const res = await API.get("/resume/feedback?user_id=1")
      setSkills(res.data.skills)
      setSuggestions(res.data.suggestions)
      setAnalyzed(true)
      toast.success("Feedback generated successfully!")
    } catch {
      toast.error("Failed to load feedback from AI.")
    } finally {
      setLoading(false)
    }
  }

  const chartData = skills.map(skill => ({
    skill: skill,
    value: Math.floor(Math.random() * 40) + 60 // Mocking some random values between 60-100
  }))

  return (
    <motion.div 
      variants={pageAnimation} 
      initial="hidden" 
      animate="show" 
      className="max-w-5xl mx-auto space-y-6 pb-10"
    >
      
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-gray-200 pb-5">
        <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-2xl shadow-sm">
          <FaChartLine />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Resume Skill Analysis</h1>
          <p className="text-gray-500 mt-1 text-sm">Visualize your technical competencies and get actionable AI recommendations.</p>
        </div>
      </div>

      <div className="flex justify-between items-center bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-glass border border-gray-100">
        <p className="text-gray-600 font-medium">Ready to see how your resume stacks up?</p>
        <button
          onClick={loadFeedback}
          disabled={loading}
          className={`flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-indigo-700'}`}
        >
           {loading ? <FaSpinner className="animate-spin" /> : <FaMagic />}
           {analyzed ? "Re-Analyze Profile" : "Generate Deep Analysis"}
        </button>
      </div>

      {analyzed && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          
          {/* Skill Chart */}
          <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-glass border border-gray-100 flex flex-col items-center">
            <h2 className="text-lg font-bold text-gray-800 tracking-tight mb-6 self-start w-full border-b border-gray-100 pb-2">
              Skill Proficiency Radar
            </h2>
            <div className="w-full h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: '#4b5563', fontSize: 12, fontWeight: 600 }} />
                  <Radar name="Proficiency" dataKey="value" stroke="#6366f1" fill="#818cf8" fillOpacity={0.6} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-glass border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 tracking-tight mb-6 border-b border-gray-100 pb-2">
               AI Recommendations
            </h2>
            <div className="space-y-4">
              {suggestions.map((s, i) => (
                <div key={i} className="flex gap-4 items-start bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-sm font-medium text-gray-700 leading-relaxed">
                    {s}
                  </p>
                </div>
              ))}
              {suggestions.length === 0 && (
                <p className="text-gray-500 italic text-center py-10">No specific improvements detected.</p>
              )}
            </div>
          </div>

        </div>
      )}

    </motion.div>
  )
}