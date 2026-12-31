import { api } from './client'
import type {
  AnswerResult,
  Category,
  GameCreated,
  GameResult,
  LeaderboardRow,
  QuestionPayload,
  ScoreSaved,
} from './types'

const auth = (token: string) => ({ headers: { 'X-Game-Token': token } })

export const getCategories = async () => (await api.get<Category[]>('/categories/')).data

export const startGame = async (category: string) =>
  (await api.post<GameCreated>('/games/', { category, platform: 'web' })).data

export const nextQuestion = async (id: string, token: string) =>
  (await api.post<QuestionPayload>(`/games/${id}/next/`, null, auth(token))).data

export const sendAnswer = async (
  id: string,
  token: string,
  questionId: number,
  choiceId: number | null,
) =>
  (
    await api.post<AnswerResult>(
      `/games/${id}/answer/`,
      { question_id: questionId, choice_id: choiceId },
      auth(token),
    )
  ).data

export const getResult = async (id: string, token: string) =>
  (await api.get<GameResult>(`/games/${id}/result/`, auth(token))).data

export const saveScore = async (id: string, token: string, playerName: string) =>
  (await api.post<ScoreSaved>(`/games/${id}/score/`, { player_name: playerName }, auth(token))).data

export const getLeaderboard = async (category: string) =>
  (await api.get<LeaderboardRow[]>('/leaderboard/', { params: { category } })).data
