import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import RamPattern from '../components/RamPattern.vue'
import HolyGrail from '../components/HolyGrail.vue'
import FullBleed from '../components/FullBleed.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/ram', name: 'RamPattern', component: RamPattern },
  { path: '/holygrail', name: 'HolyGrail', component: HolyGrail },
  { path: '/fullbleed', name: 'FullBleed', component: FullBleed }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router