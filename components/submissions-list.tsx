"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  Trash2,
  User,
  Calendar,
  Award,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Assignment, Submission } from "@/lib/types"
import { SubmissionModal } from "./submission-modal"

interface SubmissionsListProps {
  assignment: Assignment
  submissions: Submission[]
  onBack: () => void
  onDeleteSubmission: (id: string) => void
}

export function SubmissionsList({
  assignment,
  submissions,
  onBack,
  onDeleteSubmission,
}: SubmissionsListProps) {
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null)

  const getLevelColor = (level: string) => {
    const colors = {
      A1: "bg-emerald-100 text-emerald-700",
      A2: "bg-teal-100 text-teal-700",
      B1: "bg-blue-100 text-blue-700",
      B2: "bg-indigo-100 text-indigo-700",
    }
    return colors[level as keyof typeof colors] || "bg-slate-100 text-slate-700"
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-600"
    if (score >= 60) return "text-amber-600"
    return "text-rose-600"
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="mb-8">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-4 -ml-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100/50 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Assignments
        </Button>

        <div className="bg-white/70 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">
            Submissions
          </h2>
          <p className="text-slate-600">{assignment.topic}</p>
        </div>
      </div>

      {/* Submissions List */}
      {submissions.length === 0 ? (
        <div className="bg-white/60 backdrop-blur-lg rounded-2xl border border-white/50 p-16 text-center">
          <User className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-slate-600 mb-2">
            No submissions yet
          </h3>
          <p className="text-slate-400">
            Share the assignment link with your students
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {submissions.map((submission, index) => (
            <motion.div
              key={submission.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
              onClick={() => setSelectedSubmission(submission)}
              className="group cursor-pointer bg-white/70 backdrop-blur-xl rounded-2xl border border-white/50 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                    <User className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-800 group-hover:text-indigo-600 transition-colors">
                      {submission.studentName}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${getLevelColor(
                          submission.level
                        )}`}
                      >
                        {submission.level}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {submission.submittedAt.toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Award className={`w-5 h-5 ${getScoreColor(submission.score)}`} />
                    <span className={`text-lg font-semibold ${getScoreColor(submission.score)}`}>
                      {submission.score}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteSubmission(submission.id)
                    }}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Submission Modal */}
      <AnimatePresence>
        {selectedSubmission && (
          <SubmissionModal
            submission={selectedSubmission}
            onClose={() => setSelectedSubmission(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
