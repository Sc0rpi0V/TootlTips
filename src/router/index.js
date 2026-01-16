import { createRouter, createWebHistory } from 'vue-router'

// Import des pages
import Home from '@/views/Home.vue'
import MovieListView from '@/views/MovieListView.vue'
import CounterView from '@/views/CounterView.vue'
import TodosView from '@/views/TodosView.vue'
import LegalNotices from '@/views/LegalNotices.vue'
import PrivacyPolicy from '@/views/PrivacyPolicy.vue'
import QuizView from '@/views/QuizView.vue'
import ContactView from '@/views/ContactView.vue'
import WeeklyNotesView from '@/views/WeeklyNotesView.vue'
import AboutView from '@/views/AboutView.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: Home
    },
    {
        path: '/about',
        name: 'about',
        component: AboutView
    },
    {
        path: '/contact',
        name: 'contact',
        component: ContactView
    },
    {
        path: '/legalnotices',
        name: 'legalnotices',
        component: LegalNotices
    },
    {
        path: '/privacypolicy',
        name: 'privacypolicy',
        component: PrivacyPolicy
    },
    {
        path: '/movies',
        name: 'movies',
        component: MovieListView
    },
    {
        path: '/counter',
        name: 'counter',
        component: CounterView
    },
    {
        path: '/todos',
        name: 'todos',
        component: TodosView
    },
    {
        path: '/quiz',
        name: 'quiz',
        component: QuizView
    },
    {
        path: '/weekly-notes',
        name: 'weekly-notes',
        component: WeeklyNotesView
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
