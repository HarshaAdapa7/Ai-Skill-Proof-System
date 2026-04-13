import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import { useOutlet, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { pageAnimation } from "../components/animations/pageTransition"
import React from "react"

export default function DashboardLayout() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <div className="flex min-h-screen bg-brandBgLight">
      {/* Sidebar fixed to the left */}
      <div className="fixed inset-y-0 left-0 z-30">
        <Sidebar />
      </div>

      {/* Main layout (margin left to clear sidebar) */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen relative">
        {/* Navbar floating across top */}
        <div className="absolute top-0 left-[-256px] w-[calc(100%+256px)] z-40 bg-white/70 backdrop-blur-md border-b border-gray-200">
          <Navbar />
        </div>

        {/* Main content area */}
        <div className="pt-24 p-8 flex-1 w-full mx-auto max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              variants={pageAnimation}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
              className="h-full w-full"
            >
              {outlet}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}