import { createRouter, createWebHistory } from 'vue-router'

import CountdownView from '../views/CountdownView.vue'
import HomeView from '../views/HomeView.vue'
import LeaderboardView from '../views/LeaderboardView.vue'
import QuestionView from '../views/QuestionView.vue'
import ResultView from '../views/ResultView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/play/:slug', name: 'countdown', component: CountdownView, props: true },
    { path: '/question', name: 'question', component: QuestionView },
    { path: '/result', name: 'result', component: ResultView },
    { path: '/leaderboard', name: 'leaderboard', component: LeaderboardView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
