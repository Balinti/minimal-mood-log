export interface ExerciseStep {
  instruction: string
  duration: number // seconds
}

export interface Exercise {
  id: string
  name: string
  description: string
  duration: number // total seconds
  tags: string[]
  steps: ExerciseStep[]
  isPro: boolean
}

export const EXERCISES: Exercise[] = [
  {
    id: 'box-breathing',
    name: 'Box Breathing',
    description: 'A simple 4-4-4-4 breathing pattern used by Navy SEALs to stay calm under pressure.',
    duration: 60,
    tags: ['breathing', 'quick', 'anywhere'],
    steps: [
      { instruction: 'Breathe in slowly through your nose', duration: 4 },
      { instruction: 'Hold your breath', duration: 4 },
      { instruction: 'Breathe out slowly through your mouth', duration: 4 },
      { instruction: 'Hold your breath', duration: 4 },
      { instruction: 'Breathe in slowly through your nose', duration: 4 },
      { instruction: 'Hold your breath', duration: 4 },
      { instruction: 'Breathe out slowly through your mouth', duration: 4 },
      { instruction: 'Hold your breath', duration: 4 },
      { instruction: 'Breathe in slowly through your nose', duration: 4 },
      { instruction: 'Hold your breath', duration: 4 },
      { instruction: 'Breathe out slowly through your mouth', duration: 4 },
      { instruction: 'Hold your breath', duration: 4 },
      { instruction: 'Take a final deep breath and relax', duration: 4 },
    ],
    isPro: false,
  },
  {
    id: '54321-grounding',
    name: '5-4-3-2-1 Grounding',
    description: 'Ground yourself in the present moment by engaging your five senses.',
    duration: 90,
    tags: ['grounding', 'sensory', 'anxiety'],
    steps: [
      { instruction: 'Take a deep breath and look around', duration: 5 },
      { instruction: 'Name 5 things you can SEE', duration: 15 },
      { instruction: 'Name 4 things you can TOUCH', duration: 12 },
      { instruction: 'Name 3 things you can HEAR', duration: 10 },
      { instruction: 'Name 2 things you can SMELL', duration: 8 },
      { instruction: 'Name 1 thing you can TASTE', duration: 5 },
      { instruction: 'Take another deep breath', duration: 5 },
      { instruction: 'Notice how you feel now', duration: 10 },
      { instruction: 'You are here. You are safe.', duration: 20 },
    ],
    isPro: false,
  },
  {
    id: 'body-scan-quick',
    name: 'Quick Body Scan',
    description: 'A rapid check-in with different parts of your body to release tension.',
    duration: 120,
    tags: ['body', 'tension', 'awareness'],
    steps: [
      { instruction: 'Close your eyes or soften your gaze', duration: 5 },
      { instruction: 'Notice your feet on the ground', duration: 10 },
      { instruction: 'Feel your legs - release any tension', duration: 15 },
      { instruction: 'Notice your stomach and chest', duration: 15 },
      { instruction: 'Relax your shoulders - let them drop', duration: 15 },
      { instruction: 'Unclench your jaw', duration: 10 },
      { instruction: 'Soften your forehead', duration: 10 },
      { instruction: 'Notice your hands - open them if clenched', duration: 10 },
      { instruction: 'Take 3 slow breaths', duration: 15 },
      { instruction: 'Feel your whole body as one', duration: 15 },
    ],
    isPro: false,
  },
  {
    id: 'physiological-sigh',
    name: 'Physiological Sigh',
    description: 'The fastest science-backed way to calm down - double inhale, long exhale.',
    duration: 60,
    tags: ['breathing', 'quick', 'science'],
    steps: [
      { instruction: 'Inhale through your nose', duration: 3 },
      { instruction: 'Take a second shorter inhale on top', duration: 2 },
      { instruction: 'Slowly exhale through your mouth', duration: 6 },
      { instruction: 'Inhale through your nose', duration: 3 },
      { instruction: 'Take a second shorter inhale on top', duration: 2 },
      { instruction: 'Slowly exhale through your mouth', duration: 6 },
      { instruction: 'Inhale through your nose', duration: 3 },
      { instruction: 'Take a second shorter inhale on top', duration: 2 },
      { instruction: 'Slowly exhale through your mouth', duration: 6 },
      { instruction: 'Inhale through your nose', duration: 3 },
      { instruction: 'Take a second shorter inhale on top', duration: 2 },
      { instruction: 'Slowly exhale through your mouth', duration: 6 },
      { instruction: 'Return to normal breathing', duration: 16 },
    ],
    isPro: false,
  },
  {
    id: 'thought-noting',
    name: 'Thought Noting',
    description: 'Simply observe and label your thoughts without judgment.',
    duration: 90,
    tags: ['mindfulness', 'thoughts', 'meditation'],
    steps: [
      { instruction: 'Sit comfortably and close your eyes', duration: 5 },
      { instruction: 'Notice whatever thought arises', duration: 15 },
      { instruction: 'Silently label it: "thinking"', duration: 5 },
      { instruction: 'Let the thought go like a cloud passing', duration: 10 },
      { instruction: 'Notice the next thought', duration: 15 },
      { instruction: 'Label it: "thinking" or "planning" or "worrying"', duration: 5 },
      { instruction: 'Let it go', duration: 10 },
      { instruction: 'Continue noticing and labeling', duration: 20 },
      { instruction: 'Gently open your eyes', duration: 5 },
    ],
    isPro: false,
  },
  // Pro exercises
  {
    id: 'progressive-relaxation',
    name: 'Progressive Muscle Relaxation',
    description: 'Systematically tense and release muscle groups to achieve deep relaxation.',
    duration: 180,
    tags: ['body', 'relaxation', 'deep'],
    steps: [
      { instruction: 'Get comfortable and close your eyes', duration: 10 },
      { instruction: 'Tense your feet - curl your toes tightly', duration: 5 },
      { instruction: 'Release and feel the relaxation', duration: 10 },
      { instruction: 'Tense your calves', duration: 5 },
      { instruction: 'Release and notice the difference', duration: 10 },
      { instruction: 'Tense your thighs', duration: 5 },
      { instruction: 'Release completely', duration: 10 },
      { instruction: 'Tense your stomach muscles', duration: 5 },
      { instruction: 'Let go and breathe', duration: 10 },
      { instruction: 'Make fists with your hands', duration: 5 },
      { instruction: 'Release and spread your fingers', duration: 10 },
      { instruction: 'Tense your arms and shoulders', duration: 5 },
      { instruction: 'Drop them and release', duration: 10 },
      { instruction: 'Scrunch your face muscles', duration: 5 },
      { instruction: 'Release and soften', duration: 10 },
      { instruction: 'Feel your whole body relaxed', duration: 20 },
      { instruction: 'Take 3 deep breaths', duration: 15 },
      { instruction: 'Slowly open your eyes', duration: 30 },
    ],
    isPro: true,
  },
  {
    id: 'loving-kindness',
    name: 'Loving-Kindness Meditation',
    description: 'Generate feelings of warmth and compassion for yourself and others.',
    duration: 180,
    tags: ['meditation', 'compassion', 'emotional'],
    steps: [
      { instruction: 'Sit comfortably with eyes closed', duration: 10 },
      { instruction: 'Place your hand on your heart', duration: 5 },
      { instruction: 'Think: "May I be happy"', duration: 15 },
      { instruction: 'Think: "May I be healthy"', duration: 15 },
      { instruction: 'Think: "May I be safe"', duration: 15 },
      { instruction: 'Think: "May I live with ease"', duration: 15 },
      { instruction: 'Picture someone you love', duration: 10 },
      { instruction: 'Think: "May you be happy"', duration: 15 },
      { instruction: 'Think: "May you be healthy"', duration: 15 },
      { instruction: 'Think: "May you be safe"', duration: 15 },
      { instruction: 'Think: "May you live with ease"', duration: 15 },
      { instruction: 'Extend to all beings everywhere', duration: 10 },
      { instruction: 'May all beings be happy and free', duration: 15 },
      { instruction: 'Rest in this feeling of warmth', duration: 10 },
    ],
    isPro: true,
  },
  {
    id: 'worry-time',
    name: 'Contained Worry Time',
    description: 'Give yourself permission to worry fully for a set time, then stop.',
    duration: 120,
    tags: ['cognitive', 'anxiety', 'strategy'],
    steps: [
      { instruction: 'Set your intention: you will worry fully, then stop', duration: 10 },
      { instruction: 'Name your biggest worry right now', duration: 10 },
      { instruction: 'Let yourself think about it completely', duration: 30 },
      { instruction: 'What is the worst that could happen?', duration: 15 },
      { instruction: 'What would you do if that happened?', duration: 15 },
      { instruction: 'Worry time is ending in 20 seconds', duration: 10 },
      { instruction: 'Take a deep breath', duration: 5 },
      { instruction: 'Say: "Worry time is over for now"', duration: 5 },
      { instruction: 'If worries return, remind yourself: later', duration: 10 },
      { instruction: 'Take 3 grounding breaths', duration: 10 },
    ],
    isPro: true,
  },
]

export function getExercise(id: string): Exercise | undefined {
  return EXERCISES.find(e => e.id === id)
}

export function getFreeExercises(): Exercise[] {
  return EXERCISES.filter(e => !e.isPro)
}

export function getProExercises(): Exercise[] {
  return EXERCISES.filter(e => e.isPro)
}

export function getAllExercises(): Exercise[] {
  return EXERCISES
}

export const CONTEXT_TAGS = [
  { id: 'pre-meeting', label: 'Pre-meeting', emoji: '📅' },
  { id: 'post-meeting', label: 'Post-meeting', emoji: '🗣️' },
  { id: 'inbox-spiral', label: 'Inbox spiral', emoji: '📧' },
  { id: 'sunday-night', label: 'Sunday night', emoji: '🌙' },
  { id: 'commute', label: 'Commute', emoji: '🚗' },
  { id: 'other', label: 'Other', emoji: '✨' },
]

export const WHAT_HELPED_OPTIONS = [
  'Breathing focus',
  'Body awareness',
  'Grounding',
  'Mental reset',
  'Quick relief',
  'Felt supported',
]
