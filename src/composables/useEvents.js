import { ref } from 'vue'

const EVENTS = [
  {
    id: 1,
    title: 'Vue.js Kyiv Meetup',
    date: '2026-05-10',
    location: 'Київ, вул. Хрещатик 1',
    category: 'Технології',
    capacity: 50,
    description: 'Щомісячна зустріч спільноти Vue.js розробників. Доповіді про Composition API, Pinia та нові можливості Vue 3.',
    image: 'https://picsum.photos/seed/vue/800/400',
  },
  {
    id: 2,
    title: 'Frontend Workshop: CSS Grid & Flexbox',
    date: '2026-05-18',
    location: 'Харків, проспект Науки 14',
    category: 'Воркшоп',
    capacity: 20,
    description: 'Практичний воркшоп з сучасних технік верстки. Учасники виконають серію завдань під керівництвом ментора.',
    image: 'https://picsum.photos/seed/css/800/400',
  },
  {
    id: 3,
    title: 'JavaScript Conference 2026',
    date: '2026-06-05',
    location: 'Львів, Палац мистецтв',
    category: 'Конференція',
    capacity: 200,
    description: 'Щорічна конференція для JS розробників. 20+ доповідей, нетворкінг та виставка технологічних компаній.',
    image: 'https://picsum.photos/seed/jsconf/800/400',
  },
  {
    id: 4,
    title: 'Node.js та серверний рендеринг',
    date: '2026-06-20',
    location: 'Онлайн',
    category: 'Вебінар',
    capacity: 100,
    description: 'Вебінар про SSR у Vue 3 та Nuxt 4. Розбір продуктивності, SEO та архітектурних підходів.',
    image: 'https://picsum.photos/seed/node/800/400',
  },
]

export function useEvents() {
  const events = ref(EVENTS)

  function getById(id) {
    return events.value.find(e => e.id === Number(id)) ?? null
  }

  return { events, getById }
}
