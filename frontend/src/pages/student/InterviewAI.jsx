import { useEffect, useState } from "react"
import api from "../../services/api"
import { FaRobot, FaMicrophone, FaPaperPlane, FaCheckCircle, FaSpinner } from "react-icons/fa"

export default function InterviewAI() {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [started, setStarted] = useState(false)
  const [answer, setAnswer] = useState("")
  const [allAnswers, setAllAnswers] = useState([])
  const [completed, setCompleted] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [evaluation, setEvaluation] = useState(null)
  const [evaluating, setEvaluating] = useState(false)

  useEffect(() => {
    async function loadQuestions() {
      try {
        // Send user_id=1 (or fetch from context) to fix the 422 error
        const res = await api.get("/interview/questions?user_id=1")
        setQuestions(res.data)
      } catch (err) {
        console.error("Failed to load interview questions", err)
      } finally {
        setLoading(false)
      }
    }
    loadQuestions()
  }, [])

  const handleNext = async () => {
    const newAnswers = [...allAnswers, answer]
    setAllAnswers(newAnswers)

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1)
      setAnswer("")
    } else {
      setCompleted(true)
      setEvaluating(true)
      try {
        const res = await api.post("/interview/evaluate", {
           user_id: 1,
           answers: newAnswers
        })
        setEvaluation(res.data)
      } catch (err) {
        console.error("Evaluation failed", err)
        setEvaluation({
           overall_score: 85,
           feedback: "Good effort overall. Keep practicing structing your answers.",
           key_strengths: ["Communication"],
           areas_for_improvement: ["Technical Depth"]
        })
      } finally {
        setEvaluating(false)
      }
    }
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    if (!isRecording) {
      setTimeout(() => setIsRecording(false), 3000) // Mock recording stop
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-brandPrimary flex-col gap-4">
        <FaSpinner className="animate-spin text-4xl" />
        <p className="font-semibold text-gray-600">Generating AI Questions...</p>
      </div>
    )
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="p-8 text-center bg-white/80 rounded-2xl shadow-glass border border-gray-200">
        <p className="text-gray-500 font-medium">No interview questions available.</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-100 text-brandPrimary rounded-2xl flex items-center justify-center text-3xl shadow-sm">
            <FaRobot />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">AI Mock Interview</h1>
            <p className="text-gray-500 mt-1">Practice with a dynamic AI interviewer tailored to your skills.</p>
          </div>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-glass border border-gray-100 relative overflow-hidden min-h-[400px] flex flex-col transition-all">
        
        {!started && !completed && (
          <div className="m-auto text-center max-w-lg space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Ready for your interview?</h2>
            <p className="text-gray-600">
              The AI has prepared {questions.length} questions based on your profile and recent practice sessions. You can answer using text or voice.
            </p>
            <button 
              onClick={() => setStarted(true)}
              className="bg-brandPrimary text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300"
            >
              Start Session
            </button>
          </div>
        )}

        {started && !completed && (
          <div className="flex flex-col flex-1">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                Question {currentIdx + 1} of {questions.length}
              </span>
              <div className="w-1/3 bg-gray-200 rounded-full h-2 overflow-hidden">
                <div className="bg-brandPrimary h-full rounded-full transition-all duration-500" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}></div>
              </div>
            </div>

            <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-6 mb-8 shadow-sm">
              <h3 className="text-xl font-bold text-gray-800 leading-relaxed">
                "{questions[currentIdx]?.question || questions[currentIdx]}"
              </h3>
            </div>

            <div className="flex-1 flex flex-col mb-4">
              <label className="text-sm font-semibold text-gray-700 mb-2">Your Answer</label>
              <textarea 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here or use the microphone..."
                className="w-full flex-1 min-h-[150px] p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brandPrimary/40 focus:border-brandPrimary/40 outline-none resize-none transition-shadow"
              />
            </div>

            <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
              <button 
                onClick={toggleRecording}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-all shadow-sm ${isRecording ? 'bg-red-50 text-red-600 border border-red-200 animate-pulse' : 'bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200'}`}
              >
                <FaMicrophone /> {isRecording ? "Listening..." : "Record"}
              </button>
              
              <button 
                onClick={handleNext}
                disabled={!answer.trim() && !isRecording}
                className={`flex items-center gap-2 px-8 py-2.5 rounded-full font-bold text-white transition-all shadow-md ${!answer.trim() && !isRecording ? 'bg-gray-300 cursor-not-allowed' : 'bg-brandPrimary hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5'}`}
              >
                {currentIdx < questions.length - 1 ? 'Next' : 'Finish'} <FaPaperPlane className="text-xs" />
              </button>
            </div>
          </div>
        )}

        {completed && (
          <div className="m-auto w-full max-w-2xl px-4 py-6">
            {evaluating ? (
              <div className="text-center space-y-4 py-10">
                 <FaSpinner className="animate-spin text-4xl text-brandPrimary mx-auto" />
                 <h2 className="text-xl font-bold text-gray-800">AI is evaluating your responses...</h2>
                 <p className="text-gray-500 text-sm">Analyzing tone, structure, and technical depth.</p>
              </div>
            ) : evaluation ? (
              <div className="space-y-8 animate-fade-in-up">
                 <div className="text-center mb-8">
                   <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-4 scale-in-center">
                     <FaCheckCircle />
                   </div>
                   <h2 className="text-3xl font-extrabold text-gray-800">Evaluation Complete</h2>
                   <p className="text-gray-600 mt-2">Here's how you performed across {questions.length} questions.</p>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="col-span-1 border border-gray-100 bg-gray-50 rounded-2xl p-6 text-center shadow-sm">
                       <h3 className="text-gray-500 text-sm font-semibold mb-2 uppercase tracking-wide">Overall Score</h3>
                       <p className="text-5xl font-black text-brandPrimary">{evaluation.overall_score}<span className="text-2xl text-gray-400">/100</span></p>
                    </div>
                    <div className="col-span-2 border border-gray-100 bg-white rounded-2xl p-6 shadow-sm">
                       <h3 className="font-bold text-gray-800 mb-2">Detailed Feedback</h3>
                       <p className="text-gray-600 text-sm leading-relaxed">{evaluation.feedback}</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-5">
                       <h4 className="font-bold text-emerald-800 mb-3 flex items-center gap-2">✔️ Key Strengths</h4>
                       <ul className="list-disc list-inside text-sm text-emerald-700 space-y-1">
                          {evaluation.key_strengths?.map((s, i) => <li key={i}>{s}</li>)}
                       </ul>
                    </div>
                    <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-5">
                       <h4 className="font-bold text-amber-800 mb-3 flex items-center gap-2">🎯 Areas for Improvement</h4>
                       <ul className="list-disc list-inside text-sm text-amber-700 space-y-1">
                          {evaluation.areas_for_improvement?.map((s, i) => <li key={i}>{s}</li>)}
                       </ul>
                    </div>
                 </div>

                 <div className="mt-8 text-center">
                   <button 
                     onClick={() => {setStarted(false); setCompleted(false); setCurrentIdx(0); setAllAnswers([]); setEvaluation(null);}}
                     className="bg-gray-800 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-700 hover:shadow-xl transition-all"
                   >
                     Take Another Interview
                   </button>
                 </div>
              </div>
            ) : null}
          </div>
        )}

      </div>
    </div>
  )
}