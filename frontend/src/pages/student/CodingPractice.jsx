import { useEffect, useState } from "react"
import api from "../../services/api"
import Editor from "@monaco-editor/react"
import { FaCode, FaCheckCircle, FaTimesCircle, FaPlay, FaSpinner, FaTrophy } from "react-icons/fa"

export default function CodingPractice() {
  const [problems, setProblems] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeProblem, setActiveProblem] = useState(null)
  const [code, setCode] = useState("# Write your python code here...\n")
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)

  useEffect(() => {
    async function loadProblems() {
      try {
        const res = await api.get("/problems")
        setProblems(res.data)
        if (res.data && res.data.length > 0) {
          setActiveProblem(res.data[0])
        }
      } catch (err) {
        console.error("Failed to load problems", err)
      } finally {
        setLoading(false)
      }
    }
    loadProblems()
  }, [])

  const handleSubmit = async () => {
    setSubmitting(true)
    setResult(null)
    try {
      const res = await api.post("/submissions/submit", {
        user_id: 1, // Default user
        problem_id: activeProblem.id,
        code: code
      })
      setResult(res.data)
    } catch (error) {
      console.error("Error submitting code:", error);
      setResult({ result: "Error", message: "Failed to connect to the compilation server." })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-brandPrimary flex-col gap-4">
        <FaSpinner className="animate-spin text-4xl" />
        <p className="font-semibold text-gray-600">Loading IDE Environment...</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-10 h-[calc(100vh-8rem)] flex flex-col">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-5 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-3xl shadow-sm">
            <FaCode />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Coding Arena</h1>
            <p className="text-gray-500 mt-1">Solve problems and prove your skills in the secure REPL.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-600">Points Earned:</span>
          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 font-bold rounded-lg flex items-center gap-2 shadow-sm border border-yellow-200">
            <FaTrophy /> 250
          </span>
        </div>
      </div>

      <div className="flex gap-6 flex-1 overflow-hidden">
        
        {/* Left Side: Problem List & Description */}
        <div className="w-1/3 flex flex-col gap-6 overflow-hidden pr-2 pb-4">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-glass border border-gray-100 flex-1 flex flex-col overflow-hidden">
            <h2 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-4 mb-4 flex-shrink-0">
              Problem Description
            </h2>
            {activeProblem ? (
              <div className="space-y-4 overflow-y-auto pr-2">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{activeProblem.title}</h3>
                  <span className={`text-xs font-bold px-2 py-1 rounded inline-block mb-4 ${activeProblem.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : activeProblem.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                    {activeProblem.difficulty || 'Medium'}
                  </span>
                </div>
                <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap bg-gray-50 p-4 rounded-xl border border-gray-100 min-h-[150px]">
                  {activeProblem.description || "No description provided."}
                </div>
              </div>
            ) : (
              <p className="text-gray-500 text-sm italic">Select a problem to view details.</p>
            )}
          </div>

          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-glass border border-gray-100 min-h-[40%] flex flex-col overflow-hidden">
            <h2 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-wider flex-shrink-0">Available Problems</h2>
            <div className="space-y-2 overflow-y-auto flex-1 pr-2">
              {problems.length > 0 ? problems.map(p => (
                <button 
                  key={p.id}
                  onClick={() => setActiveProblem(p)}
                  className={`w-full text-left p-3 rounded-xl border transition-all text-sm font-semibold flex justify-between items-center ${activeProblem?.id === p.id ? 'border-brandPrimary bg-blue-50 text-brandPrimary shadow-sm' : 'border-gray-100 hover:border-brandPrimary/30 hover:bg-gray-50 text-gray-700'}`}
                >
                  {p.title}
                  <span className="w-2 h-2 rounded-full bg-gray-300 flex-shrink-0"></span>
                </button>
              )) : (
                <p className="text-xs text-gray-500">No problems available right now.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Monaco Editor Container */}
        <div className="flex-1 flex flex-col bg-[#1e1e1e] rounded-2xl shadow-2xl border border-gray-300 overflow-hidden">
          {/* Editor Top Bar */}
          <div className="bg-[#2d2d2d] px-4 py-3 flex justify-between items-center border-b border-black">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-gray-300 text-sm font-mono tracking-wider">main.py</div>
            <button 
              onClick={handleSubmit}
              disabled={submitting || !activeProblem}
              className={`flex items-center gap-2 px-6 py-1.5 rounded text-sm font-bold transition-all shadow ${submitting || !activeProblem ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-500 hover:shadow-lg'}`}
            >
              {submitting ? <FaSpinner className="animate-spin" /> : <FaPlay />} {submitting ? 'Running...' : 'Run Code'}
            </button>
          </div>
          
          <div className="flex-1 min-h-0">
            <Editor 
              height="100%"
              theme="vs-dark"
              defaultLanguage="python"
              value={code}
              onChange={(value) => setCode(value)}
              options={{ minimap: { enabled: false }, fontSize: 14, fontFamily: 'monospace', padding: { top: 20 } }}
            />
          </div>

          {/* Result Console */}
          <div className={`transition-all duration-300 ${result ? 'h-48 border-t-2 border-[#333]' : 'h-0'} bg-[#121212] overflow-hidden flex flex-col`}>
             {result && (
               <div className="p-4 flex-1 overflow-y-auto font-mono text-sm">
                  <div className="text-gray-400 mb-2">Console Output:</div>
                  <div className={`p-4 rounded-lg flex items-start gap-3 border ${result.result === 'Correct' ? 'bg-green-900/20 border-green-800 text-green-400' : 'bg-red-900/20 border-red-800 text-red-400'}`}>
                    <div className="mt-0.5 text-lg">
                      {result.result === 'Correct' ? <FaCheckCircle /> : <FaTimesCircle />}
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Status: {result.result}</h4>
                      <p className="opacity-80 break-words">{result.message || 'Execution finished.'}</p>
                    </div>
                  </div>
               </div>
             )}
          </div>
        </div>

      </div>
    </div>
  )
}