import { useState, useEffect } from 'react'
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip } from 'recharts'
import { FaChartPie, FaDownload, FaBrain, FaCrosshairs, FaSpinner } from 'react-icons/fa'
import { motion } from 'framer-motion'
import api from '../../services/api'

export default function SkillRadar() {
  const [data, setData] = useState([])
  const [topStrengths, setTopStrengths] = useState([])
  const [focusAreas, setFocusAreas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchRadar() {
      try {
        const res = await api.get('/scores/radar?user_id=1')
        const radarData = res.data
        setData(radarData)

        // Dynamically compute strengths and focus areas
        const sorted = [...radarData].sort((a, b) => b.current - a.current)
        setTopStrengths(sorted.slice(0, 3))
        setFocusAreas(sorted.slice(-2))

      } catch (error) {
        console.error("Failed to fetch radar stats:", error)
        // Fallback
        setData([
          { subject: 'Python Architecture', current: 90, target: 100, fullMark: 100 },
          { subject: 'React / Frontend', current: 85, target: 95, fullMark: 100 },
          { subject: 'System Design', current: 60, target: 85, fullMark: 100 }
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchRadar()
  }, [])


  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-10 flex flex-col h-full">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-fuchsia-100 text-fuchsia-600 rounded-2xl flex items-center justify-center text-3xl shadow-sm">
            <FaChartPie />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Skill Radar Chart</h1>
            <p className="text-gray-500 mt-1">Multi-dimensional analysis of your technical proficiencies.</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors rounded-lg shadow-sm font-medium text-sm">
          <FaDownload className="text-brandPrimary" /> Export Report
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 mt-4">
        
        {/* Left Column (Stats & Metrics) */}
        <div className="space-y-6 lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-glass border border-gray-100"
          >
            <h3 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
              <FaBrain className="text-brandPrimary" /> Current Strengths
            </h3>
            {loading ? (
               <div className="flex justify-center p-4"><FaSpinner className="animate-spin text-brandPrimary" /></div>
            ) : (
               <ul className="space-y-3">
                 {topStrengths.map((item, i) => (
                   <li key={i} className="flex justify-between items-center text-sm border-b border-gray-50 pb-2">
                     <span className="text-gray-600 font-medium">{item.subject}</span>
                     <span className="bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded shadow-sm text-xs">{item.current}%</span>
                   </li>
                 ))}
               </ul>
            )}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-brandSidebar to-blue-900 rounded-3xl p-6 shadow-lg border border-blue-700 text-white relative overflow-hidden"
          >
            <div className="absolute -right-10 -bottom-10 opacity-10 blur-xl">
               <FaCrosshairs className="text-9xl" />
            </div>
            <h3 className="font-bold text-white text-lg mb-4 flex items-center gap-2 relative z-10">
              <FaCrosshairs className="text-blue-300" /> Focus Areas
            </h3>
            {loading ? (
               <div className="flex justify-center p-4 relative z-10"><FaSpinner className="animate-spin text-white" /></div>
            ) : (
               <ul className="space-y-3 relative z-10">
                 {focusAreas.map((item, i) => (
                   <li key={i} className="flex justify-between items-center text-sm border-b border-blue-800/50 pb-2">
                     <span className="text-blue-100 font-medium">{item.subject}</span>
                     <span className="bg-amber-500/20 border border-amber-500/50 text-amber-300 font-bold px-2 py-0.5 rounded shadow-sm text-xs">{item.current}%</span>
                   </li>
                 ))}
               </ul>
            )}
          </motion.div>
        </div>

        {/* Right Column (Radar Chart) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-glass border border-gray-100 lg:col-span-2 flex items-center justify-center min-h-[450px] relative"
        >
          {/* Decorative Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brandPrimary/10 rounded-full blur-3xl rounded-full -z-10"></div>
          
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
              
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
                itemStyle={{ fontWeight: 'bold' }}
              />
              
              <Radar 
                name="Target Benchmark" 
                dataKey="target" 
                stroke="#cbd5e1" 
                fill="#f1f5f9" 
                fillOpacity={0.6} 
                strokeDasharray="5 5"
              />
              
              <Radar 
                name="Your Capability" 
                dataKey="current" 
                stroke="#3F61F8" 
                strokeWidth={3}
                fill="url(#colorUv)" 
                fillOpacity={0.7} 
              />
              
              <defs>
                <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3F61F8" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3F61F8" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

      </div>
    </div>
  )
}
