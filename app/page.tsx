"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { PenLine } from "lucide-react"
import { StudentView } from "@/components/student-view"
import type { Assignment, Submission } from "@/lib/types"
import { initialAssignments, initialSubmissions } from "@/lib/mock-data"

export default function Home() {
  const [assignments] = useState<Assignment[]>(initialAssignments)
  const [submissions, setSubmissions] = useState<Submission[]>(initialSubmissions)

  const handleSubmitEssay = (submission: Omit<Submission, "id">) => {
    const newSubmission: Submission = {
      id: Date.now().toString(),
      ...submission,
    }
    setSubmissions((prev) => [newSubmission, ...prev])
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
        {/* Header with Tagline */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="pt-8 pb-4 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/70 backdrop-blur-xl rounded-full border border-white/50 shadow-lg shadow-indigo-500/10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <PenLine className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-lg font-bold text-slate-800">WriteRight</h1>
              <p className="text-sm text-indigo-600 font-medium">Time to write for Mr.Giang&apos;s students</p>
            </div>
          </div>
        </motion.header>

        <StudentView assignments={assignments} onSubmit={handleSubmitEssay} />
      </div>
    </main>
  )
}
