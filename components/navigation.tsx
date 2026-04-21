"use client"

import { motion } from "framer-motion"
import { GraduationCap, BookOpen } from "lucide-react"

interface NavigationProps {
  activeView: "teacher" | "student"
  onViewChange: (view: "teacher" | "student") => void
}

export function Navigation({ activeView, onViewChange }: NavigationProps) {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="flex items-center gap-2 rounded-full bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg shadow-indigo-500/10 p-1.5">
        <NavButton
          active={activeView === "teacher"}
          onClick={() => onViewChange("teacher")}
          icon={<GraduationCap className="w-4 h-4" />}
          label="Teacher Dashboard"
        />
        <NavButton
          active={activeView === "student"}
          onClick={() => onViewChange("student")}
          icon={<BookOpen className="w-4 h-4" />}
          label="Student View"
        />
      </div>
    </motion.nav>
  )
}

interface NavButtonProps {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
}

function NavButton({ active, onClick, icon, label }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
        active
          ? "text-white"
          : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
      }`}
    >
      {active && (
        <motion.div
          layoutId="activeTab"
          className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/30"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {icon}
        {label}
      </span>
    </button>
  )
}
