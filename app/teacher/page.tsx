"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { GraduationCap, Home } from "lucide-react"
import Link from "next/link"
import { TeacherDashboard } from "@/components/teacher-dashboard"
import type { Assignment, Submission } from "@/lib/types"
import { initialAssignments, initialSubmissions } from "@/lib/mock-data"

export default function TeacherPage() {
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments)
  const [submissions, setSubmissions] = useState<Submission[]>(initialSubmissions)

  const handleCreateAssignment = (topic: string) => {
    const newAssignment: Assignment = {
      id: Date.now().toString(),
      topic,
      createdAt: new Date(),
    }
    setAssignments((prev) => [newAssignment, ...prev])
  }

  const handleDeleteAssignment = (id: string) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id))
    setSubmissions((prev) => prev.filter((s) => s.assignmentId !== id))
  }

  const handleDeleteSubmission = (id: string) => {
    setSubmissions((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-40 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="pt-8 pb-4 px-4"
        >
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3 px-6 py-3 bg-white/70 backdrop-blur-xl rounded-full border border-white/50 shadow-lg shadow-indigo-500/10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <h1 className="text-lg font-bold text-slate-800">Teacher Dashboard</h1>
                <p className="text-sm text-indigo-600 font-medium">Mr.Giang&apos;s Classroom</p>
              </div>
            </div>
            
            <Link 
              href="/"
              className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-xl rounded-full border border-white/50 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-slate-600 hover:text-slate-800"
            >
              <Home className="w-4 h-4" />
              <span className="text-sm font-medium">Student View</span>
            </Link>
          </div>
        </motion.header>

        <TeacherDashboard
          assignments={assignments}
          submissions={submissions}
          onCreateAssignment={handleCreateAssignment}
          onDeleteAssignment={handleDeleteAssignment}
          onDeleteSubmission={handleDeleteSubmission}
        />
      </div>
    </main>
  )
}
