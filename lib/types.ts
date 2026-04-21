export type ProficiencyLevel = "A1" | "A2" | "B1" | "B2"

export interface Assignment {
  id: string
  topic: string
  createdAt: Date
}

export interface Submission {
  id: string
  assignmentId: string
  studentName: string
  level: ProficiencyLevel
  submittedAt: Date
  originalText: string
  score: number
  feedback: FeedbackItem[]
  correctedText: string
  errors: ErrorHighlight[]
}

export interface FeedbackItem {
  icon: string
  text: string
}

export interface ErrorHighlight {
  text: string
  correction: string
}
