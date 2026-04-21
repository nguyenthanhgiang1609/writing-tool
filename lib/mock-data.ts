import type { Assignment, Submission } from "./types"

export const initialAssignments: Assignment[] = [
  {
    id: "1",
    topic: "Describe your favorite place to visit and explain why it is special to you.",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    topic: "Write about the importance of learning a second language in today's world.",
    createdAt: new Date("2024-01-18"),
  },
  {
    id: "3",
    topic: "Discuss the advantages and disadvantages of social media for teenagers.",
    createdAt: new Date("2024-01-20"),
  },
]

export const initialSubmissions: Submission[] = [
  {
    id: "s1",
    assignmentId: "1",
    studentName: "Emma Johnson",
    level: "B1",
    submittedAt: new Date("2024-01-16"),
    score: 78,
    originalText:
      "My favorite place to visit is the beach near my grandparents house. I goes there every summer with my family. The ocean is so beautifull and peaceful. I like swimming in the warm water and collect seashells. The sunsets are amazing, they make the sky turn orange and pink. This place is special because I have many happy memorys there with my family.",
    feedback: [
      {
        icon: "AlertCircle",
        text: "Subject-verb agreement: 'I goes' should be 'I go' - remember to use the base form of the verb with 'I'.",
      },
      {
        icon: "Lightbulb",
        text: "Spelling: 'beautifull' is spelled 'beautiful' - only one 'l' at the end.",
      },
      {
        icon: "BookOpen",
        text: "Word form: 'collect' should be 'collecting' to match the parallel structure with 'swimming'.",
      },
      {
        icon: "Sparkles",
        text: "Plurals: 'memorys' should be 'memories' - words ending in 'y' change to 'ies' in plural.",
      },
    ],
    correctedText:
      "My favorite place to visit is the beach near my grandparents' house. I go there every summer with my family. The ocean is so beautiful and peaceful. I like swimming in the warm water and collecting seashells. The sunsets are amazing; they make the sky turn orange and pink. This place is special because I have many happy memories there with my family.",
    errors: [
      { text: "goes", correction: "go" },
      { text: "beautifull", correction: "beautiful" },
      { text: "collect", correction: "collecting" },
      { text: "memorys", correction: "memories" },
    ],
  },
  {
    id: "s2",
    assignmentId: "1",
    studentName: "Lucas Chen",
    level: "A2",
    submittedAt: new Date("2024-01-17"),
    score: 65,
    originalText:
      "I like go to the mountains. Its very quiet and have many trees. I walking with my dog there. The air is very fresh. I feel happy when I am in nature. Mountains is my favorite place.",
    feedback: [
      {
        icon: "AlertCircle",
        text: "Verb patterns: 'like go' should be 'like to go' or 'like going' - 'like' is followed by to-infinitive or gerund.",
      },
      {
        icon: "Lightbulb",
        text: "Contractions: 'Its' should be 'It's' (it is) - don't confuse with possessive 'its'.",
      },
      {
        icon: "BookOpen",
        text: "Subject needed: 'have many trees' should be 'there are many trees' or 'it has many trees'.",
      },
      {
        icon: "Sparkles",
        text: "Verb tense: 'I walking' should be 'I walk' (simple present for habits) or 'I go walking'.",
      },
      {
        icon: "Target",
        text: "Subject-verb agreement: 'Mountains is' should be 'Mountains are' - plural subject needs plural verb.",
      },
    ],
    correctedText:
      "I like to go to the mountains. It's very quiet and there are many trees. I walk with my dog there. The air is very fresh. I feel happy when I am in nature. Mountains are my favorite place.",
    errors: [
      { text: "like go", correction: "like to go" },
      { text: "Its", correction: "It's" },
      { text: "have many trees", correction: "there are many trees" },
      { text: "I walking", correction: "I walk" },
      { text: "Mountains is", correction: "Mountains are" },
    ],
  },
  {
    id: "s3",
    assignmentId: "2",
    studentName: "Sofia Rodriguez",
    level: "B2",
    submittedAt: new Date("2024-01-19"),
    score: 88,
    originalText:
      "Learning a second language has become increasingly important in our globalised world. Not only does it open up career opportunities, but it also allows us to connect with people from different cultures. Studies have shown that bilingual individuals often have better cognitive abilities and can multitask more effectivly. Furthermore, speaking another language enhances travel experiences and makes us more emphatic towards others. In conclusion, investing time in language learning is definately worthwhile.",
    feedback: [
      {
        icon: "Lightbulb",
        text: "Spelling: 'effectivly' should be 'effectively' - remember the '-ely' suffix after '-ive' adjectives.",
      },
      {
        icon: "Sparkles",
        text: "Word choice: 'emphatic' (showing emphasis) should be 'empathetic' (showing understanding of feelings).",
      },
      {
        icon: "AlertCircle",
        text: "Common spelling error: 'definately' should be 'definitely' - a very common mistake!",
      },
    ],
    correctedText:
      "Learning a second language has become increasingly important in our globalised world. Not only does it open up career opportunities, but it also allows us to connect with people from different cultures. Studies have shown that bilingual individuals often have better cognitive abilities and can multitask more effectively. Furthermore, speaking another language enhances travel experiences and makes us more empathetic towards others. In conclusion, investing time in language learning is definitely worthwhile.",
    errors: [
      { text: "effectivly", correction: "effectively" },
      { text: "emphatic", correction: "empathetic" },
      { text: "definately", correction: "definitely" },
    ],
  },
]

export function generateAIFeedback(
  text: string,
  level: string
): { feedback: Submission["feedback"]; correctedText: string; errors: Submission["errors"]; score: number } {
  // Simulate AI processing - in real app this would call an AI API
  const feedbackItems: Submission["feedback"] = [
    {
      icon: "CheckCircle",
      text: `Good overall structure for a ${level} level student. Your ideas are clearly organized.`,
    },
    {
      icon: "Lightbulb",
      text: "Consider adding more descriptive adjectives to make your writing more engaging.",
    },
    {
      icon: "BookOpen",
      text: "Try to vary your sentence structure - mix short and long sentences for better flow.",
    },
    {
      icon: "Sparkles",
      text: "Good use of vocabulary! Keep expanding your word choices.",
    },
  ]

  // Simple score based on text length and level
  const baseScore = Math.min(text.length / 5, 60)
  const levelBonus = { A1: 10, A2: 15, B1: 20, B2: 25 }[level as keyof typeof levelBonus] || 15
  const score = Math.min(Math.round(baseScore + levelBonus + Math.random() * 15), 100)

  return {
    feedback: feedbackItems,
    correctedText: text, // In real app, AI would provide corrections
    errors: [],
    score,
  }
}
