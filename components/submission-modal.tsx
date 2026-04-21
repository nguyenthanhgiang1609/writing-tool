"use client"

import { motion } from "framer-motion"
import {
  X,
  FileText,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  BookOpen,
  Sparkles,
  Target,
} from "lucide-react"
import type { Submission } from "@/lib/types"

interface SubmissionModalProps {
  submission: Submission
  onClose: () => void
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  AlertCircle,
  Lightbulb,
  BookOpen,
  Sparkles,
  Target,
  CheckCircle: CheckCircle2,
}

export function SubmissionModal({ submission, onClose }: SubmissionModalProps) {
  const highlightErrors = (text: string, errors: typeof submission.errors) => {
    if (!errors.length) return text

    let result = text
    errors.forEach((error) => {
      result = result.replace(
        new RegExp(error.text, "gi"),
        `<mark class="bg-rose-100 text-rose-700 px-1 rounded">${error.text}</mark>`
      )
    })
    return result
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-auto bg-white rounded-3xl shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-lg border-b border-slate-100 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-800">
                {submission.studentName}
              </h2>
              <p className="text-slate-500 mt-1">
                Level: {submission.level} • Score:{" "}
                <span
                  className={`font-semibold ${
                    submission.score >= 80
                      ? "text-emerald-600"
                      : submission.score >= 60
                      ? "text-amber-600"
                      : "text-rose-600"
                  }`}
                >
                  {submission.score}/100
                </span>
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Original Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-50 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-slate-600" />
              <h3 className="font-semibold text-slate-700">Original Text</h3>
            </div>
            <p
              className="text-slate-600 leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: highlightErrors(submission.originalText, submission.errors),
              }}
            />
          </motion.div>

          {/* AI Feedback */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-indigo-50 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-indigo-600" />
              <h3 className="font-semibold text-indigo-700">AI Feedback</h3>
            </div>
            <ul className="space-y-3">
              {submission.feedback.map((item, index) => {
                const IconComponent = iconMap[item.icon] || AlertCircle
                return (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-3 bg-white/60 rounded-xl p-4"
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
            transition={{ delay: 0.4 }}
            className="relative overflow-hidden rounded-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 opacity-90" />
            <div className="relative p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-5 h-5 text-white" />
                <h3 className="font-semibold text-white">Corrected Version</h3>
              </div>
              <p className="text-white/95 leading-relaxed">
                {submission.correctedText}
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
