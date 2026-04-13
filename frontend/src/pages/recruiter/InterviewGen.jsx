import { useState } from "react"
import API from "../../services/api"
import toast from "react-hot-toast"
import { FaRobot, FaMicrophone, FaPlay, FaSpinner, FaCopy } from "react-icons/fa"

export default function InterviewGen() {
  const [userId, setUserId] = useState("")
  const [loading, setLoading] = useState(false)
  const [questions, setQuestions] = useState([])

  const handleGenerate = async () => {
    if (!userId) {
      toast.error("Please enter a Candidate ID")
      return
    }
    setLoading(true)
    setQuestions([])
    
    try {
      const res = await API.get(`/interview/questions`, { params: { user_id: userId } })
      setQuestions(res.data)
      toast.success("AI Interview successfully generated")
    } catch {
      toast.error("Failed to generate AI questions")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-gray-200 pb-5">
        <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 text-white rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/30">
          <FaRobot />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">AI Interview Generator</h1>
          <p className="text-gray-500 mt-1 text-sm">Create tailored conversational interview sessions based on verified candidate skills.</p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 min-h-[400px]">
        
        {/* Controls Section */}
        <div className="bg-cyan-50/50 p-6 rounded-2xl border border-cyan-100 flex flex-col md:flex-row gap-4 items-center mb-8">
           <div className="flex-1 w-full">
             <label className="text-sm font-bold text-gray-700 block mb-2">Target Candidate ID</label>
             <input
                type="number"
                placeholder="e.g. 1"
                className="w-full pl-4 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all shadow-inner"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
             />
           </div>
           
           <div className="pt-6 w-full md:w-auto">
             <button
                onClick={handleGenerate}
                disabled={loading}
                className={`w-full md:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-cyan-500/30 hover:-translate-y-0.5 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:from-cyan-600 hover:to-blue-700'}`}
             >
                {loading ? <FaSpinner className="animate-spin text-xl" /> : <FaMicrophone className="text-xl" />} 
                {loading ? "Generating..." : "Generate Interview"}
             </button>
           </div>
        </div>

        {/* Results Section */}
        {!loading && questions.length === 0 && (
           <div className="flex flex-col items-center justify-center h-48 text-gray-400">
             <FaRobot className="text-5xl mb-4 opacity-20" />
             <p className="text-sm">Enter a Candidate ID to synthesize a tailored interview.</p>
           </div>
        )}

        {loading && (
           <div className="flex flex-col items-center justify-center h-48 text-cyan-600">
             <FaSpinner className="animate-spin text-4xl mb-4" />
             <p className="text-sm font-bold animate-pulse">Running Generative AI Model...</p>
           </div>
        )}

        {questions.length > 0 && (
           <div className="space-y-4">
             <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
               <FaPlay className="text-cyan-500 text-sm" /> Synthesized Questions Base
             </h3>
             
             {questions.map((q, idx) => (
                <div key={idx} className="group relative p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-cyan-200 transition-all duration-300">
                   <div className="absolute top-5 left-5 w-8 h-8 rounded-full bg-cyan-50 text-cyan-600 font-bold flex items-center justify-center text-sm border border-cyan-100">
                     {idx + 1}
                   </div>
                   <div className="pl-12 pr-10">
                     <p className="text-gray-700 font-medium leading-relaxed">{q}</p>
                   </div>
                   <button 
                     className="absolute top-5 right-5 text-gray-300 hover:text-cyan-600 transition-colors"
                     title="Copy question"
                     onClick={() => {
                        navigator.clipboard.writeText(q)
                        toast.success("Question copied!")
                     }}
                   >
                     <FaCopy />
                   </button>
                </div>
             ))}
           </div>
        )}

      </div>
    </div>
  )
}
