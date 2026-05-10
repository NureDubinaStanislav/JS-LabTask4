import { createRouter, createWebHashHistory } from 'vue-router'
import EventListView from '../views/EventListView.vue'
import EventDetailView from '../views/EventDetailView.vue'
import RegisterView from '../views/RegisterView.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: EventListView },
    { path: '/events/:id', component: EventDetailView },
    { path: '/events/:id/register', component: RegisterView },
  ],
})
