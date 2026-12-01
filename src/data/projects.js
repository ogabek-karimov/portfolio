import todoImg from '../assets/project-todo.png'
import calculatorImg from '../assets/project-calculator.png'
import weatherImg from '../assets/project-weather.png'
import chorvabozorImg from '../assets/project-chorvabozor.png'
import sarflyImg from '../assets/project-sarfly.png'
import bilimdonImg from '../assets/project-bilimdon.png'
import questImg from '../assets/project-quest.png'

// Order here must match dict.projects.items in every language.
// code is left out for closed-source projects, demo for ones that don't run in a browser;
// label replaces the browser-bar address when there is no web demo.
export const projectMeta = [
  {
    id: 'sarfly',
    tags: ['React Native', 'Expo', 'TypeScript', 'Firebase'],
    image: sarflyImg,
    demo: '/portfolio/projects/sarfly/',
  },
  {
    id: 'fayl-tiklovchi',
    tags: ['Python', 'PySide6', 'NTFS', 'FAT32 / exFAT'],
    preview: 'recovery',
    label: 'Fayl-tiklovchi.exe',
  },
  {
    id: 'bilimdon',
    tags: ['JavaScript', 'HTML', 'CSS'],
    image: bilimdonImg,
    demo: 'https://ogabek-karimov.github.io/maktablar-uchun-test/',
    code: 'https://github.com/ogabek-karimov/maktablar-uchun-test',
  },
  {
    id: 'elon-yaratuvchi',
    tags: ['JavaScript', 'ONNX Runtime', 'Canvas'],
    preview: 'poster',
    label: 'Word → JPG',
  },
  {
    id: 'quest-student',
    tags: ['JavaScript', 'PDF.js', 'SheetJS'],
    image: questImg,
    demo: 'https://ogabek-karimov.github.io/quest_student/',
    code: 'https://github.com/ogabek-karimov/quest_student',
  },
  {
    id: 'todo',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: todoImg,
    demo: '/portfolio/projects/todo-app/',
    code: 'https://github.com/ogabek-karimov/portfolio/tree/master/public/projects/todo-app',
  },
  {
    id: 'calculator',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: calculatorImg,
    demo: '/portfolio/projects/calculator/',
    code: 'https://github.com/ogabek-karimov/portfolio/tree/master/public/projects/calculator',
  },
  {
    id: 'weather',
    tags: ['JavaScript', 'Fetch API'],
    image: weatherImg,
    demo: '/portfolio/projects/weather-app/',
    code: 'https://github.com/ogabek-karimov/portfolio/tree/master/public/projects/weather-app',
  },
  {
    id: 'chorvabozor',
    tags: ['Cloudflare Workers', 'D1', 'React'],
    image: chorvabozorImg,
    demo: 'https://chorvabozor.bek8896ok.workers.dev',
    code: 'https://github.com/ogabek-karimov/livestock-marketplace',
  },
  {
    id: 'zoom-bot',
    tags: ['Cloudflare Workers', 'Telegram Bot API', 'Cron'],
    icon: '🎥',
    code: 'https://github.com/ogabek-karimov/zoom-elon-bot',
  },
  {
    id: 'talim-bot',
    tags: ['Python', 'aiogram', 'Telegram Mini App'],
    icon: '📚',
    code: 'https://github.com/ogabek-karimov/talim-yordamchisi-bot',
  },
]

// Joins the language-independent meta with the translated title/description/chat.
export function localizeProjects(dict) {
  return projectMeta.map((meta, i) => ({ ...meta, ...dict.projects.items[i] }))
}
