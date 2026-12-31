// Backend /api/schema/ ile uyumlu tipler.
export interface Category {
  slug: string
  name: string
  description: string
  icon: string
}

export interface GameCreated {
  game_id: string
  game_token: string
  total_questions: number
  time_limit_ms: number
}

export interface TextItem {
  id: number
  text: string
}

export interface QuestionPayload {
  position: number
  total: number
  time_limit_ms: number
  remaining_ms: number
  question: TextItem
  choices: TextItem[]
}

export interface AnswerResult {
  is_correct: boolean
  timed_out: boolean
  time_ms: number | null
  points: number
  score: number
  correct_count: number
  finished: boolean
}

export interface GameResult {
  category: string
  status: string
  score: number
  correct_count: number
  total_questions: number
  average_time_ms: number | null
  estimated_rank: number
}

export interface ScoreSaved {
  entry_id: number
  rank: number
  category_rank: number
  score: number
  in_top10: boolean
}

export interface LeaderboardRow {
  rank: number
  id: number
  player_name: string
  category: string
  score: number
  correct_count: number
}
