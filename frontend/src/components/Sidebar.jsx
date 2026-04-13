import { Link, useLocation, useNavigate } from "react-router-dom"
import { 
  FaLayerGroup, FaChartBar, FaCode, FaRobot, FaTrophy, 
  FaRoute, FaChartPie, FaShieldAlt, FaSignOutAlt,
  FaSearch, FaFileAlt, FaClipboardCheck, FaBookOpen, FaEnvelopeOpenText
} from "react-icons/fa"

export default function Sidebar() {
  const role = localStorage.getItem("role") || "student" // Default to student for preview
  const location = useLocation()
  const navigate = useNavigate()

  const studentLinks = [
    { name: "Dashboard", path: "/", icon: <FaLayerGroup /> },
    { name: "Skill Analyzer", path: "/resume", icon: <FaChartBar /> },
    { name: "Coding Practice", path: "/practice", icon: <FaCode /> },
    { name: "AI Interview Generator", path: "/interview", icon: <FaRobot /> },
    { name: "Leaderboard", path: "/leaderboard", icon: <FaTrophy /> },
    { name: "Learning Roadmap", path: "/roadmap", icon: <FaRoute /> },
    { name: "Skill Radar Chart", path: "/radar", icon: <FaChartPie /> },
    { name: "Fraud Detection", path: "/fraud", icon: <FaShieldAlt /> }
  ]

  const recruiterLinks = [
    { name: "Dashboard", path: "/recruiter", icon: <FaLayerGroup /> },
    { name: "Candidate Search", path: "/candidates", icon: <FaSearch /> },
    { name: "Assessments", path: "/assessments", icon: <FaFileAlt /> },
    { name: "Interview Generator", path: "/interview-gen", icon: <FaRobot /> },
    { name: "Skill Analyzer", path: "/skill-analyze", icon: <FaChartBar /> },
    { name: "Verification Assignment", path: "/verify-assign", icon: <FaClipboardCheck /> },
    { name: "Skill Analytics Library", path: "/analytics", icon: <FaBookOpen /> },
    { name: "Offer Letter", path: "/offer", icon: <FaEnvelopeOpenText /> }
  ]

  const links = role === "student" ? studentLinks : recruiterLinks
  const title = role === "student" ? "Student Dashboard" : "Recruiter Dashboard"

  return (
    <div className="w-64 h-screen bg-brandSidebar text-white flex flex-col pt-4">
      {/* Invisible Logo space as it's overlapping navbar in design */}
      <div className="h-16"></div> 

      <div className="px-6 pb-2">
        <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-4">
          {title}
        </h3>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 space-y-1 custom-scrollbar">
        {links.map((link) => {
          const isActive = location.pathname === link.path
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? "bg-brandPrimary text-white shadow-lg shadow-brandPrimary/30" 
                  : "text-gray-300 hover:bg-brandHover hover:text-white"
              }`}
            >
              <span className={`text-lg ${isActive ? "text-white" : "text-gray-400"}`}>
                {link.icon}
              </span>
              {link.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 mt-auto">
        <button 
          onClick={() => { localStorage.clear(); navigate('/login'); }}
          className="flex items-center gap-3 px-4 py-3 w-full text-left text-sm font-medium text-gray-300 hover:bg-brandHover hover:text-white rounded-lg transition-colors"
        >
          <FaSignOutAlt className="text-lg text-gray-400" />
          Logout
        </button>
      </div>
    </div>
  )
}