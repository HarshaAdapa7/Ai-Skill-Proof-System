import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import Login from "../pages/auth/Login"
import DashboardLayout from "../layouts/DashboardLayout"
import Dashboard from "../pages/dashboard/Dashboard"
import Leaderboard from "../pages/dashboard/Leaderboard"

import ResumeAnalyzer from "../pages/student/ResumeAnalyzer"
import CodingPractice from "../pages/student/CodingPractice"
import InterviewAI from "../pages/student/InterviewAI"
import Roadmap from "../pages/student/Roadmap"
import SkillRadar from "../pages/student/SkillRadar"
import FraudDetection from "../pages/student/FraudDetection"

import RecruiterDashboard from "../pages/recruiter/RecruiterDashboard"
import Candidates from "../pages/recruiter/Candidates"
import Assessments from "../pages/recruiter/Assessments"
import InterviewGen from "../pages/recruiter/InterviewGen"
import SkillAnalyze from "../pages/recruiter/SkillAnalyze"
import VerifyAssign from "../pages/recruiter/VerifyAssign"
import Analytics from "../pages/recruiter/Analytics"
import Offer from "../pages/recruiter/Offer"
import SendOffer from "../pages/recruiter/SendOffer"

import ResumeFeedback from "../pages/resume/ResumeFeedback"
import ProtectedRoute from "./ProtectedRoute"

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute allowedRoles={["student", "recruiter"]}><DashboardLayout /></ProtectedRoute>}>
          {/* SHARED */}
          <Route path="resume-feedback" element={<ResumeFeedback />} />
        </Route>

        {/* STUDENT ROUTES */}
        <Route path="/" element={<ProtectedRoute allowedRoles={["student"]}><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="resume" element={<ResumeAnalyzer />} />
          <Route path="practice" element={<CodingPractice />} />
          <Route path="interview" element={<InterviewAI />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="radar" element={<SkillRadar />} />
          <Route path="fraud" element={<FraudDetection />} />
        </Route>

        {/* RECRUITER ROUTES */}
        <Route path="/" element={<ProtectedRoute allowedRoles={["recruiter"]}><DashboardLayout /></ProtectedRoute>}>
          <Route path="recruiter" element={<RecruiterDashboard />} />
          <Route path="candidates" element={<Candidates />} />
          <Route path="assessments" element={<Assessments />} />
          <Route path="interview-gen" element={<InterviewGen />} />
          <Route path="skill-analyze" element={<SkillAnalyze />} />
          <Route path="verify-assign" element={<VerifyAssign />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="offer" element={<Offer />} />
          <Route path="send-offer" element={<SendOffer />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  )
}