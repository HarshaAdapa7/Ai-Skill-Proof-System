import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../../services/api"
import { FaUserShield, FaEnvelope, FaLock, FaArrowRight, FaUserGraduate, FaUserTie, FaUser } from "react-icons/fa"

export default function Login() {
  const [isLoginView, setIsLoginView] = useState(true)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [portalConfig, setPortalConfig] = useState("student") // 'student' or 'recruiter'
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [successMsg, setSuccessMsg] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccessMsg("")

    try {
      if (isLoginView) {
        // LOGIN logic
        const res = await api.post("/users/login", {
          email,
          password
        })

        const data = res.data

        // Gatekeeping logic: Ensure they login through the correct portal tab
        if (data.role !== portalConfig) {
          setError(`Access Denied: This email belongs to a ${data.role} account. Please switch portals.`)
          setLoading(false)
          return
        }

        localStorage.setItem("token", data.access_token)
        localStorage.setItem("role", data.role)
        localStorage.setItem("name", data.name)
        localStorage.setItem("email", data.email)

        if (data.role === "recruiter") {
          navigate("/recruiter")
        } else {
          navigate("/")
        }
      } else {
        // SIGNUP logic
        const res = await api.post("/users/signup", {
          name,
          email,
          password,
          role: portalConfig
        })
        
        setSuccessMsg(res.data.message || "Account created! You can now sign in.")
        // Optionally switch back to login view or Auto-login
        setIsLoginView(true)
      }
    } catch (err) {
      setError(err?.response?.data?.detail || "An error occurred. Please try again.")
    } finally {
      if(!error && !document.hidden){
          setLoading(false)
      }
    }
  }

  const toggleView = (e) => {
    e.preventDefault();
    setIsLoginView(!isLoginView);
    setError("");
    setSuccessMsg("");
  }

  const isStudent = portalConfig === "student"
  const themeColor = isStudent ? "bg-brandPrimary" : "bg-purple-600"
  const themeFocus = isStudent ? "focus:ring-brandPrimary/50 focus:border-brandPrimary/50" : "focus:ring-purple-600/50 focus:border-purple-600/50"

  return (
    <div className="min-h-screen flex items-center justify-center bg-brandBgLight relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] ${isStudent ? 'bg-blue-400/20' : 'bg-purple-400/20'} rounded-full blur-3xl transition-colors duration-700`}></div>
      <div className={`absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] ${isStudent ? 'bg-indigo-500/20' : 'bg-fuchsia-500/20'} rounded-full blur-3xl transition-colors duration-700`}></div>

      <div className="flex flex-col md:flex-row bg-white/80 backdrop-blur-xl rounded-2xl shadow-glass border border-white/50 overflow-hidden max-w-4xl w-full mx-4 relative z-10 transition-all">
        
        {/* Left Side: Branding info */}
        <div className="hidden md:flex flex-col justify-center bg-brandSidebar p-12 text-white w-2/5 relative overflow-hidden">
          <div className={`absolute top-0 right-0 w-64 h-64 ${isStudent ? 'bg-brandPrimary/30' : 'bg-purple-600/30'} rounded-bl-full blur-2xl transition-colors duration-500`}></div>
          
          <div className="relative z-10">
            <div className={`w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl mb-6 backdrop-blur-md border border-white/20 shadow-lg`}>
              <FaUserShield className={isStudent ? "text-brandPrimary" : "text-purple-400"} />
            </div>
            <h1 className="text-3xl font-bold mb-4 tracking-tight">AI Skill Proof System</h1>
            <p className="text-brandTextGray text-sm leading-relaxed mb-8 h-16">
              {isStudent 
                ? "Authenticate your identity to build your verified AI skill portfolio." 
                : "Enter the Teacher/Recruiter portal to source pre-verified exceptional talent."}
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div> Real-time skill verification
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <div className="w-2 h-2 rounded-full bg-blue-400"></div> AI-powered proctoring
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <div className="w-2 h-2 rounded-full bg-purple-400"></div> Advanced fraud detection
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="flex-1 p-8 md:p-12 relative">
          
          <div className="max-w-md mx-auto">
            
            {/* Dual Login Toggle */}
            <div className="flex bg-gray-100/80 p-1.5 rounded-xl mb-8 relative border border-gray-200">
              <button 
                type="button" 
                onClick={() => {setPortalConfig("student"); setError(""); setSuccessMsg("");}}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-semibold rounded-lg transition-all z-10 ${isStudent ? 'bg-white text-brandPrimary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <FaUserGraduate /> Student
              </button>
              <button 
                type="button"
                onClick={() => {setPortalConfig("recruiter"); setError(""); setSuccessMsg("");}}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-semibold rounded-lg transition-all z-10 ${!isStudent ? 'bg-white text-purple-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <FaUserTie /> Teacher / Recruiter
              </button>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 tracking-tight mb-2">
              {isLoginView ? (isStudent ? "Student Access" : "Teacher Access") : (isStudent ? "Student Registration" : "Teacher Registration")}
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              {isLoginView ? "Please enter your details to sign in." : "Create a new account to get started."}
            </p>

            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100 mb-6 flex items-center gap-2">
                <span className="font-bold">Error:</span> {error}
              </div>
            )}
            {successMsg && (
              <div className="bg-green-50 text-green-600 text-sm p-3 rounded-lg border border-green-100 mb-6 flex items-center gap-2">
                <span className="font-bold">Success:</span> {successMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLoginView && (
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700 block">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaUser className="text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="John Doe"
                      required
                      className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 transition-all shadow-sm ${themeFocus}`}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 block">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    placeholder={isStudent ? "student@university.edu" : "recruiter@company.com"}
                    required
                    className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 transition-all shadow-sm ${themeFocus}`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-gray-700 block">Password</label>
                  {isLoginView && (
                    <a href="#" className={`text-xs font-semibold ${isStudent ? 'text-brandPrimary hover:text-blue-700' : 'text-purple-600 hover:text-purple-800'} transition-colors`}>Forgot password?</a>
                  )}
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="text-gray-400" />
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    required
                    className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 transition-all shadow-sm ${themeFocus}`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className={`w-full flex items-center justify-center gap-2 ${themeColor} text-white font-semibold py-2.5 rounded-lg shadow-md hover:brightness-110 transition-all ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Processing...' : (isLoginView ? 'Sign In' : 'Create Account')} <FaArrowRight className="text-xs" />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-500">
                {isLoginView ? "Don't have an account? " : "Already have an account? "} 
                <a href="#" onClick={toggleView} className={`font-semibold ${isStudent ? 'text-brandPrimary hover:text-blue-700' : 'text-purple-600 hover:text-purple-800'}`}>
                  {isLoginView ? (isStudent ? 'Sign up as Student' : 'Sign up as Teacher') : 'Sign in back'}
                </a>
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}