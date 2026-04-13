import { useState } from "react"
import API from "../../services/api"
import toast from "react-hot-toast"
import { FaPaperPlane, FaEnvelope, FaSpinner } from "react-icons/fa"
import { useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import { pageAnimation } from "../../components/animations/pageTransition"

export default function SendOffer() {
  const location = useLocation()
  const [email, setEmail] = useState(location.state?.email || "")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const sendOffer = async () => {
    if (!email || !message) {
      toast.error("Please fill in both email and message.")
      return
    }

    setLoading(true)
    try {
      await API.post("/hiring/offer/send", {
        email: email,
        message: message
      })
      toast.success(`Offer sent securely to ${email}`)
      setEmail("")
      setMessage("")
    } catch {
      toast.error("Failed to send offer. Connection error.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div 
      variants={pageAnimation} 
      initial="hidden" 
      animate="show" 
      className="max-w-3xl mx-auto space-y-6 pb-10"
    >
      
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-gray-200 pb-5">
        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-2xl shadow-sm">
          <FaEnvelope />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Issue Digital Offer Letter</h1>
          <p className="text-gray-500 mt-1 text-sm">Draft and send official recruitment proposals directly to pre-verified profiles.</p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-glass border border-gray-100 min-h-[400px]">
        <div className="bg-purple-50/50 p-6 rounded-xl border border-purple-100 mb-6 font-medium text-purple-800 text-sm flex gap-3">
          <FaPaperPlane className="mt-0.5 text-purple-500" />
          <p>This communication is securely channeled through the platform. The candidate will receive a platform ping and an external email notification.</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-bold text-gray-700 block mb-2">Candidate Identifier or Email</label>
            <input
              type="email"
              placeholder="e.g. candidate@domain.com"
              className="w-full pl-4 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-600/50 transition-all shadow-inner"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700 block mb-2">Custom Proposal Message</label>
            <textarea
              placeholder="Outline the role, responsibilities, package, and next steps..."
              className="w-full pl-4 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-600/50 transition-all shadow-inner min-h-[150px] resize-y"
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={sendOffer}
              disabled={loading}
              className={`flex items-center gap-2 bg-purple-600 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-purple-700'}`}
            >
              {loading ? <FaSpinner className="animate-spin" /> : <FaPaperPlane />} 
              {loading ? "Transmitting..." : "Send Secure Offer"}
            </button>
          </div>
        </div>
      </div>

    </motion.div>
  )
}