import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FaRoute, FaCheckCircle, FaLock, FaPlayCircle, FaArrowRight, FaCodeBranch, FaSpinner } from "react-icons/fa"
import api from "../../services/api"

export default function Roadmap() {
  const [mapData, setMapData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchRoadmap() {
      try {
        // Fetch dynamically from existing career advice engine
        const res = await api.get('/career/advice?user_id=1')
        if (res.data && res.data.current_skills) {
          const { current_skills, recommended_skills, career_path } = res.data;
          let idCounter = 1;
          const dynamicNodes = [];
          
          current_skills.forEach(skill => {
             dynamicNodes.push({
               id: idCounter++,
               title: `${skill.toUpperCase()} Proficiency`,
               status: "completed",
               desc: `Core concepts of ${skill} verified through coding assessments.`,
               time: "Completed"
             })
          });

          if (recommended_skills && recommended_skills.length > 0) {
             const activeSkill = recommended_skills[0];
             dynamicNodes.push({
               id: idCounter++,
               title: `Advanced ${activeSkill.toUpperCase()}`,
               status: "active",
               desc: `Next step in your ${career_path}. Practice problems and build projects.`,
               time: "In Progress"
             });

             for (let i = 1; i < recommended_skills.length; i++) {
                dynamicNodes.push({
                  id: idCounter++,
                  title: `${recommended_skills[i].toUpperCase()} Integration`,
                  status: "locked",
                  desc: `Prerequisite: Complete previous nodes in the roadmap.`,
                  time: "Locked"
                });
             }
          }

          if (dynamicNodes.length > 0) {
             setMapData(dynamicNodes);
          } else {
             setMapData([{ id: 1, title: "Foundation", status: "active", desc: "Start practicing to build your tracking roadmap.", time: "Pending" }]);
          }
        }
      } catch (err) {
        console.error("Failed to load roadmap", err)
      } finally {
        setLoading(false)
      }
    }
    fetchRoadmap()
  }, [])

  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const itemVars = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-3xl shadow-sm">
            <FaRoute />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">AI Learning Roadmap</h1>
            <p className="text-gray-500 mt-1">Your dynamic, AI-generated path to technical mastery.</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-brandPrimary text-white hover:bg-blue-700 transition-colors rounded-lg shadow-md font-medium text-sm">
          <FaCodeBranch /> Recalibrate Path
        </button>
      </div>
      
      {/* Timeline Layout */}
      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-glass border border-gray-100 relative mt-8">
        
        {/* Generative UI Sparkles Background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-bl-full -z-10 opacity-60"></div>
        
        <motion.div 
          className="relative pl-6 md:pl-10 space-y-8 py-4 before:absolute before:inset-0 before:ml-10 md:before:ml-14 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-brandPrimary before:via-blue-300 before:to-gray-200"
          variants={containerVars}
          initial="hidden"
          animate="show"
        >
          {loading ? (
            <div className="flex justify-center items-center py-10 opacity-70">
              <FaSpinner className="animate-spin text-3xl text-brandPrimary" />
            </div>
          ) : mapData.map((node) => {
            const isCompleted = node.status === "completed"
            const isActive = node.status === "active"
            const isLocked = node.status === "locked"

            return (
              <motion.div 
                key={node.id} 
                variants={itemVars}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                {/* Connector Node Icon */}
                <div className={`absolute left-0 md:left-1/2 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-md transform -translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110 ${
                  isCompleted ? 'bg-emerald-500 text-white' : 
                  isActive ? 'bg-brandPrimary text-white animate-pulse' : 
                  'bg-gray-200 text-gray-400'
                }`}>
                  {isCompleted && <FaCheckCircle />}
                  {isActive && <FaPlayCircle />}
                  {isLocked && <FaLock className="text-sm" />}
                </div>

                {/* Content Card */}
                <div className={`w-[calc(100%-3rem)] md:w-[calc(50%-3rem)] p-5 rounded-2xl border backdrop-blur-sm transition-all duration-300 ${
                  isCompleted ? 'bg-emerald-50/50 border-emerald-200 hover:shadow-lg' : 
                  isActive ? 'bg-white border-brandPrimary/40 shadow-lg shadow-brandPrimary/10 translate-y-[-2px]' : 
                  'bg-gray-50/80 border-gray-100 opacity-70 hover:opacity-100'
                }`}>
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wide ${
                      isCompleted ? 'bg-emerald-100 text-emerald-700' :
                      isActive ? 'bg-blue-100 text-brandPrimary shadow-sm' :
                      'bg-gray-200 text-gray-600'
                    }`}>
                      Stage {node.id}
                    </span>
                    <span className="text-xs font-semibold text-gray-400">{node.time}</span>
                  </div>
                  
                  <h3 className={`font-bold text-lg mb-2 ${isLocked ? 'text-gray-500' : 'text-gray-800'}`}>
                    {node.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {node.desc}
                  </p>

                  {isActive && (
                    <button className="flex items-center gap-2 text-sm font-bold text-brandPrimary hover:text-blue-700 transition-colors group/btn">
                      Resume Module <FaArrowRight className="transform group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  )}
                  {isLocked && (
                     <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mt-2"></div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
