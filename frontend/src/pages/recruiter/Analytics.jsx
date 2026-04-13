import { useEffect, useState } from "react"
import API from "../../services/api"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts'
import { FaChartBar, FaBrain, FaSpinner } from "react-icons/fa"
import toast from "react-hot-toast"

const COLORS = ['#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#F59E0B', '#6366F1'];

export default function Analytics() {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get('/resume/skill-analytics')
        // res.data could be an object { "React": 12, "Python": 8 } or list
        let formattedData = []
        if (Array.isArray(res.data)) {
            formattedData = res.data
        } else if (typeof res.data === 'object' && res.data !== null) {
            formattedData = Object.entries(res.data).map(([key, val]) => ({ name: key, count: val }))
        }
        
        // Sort descending for bar chart
        formattedData.sort((a,b) => b.count - a.count)
        setData(formattedData)
      } catch {
        toast.error("Failed to fetch analytics data")
        setData([])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-violet-500/30">
            <FaChartBar />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Global Skill Analytics</h1>
            <p className="text-gray-500 mt-1 text-sm">Macro-level intelligence on candidate talent distribution across the platform ecosystem.</p>
          </div>
        </div>
      </div>

      {loading ? (
         <div className="bg-white/80 backdrop-blur-md rounded-3xl p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col items-center justify-center min-h-[400px]">
           <FaSpinner className="animate-spin text-5xl text-violet-500 mb-4" />
           <p className="font-bold text-gray-500 animate-pulse">Aggregating Global Metrics...</p>
         </div>
      ) : (
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Bar Chart Section */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col">
               <div className="flex items-center gap-3 mb-6">
                 <FaBrain className="text-violet-500" />
                 <h2 className="font-bold text-gray-800 text-lg">Top Technical Competencies</h2>
               </div>
               
               <div className="flex-1 min-h-[300px]">
                 <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                     <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                     <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
                     <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B', fontWeight: 'bold' }} width={80} />
                     <Tooltip 
                       contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)', padding: '12px 16px', fontWeight: 'bold' }}
                       cursor={{fill: '#f8fafc'}}
                     />
                     <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={24}>
                       {data.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                       ))}
                     </Bar>
                   </BarChart>
                 </ResponsiveContainer>
               </div>
            </div>

            {/* Pie Chart Section */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col">
               <div className="flex items-center gap-3 mb-6">
                 <FaChartBar className="text-fuchsia-500" />
                 <h2 className="font-bold text-gray-800 text-lg">Market Distribution Share</h2>
               </div>

               <div className="flex-1 min-h-[300px] flex items-center justify-center relative">
                 {/* Decorative background blur */}
                 <div className="absolute w-40 h-40 bg-fuchsia-50 rounded-full blur-3xl -z-10"></div>
                 
                 <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                     <Pie
                       data={data.slice(0, 6)} // top 6
                       cx="50%"
                       cy="50%"
                       innerRadius={80}
                       outerRadius={120}
                       paddingAngle={5}
                       dataKey="count"
                       stroke="none"
                     >
                       {data.slice(0, 6).map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="drop-shadow-sm hover:opacity-80 transition-opacity cursor-pointer" />
                       ))}
                     </Pie>
                     <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ fontWeight: 'bold' }}
                     />
                     <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', fontWeight: 'bold', color: '#64748B' }} />
                   </PieChart>
                 </ResponsiveContainer>
               </div>
            </div>

         </div>
      )}

    </div>
  )
}
