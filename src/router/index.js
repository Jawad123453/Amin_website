import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../Pages/HomePage.vue'
import AboutPage from '../Pages/AboutPage.vue'
import TripPage from '../Pages/TripPage.vue'
import TripInfoPage from '../Pages/TripInfoPage.vue'
import PageNotFound from '../Pages/PageNotFound.vue'
import CastlePage from '../Pages/CastlePage.vue'
import ContactPage from '../Pages/ContactPage.vue'
import MyTripPage from '../Pages/MyTripPage.vue'

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/about', name: 'About', component: AboutPage },
  { path: '/trip', name: 'Trip', component: TripPage },
  { path: '/trip/:id',name: 'TripInfoPage',component: TripInfoPage ,
  props: true},
  { path: '/:pathMatch(.*)*', name: 'Not Found', component: PageNotFound },
  { path: '/castle', name: 'Castle', component: CastlePage },
  { path: '/contact', name: 'ContactPage', component: ContactPage },
  { path: '/mytrip', name: 'MyTripPage', component: MyTripPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  linkActiveClass: 'active-link'
})

export default router