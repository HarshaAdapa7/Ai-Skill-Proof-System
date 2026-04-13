import { useState } from "react"
import api from "../../services/api"
import { FaCloudUploadAlt, FaFilePdf, FaCheckCircle, FaExclamationCircle, FaSpinner } from "react-icons/fa"

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const uploadResume = async () => {
    if (!file) {
      setError("Please select a file first.")
      return
    }
    
    setLoading(true)
    setError("")
    
    const formData = new FormData()
    formData.append("file", file)

    try {
      // Fix: hitting correct backend route. 
      // User ID hardcoded to 1 for demo purposes, assume context later.
      const res = await api.post("/resume/upload?user_id=1", formData)
      setResult(res.data)
    } catch (error) {
      console.error("Resume upload failed:", error);
      setError("Resume upload failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault();
  }

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setError("");
      setResult(null);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">AI Resume Analyzer</h1>
          <p className="text-gray-500 mt-1">Upload your resume to get instant AI feedback and skill extraction.</p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-glass border border-gray-100 min-h-[400px]">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left Column: Upload Area */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-gray-800 mb-2">Upload Document</h2>
            
            <div 
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all bg-gray-50/50 min-h-[250px] relative ${file ? 'border-brandPrimary bg-blue-50/30' : 'border-gray-300 hover:border-brandPrimary/50 hover:bg-gray-50'}`}
            >
              {file ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-blue-100 text-brandPrimary rounded-full flex items-center justify-center text-3xl shadow-sm">
                    <FaFilePdf />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{file.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  <button 
                    onClick={() => {setFile(null); setResult(null);}}
                    className="text-xs text-red-500 hover:text-red-700 font-semibold mt-2"
                  >
                    Remove File
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center text-3xl mb-4 shadow-sm">
                    <FaCloudUploadAlt />
                  </div>
                  <p className="text-gray-700 font-semibold mb-1">Drag & drop your resume here</p>
                  <p className="text-xs text-gray-500 mb-6">Supports PDF (Max 5MB)</p>
                  <label className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-5 py-2 rounded-lg cursor-pointer text-sm font-semibold shadow-sm transition-colors">
                    Browse Files
                    <input 
                      type="file" 
                      accept=".pdf"
                      onChange={(e) => {
                        setFile(e.target.files[0]); 
                        setError(""); 
                        setResult(null);
                      }} 
                      className="hidden" 
                    />
                  </label>
                </>
              )}
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg text-sm border border-red-100">
                <FaExclamationCircle /> {error}
              </div>
            )}

            <button
              disabled={!file || loading}
              onClick={uploadResume}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl font-bold shadow-md transition-all ${!file || loading ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-brandPrimary text-white hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5'}`}
            >
              {loading ? <FaSpinner className="animate-spin" /> : <FaCheckCircle />}
              {loading ? "Analyzing Document..." : "Analyze Resume"}
            </button>
          </div>

          {/* Right Column: Results Area */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-gray-800 mb-2">Analysis Results</h2>
            
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex-1 flex flex-col">
              {!result && !loading && (
                <div className="m-auto text-center opacity-50 flex flex-col items-center">
                  <FaFilePdf className="text-4xl text-gray-400 mb-3" />
                  <p className="text-sm font-medium">Upload a valid document to see extracted skills and analysis here.</p>
                </div>
              )}

              {loading && (
                <div className="m-auto text-center flex flex-col items-center">
                  <div className="w-16 h-16 relative">
                    <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-brandPrimary border-t-transparent rounded-full animate-spin"></div>
                  </div>
                  <p className="mt-4 font-semibold text-gray-600 text-sm">Processing with AI Engine...</p>
                </div>
              )}

              {result && !loading && (
                <div className="space-y-6">
                  <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex items-start gap-4">
                    <FaCheckCircle className="text-green-500 text-xl mt-0.5" />
                    <div>
                      <h3 className="font-bold text-green-800">Analysis Complete!</h3>
                      <p className="text-sm text-green-700 mt-1">We've successfully extracted the tech stack and skills embedded in your resume.</p>
                    </div>
                  </div>
                  
                  <div>
                     <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider mb-3">Extracted Skills</h4>
                     <div className="flex flex-wrap gap-2">
                       {result.skills_detected && typeof result.skills_detected === 'string' 
                         ? result.skills_detected.split(',').map((skill, idx) => (
                           <span key={idx} className="bg-white border border-gray-200 shadow-sm text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                             {skill.trim()}
                           </span>
                         ))
                         : Array.isArray(result.skills_detected) ? result.skills_detected.map((skill, idx) => (
                           <span key={idx} className="bg-white border border-gray-200 shadow-sm text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                             {skill}
                           </span>
                         )) : (
                           <span className="text-gray-500 text-sm italic">No specific skills detected.</span>
                         )
                       }
                     </div>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}