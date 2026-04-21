"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Send,
  Sparkles,
  User,
  ChevronDown,
  FileText,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  BookOpen,
  Target,
  Award,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import type { Assignment, ProficiencyLevel, Submission } from "@/lib/types"
import { generateAIFeedback } from "@/lib/mock-data"

interface StudentViewProps {
  assignments: Assignment[]
  onSubmit: (submission: Omit<Submission, "id">) => void
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  AlertCircle,
  Lightbulb,
  BookOpen,
  Sparkles,
  Target,
  CheckCircle: CheckCircle2,
}

export function StudentView({ assignments, onSubmit }: StudentViewProps) {
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(
    assignments[0] || null
  )
  const [studentName, setStudentName] = useState("")
  const [level, setLevel] = useState<ProficiencyLevel>("B1")
  const [essay, setEssay] = useState("")
  const [requestAI, setRequestAI] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<Submission | null>(null)
  const [showDropdown, setShowDropdown] = useState(false)
  const [showLevelDropdown, setShowLevelDropdown] = useState(false)

  const levels: ProficiencyLevel[] = ["A1", "A2", "B1", "B2"]

  const handleSubmit = async () => {
    if (!selectedAssignment || !studentName.trim() || !essay.trim()) return

    setIsLoading(true)

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const aiResult = generateAIFeedback(essay, level)

    const submission: Omit<Submission, "id"> = {
      assignmentId: selectedAssignment.id,
      studentName: studentName.trim(),
      level,
      submittedAt: new Date(),
      originalText: essay,
      ...aiResult,
    }

    onSubmit(submission)
    setResult({ id: Date.now().toString(), ...submission })
    setIsLoading(false)
  }

  const resetForm = () => {
    setResult(null)
    setStudentName("")
    setEssay("")
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "from-emerald-400 to-teal-500"
    if (score >= 60) return "from-amber-400 to-orange-500"
    return "from-rose-400 to-pink-500"
  }

  if (result) {
return (
      <div className="min-h-screen pt-8 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-4">
              <CheckCircle2 className="w-4 h-4" />
              Submission Complete
            </div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">
              Great job, {result.studentName}!
            </h1>
            <p className="text-slate-600">
              Here&apos;s your AI-powered feedback and score
            </p>
          </motion.div>

          {/* Score Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="flex justify-center mb-8"
          >
            <div
              className={`relative w-32 h-32 rounded-full bg-gradient-to-br ${getScoreColor(
                result.score
              )} flex items-center justify-center shadow-2xl`}
            >
              <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold text-slate-800">
                    {result.score}
                  </div>
                  <div className="text-xs text-slate-500 font-medium">
                    out of 100
                  </div>
                </div>
              </div>
              <Award className="absolute -top-2 -right-2 w-10 h-10 text-amber-400 drop-shadow-lg" />
            </div>
          </motion.div>

          {/* Results Cards */}
          <div className="space-y-6">
            {/* Original Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/70 backdrop-blur-xl rounded-2xl border border-white/50 shadow-lg p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-slate-600" />
                <h3 className="font-semibold text-slate-700">Your Essay</h3>
              </div>
              <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                {result.originalText}
              </p>
            </motion.div>

            {/* AI Feedback */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-indigo-50/80 backdrop-blur-xl rounded-2xl border border-indigo-100 shadow-lg p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-5 h-5 text-indigo-600" />
                <h3 className="font-semibold text-indigo-700">AI Feedback</h3>
              </div>
              <ul className="space-y-3">
                {result.feedback.map((item, index) => {
                  const IconComponent = iconMap[item.icon] || AlertCircle
                  return (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-start gap-3 bg-white/70 rounded-xl p-4"
                    >
                      <IconComponent className="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{item.text}</span>
                    </motion.li>
                  )
                })}
              </ul>
            </motion.div>

            {/* Corrected Version */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="relative overflow-hidden rounded-2xl shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500" />
              <div className="relative p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                  <h3 className="font-semibold text-white">Polished Version</h3>
                </div>
                <p className="text-white/95 leading-relaxed whitespace-pre-wrap">
                  {result.correctedText}
                </p>
              </div>
            </motion.div>

            {/* Try Again Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex justify-center pt-4"
            >
              <Button
                onClick={resetForm}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Submit Another Essay
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-28 pb-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Assignment Selection Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-lg opacity-30" />
          <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-medium text-indigo-600 uppercase tracking-wide">
                Writing Assignment
              </span>
            </div>

            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="w-full text-left"
              >
                <p className="text-xl font-semibold text-slate-800 pr-8">
                  {selectedAssignment?.topic || "Select an assignment"}
                </p>
                <ChevronDown
                  className={`absolute right-0 top-1 w-6 h-6 text-slate-400 transition-transform ${
                    showDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-10"
                  >
                    {assignments.map((assignment) => (
                      <button
                        key={assignment.id}
                        onClick={() => {
                          setSelectedAssignment(assignment)
                          setShowDropdown(false)
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-indigo-50 transition-colors ${
                          selectedAssignment?.id === assignment.id
                            ? "bg-indigo-50 text-indigo-700"
                            : "text-slate-700"
                        }`}
                      >
                        {assignment.topic}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Loading State */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-3xl shadow-2xl p-12 text-center"
              >
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-ping opacity-30" />
                  <div className="relative w-full h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                    <Loader2 className="w-10 h-10 text-white animate-spin" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  AI is analyzing your writing...
                </h3>
                <p className="text-slate-500">
                  Checking grammar, style, and providing feedback
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/70 backdrop-blur-xl rounded-2xl border border-white/50 shadow-xl p-8"
        >
          <div className="space-y-6">
            {/* Name Input */}
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Your Name</Label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter your full name"
                  className="pl-12 h-14 text-lg bg-slate-50/50 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
                />
              </div>
            </div>

            {/* Level Dropdown */}
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">
                Proficiency Level
              </Label>
              <div className="relative">
                <button
                  onClick={() => setShowLevelDropdown(!showLevelDropdown)}
                  className="w-full h-14 px-4 flex items-center justify-between bg-slate-50/50 border border-slate-200 rounded-xl hover:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                >
                  <span className="text-lg text-slate-700">{level}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform ${
                      showLevelDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {showLevelDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-10"
                    >
                      {levels.map((l) => (
                        <button
                          key={l}
                          onClick={() => {
                            setLevel(l)
                            setShowLevelDropdown(false)
                          }}
                          className={`w-full text-left px-4 py-3 hover:bg-indigo-50 transition-colors ${
                            level === l
                              ? "bg-indigo-50 text-indigo-700"
                              : "text-slate-700"
                          }`}
                        >
                          <span className="font-medium">{l}</span>
                          <span className="ml-2 text-sm text-slate-500">
                            {l === "A1" && "- Beginner"}
                            {l === "A2" && "- Elementary"}
                            {l === "B1" && "- Intermediate"}
                            {l === "B2" && "- Upper Intermediate"}
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Essay Textarea */}
            <div className="space-y-2">
              <Label className="text-slate-700 font-medium">Your Essay</Label>
              <textarea
                value={essay}
                onChange={(e) => setEssay(e.target.value)}
                placeholder="Write your essay here..."
                rows={8}
                className="w-full px-4 py-4 text-lg bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 focus:outline-none transition-all resize-none placeholder:text-slate-400"
              />
              <p className="text-sm text-slate-500 text-right">
                {essay.length} characters
              </p>
            </div>

            {/* AI Grading Toggle */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                <div>
                  <Label className="text-slate-700 font-medium cursor-pointer">
                    Request AI Grading & Score
                  </Label>
                  <p className="text-sm text-slate-500">
                    Get instant feedback on your writing
                  </p>
                </div>
              </div>
              <Switch
                checked={requestAI}
                onCheckedChange={setRequestAI}
                className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-indigo-500 data-[state=checked]:to-purple-500"
              />
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleSubmit}
              disabled={!selectedAssignment || !studentName.trim() || !essay.trim()}
              className="w-full h-14 text-lg rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-medium shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              <Send className="w-5 h-5 mr-2" />
              Submit Assignment
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
