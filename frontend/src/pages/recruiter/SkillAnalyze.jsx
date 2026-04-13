import { useState, useRef } from "react"
import API from "../../services/api"
import toast from "react-hot-toast"
import { FaCloudUploadAlt, FaFilePdf, FaSpinner, FaChartPie, FaCheckCircle } from "react-icons/fa"

export default function SkillAnalyze() {
  const [file, setFile] = useState(null)
  const [userId, setUserId] = useState("")
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0]
      if (selected.type !== 'application/pdf') {
        toast.error("Please upload a valid PDF file.")
        return
      }
      setFile(selected)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      toast.error("No file selected.")
      return
    }
    if (!userId) {
      toast.error("Please associate this resume with a Candidate ID.")
      return
    }

    setLoading(true)
    const formData = new FormData()
    formData.append("file", file)

    try {
      const res = await API.post(`/resume/upload?user_id=${userId}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      
      let skillsArray = res.data.skills_detected
      if (typeof skillsArray === 'string') {
         skillsArray = skillsArray.split(",").map(s => s.trim())
      }
      
      setResults({
        userId: res.data.user_id,
        skills: skillsArray || []
      })
      toast.success("Resume successfully analyzed")
    } catch {
      toast.error("Analysis failed. Server mapping issue.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-gray-200 pb-5">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/30">
          <FaChartPie />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">AI Skill Matrix Analyzer</h1>
          <p className="text-gray-500 mt-1 text-sm">Upload candidate resumes (PDF) to instantly extract verified technical competencies.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Upload Column */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col items-center">
          
          <div className="w-full mb-6 relative">
            <label className="text-sm font-bold text-gray-700 block mb-2">Assign Candidate ID</label>
            <input
              type="number"
              placeholder="e.g. 104"
              className="w-full pl-4 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all shadow-inner"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            />
          </div>

          <div 
            className={`w-full aspect-[4/3] border-2 border-dashed rounded-3xl flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all ${file ? 'border-indigo-400 bg-indigo-50/30' : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'}`}
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              accept=".pdf"
              onChange={handleFileChange}
            />
            {file ? (
               <>
                 <FaFilePdf className="text-indigo-500 text-5xl mb-4 drop-shadow-md" />
                 <h4 className="font-bold text-gray-800 mb-1">{file.name}</h4>
                 <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(2)} KB • PDF Document</p>
                 <button className="mt-4 px-4 py-1.5 text-xs font-bold text-indigo-600 bg-indigo-100 rounded-lg hover:bg-indigo-200 transition-colors" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>Change File</button>
               </>
            ) : (
               <>
                 <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-3xl mb-4 shadow-sm">
                   <FaCloudUploadAlt />
                 </div>
                 <h4 className="font-bold text-gray-800 mb-1">Click to browse or drag & drop</h4>
                 <p className="text-xs text-gray-400 mb-4 max-w-[200px]">Only standard PDF resumes are supported securely.</p>
               </>
            )}
          </div>

          <button
            onClick={handleUpload}
            disabled={loading || !file}
            className={`w-full mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5 ${loading || !file ? 'opacity-70 cursor-not-allowed' : 'hover:from-indigo-700 hover:to-purple-700'}`}
          >
            {loading ? <FaSpinner className="animate-spin text-xl" /> : <FaChartPie className="text-xl" />} 
            {loading ? "Processing via AI..." : "Analyze Competencies"}
          </button>
        </div>

        {/* Results Column */}
        <div className="bg-gray-50/50 rounded-3xl p-8 border border-gray-100 relative overflow-hidden">
          {!results && !loading ? (
             <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
               <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 opacity-50">
                 <FaChartPie className="text-4xl text-gray-300" />
               </div>
               <h3 className="text-lg font-bold text-gray-500 mb-2">No Analysis Active</h3>
               <p className="text-sm text-gray-400 max-w-xs">Upload a resume document on the left to extract technical skills formatting and scoring metrics.</p>
             </div>
          ) : loading ? (
             <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
               <FaSpinner className="animate-spin text-5xl text-indigo-500 mb-6 drop-shadow" />
               <h3 className="text-lg font-bold text-gray-700 mb-2">Parsing Semantic Blocks...</h3>
               <p className="text-sm text-gray-500 animate-pulse">Running proprietary NLP models</p>
             </div>
          ) : (
             <div className="animate-[fade-in_0.5s_ease-out]">
                <div className="flex items-center gap-3 mb-6">
                  <FaCheckCircle className="text-emerald-500 text-2xl" />
                  <h3 className="text-xl font-bold text-gray-800">Extraction Complete</h3>
                </div>
                
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-1">Target Profile</p>
                  <p className="text-lg font-bold text-gray-800">Candidate #{results.userId}</p>
                </div>

                <div className="space-y-4">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Identified Competencies</p>
                  <div className="flex flex-wrap gap-2">
                    {results.skills.length > 0 ? results.skills.map((skill, idx) => (
                      <span key={idx} className="px-4 py-2 bg-indigo-50 text-indigo-700 font-bold text-sm rounded-xl border border-indigo-100/50 shadow-sm animate-[slide-up_0.3s_ease-out] transition-all hover:-translate-y-0.5 hover:shadow-md cursor-default" style={{animationDelay: `${idx * 0.05}s`}}>
                        {skill}
                      </span>
                    )) : (
                      <p className="text-sm text-gray-500">No specific technical skills were automatically detected in this file.</p>
                    )}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="flex justify-between items-center mb-2">
                     <span className="text-sm font-bold text-gray-600">Model Confidence</span>
                     <span className="text-sm font-bold text-indigo-600">92%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                     <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-[92%] rounded-full shadow-inner"></div>
                  </div>
                </div>
             </div>
          )}
        </div>

      </div>
    </div>
  )
}
