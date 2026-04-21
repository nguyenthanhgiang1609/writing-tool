"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Plus,
  Copy,
  Eye,
  Trash2,
  Calendar,
  Users,
  FileText,
  Check,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Assignment, Submission } from "@/lib/types"
import { SubmissionsList } from "./submissions-list"

interface TeacherDashboardProps {
  assignments: Assignment[]
  submissions: Submission[]
  onCreateAssignment: (topic: string) => void
  onDeleteAssignment: (id: string) => void
  onDeleteSubmission: (id: string) => void
}

export function TeacherDashboard({
  assignments,
  submissions,
  onCreateAssignment,
  onDeleteAssignment,
  onDeleteSubmission,
}: TeacherDashboardProps) {
  const [newTopic, setNewTopic] = useState("")
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCreate = () => {
    if (newTopic.trim()) {
      onCreateAssignment(newTopic.trim())
      setNewTopic("")
    }
  }

  const handleCopyLink = (id: string) => {
    navigator.clipboard.writeText(`${window.location.origin}?assignment=${id}`)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const getSubmissionCount = (assignmentId: string) => {
    return submissions.filter((s) => s.assignmentId === assignmentId).length
  }

  const assignmentSubmissions = selectedAssignment
    ? submissions.filter((s) => s.assignmentId === selectedAssignment.id)
    : []

  return (
    <div className="min-h-screen pt-28 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
            Teacher Dashboard
          </h1>
          <p className="text-slate-600 text-lg">
            Create assignments and track student progress
          </p>
        </motion.div>

        {/* Create Assignment Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-500" />
            <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-slate-800">
                    Create New Assignment
                  </h2>
                  <p className="text-sm text-slate-500">
                    Enter a writing topic for your students
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Input
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  placeholder="e.g., Describe your favorite holiday tradition..."
                  className="flex-1 h-14 text-lg bg-slate-50/50 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all placeholder:text-slate-400"
                  onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                />
                <Button
                  onClick={handleCreate}
                  disabled={!newTopic.trim()}
                  className="h-14 px-8 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-medium shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Create
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Assignments Grid */}
        <AnimatePresence mode="wait">
          {selectedAssignment ? (
            <SubmissionsList
              key="submissions"
              assignment={selectedAssignment}
              submissions={assignmentSubmissions}
              onBack={() => setSelectedAssignment(null)}
              onDeleteSubmission={onDeleteSubmission}
            />
          ) : (
            <motion.div
              key="assignments"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-slate-800">
                  Your Assignments
                </h2>
                <span className="text-sm text-slate-500">
                  {assignments.length} assignment{assignments.length !== 1 ? "s" : ""}
                </span>
              </div>

              {assignments.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/60 backdrop-blur-lg rounded-2xl border border-white/50 p-16 text-center"
                >
                  <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-slate-600 mb-2">
                    No assignments yet
                  </h3>
                  <p className="text-slate-400">
                    Create your first assignment to get started
                  </p>
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {assignments.map((assignment, index) => (
                    <motion.div
                      key={assignment.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="group"
                    >
                      <div className="relative h-full bg-white/70 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-indigo-600" />
                          </div>
                          <button
                            onClick={() => onDeleteAssignment(assignment.id)}
                            className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <h3 className="text-lg font-medium text-slate-800 mb-3 line-clamp-3">
                          {assignment.topic}
                        </h3>

                        <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {assignment.createdAt.toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {getSubmissionCount(assignment.id)} submitted
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleCopyLink(assignment.id)}
                            className="flex-1 rounded-xl border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all"
                          >
                            {copiedId === assignment.id ? (
                              <>
                                <Check className="w-4 h-4 mr-1 text-emerald-500" />
                                <span className="text-emerald-600">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4 mr-1" />
                                Copy Link
                              </>
                            )}
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => setSelectedAssignment(assignment)}
                            className="flex-1 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white shadow-md hover:shadow-lg transition-all"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
