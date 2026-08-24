import { DreamPage } from '../pages/DreamPage'
import { HobbyPage } from '../pages/HobbyPage'
import { HomePage } from '../pages/HomePage'

export const profileRoutes = [
  {
    path: '/home',
    label: 'Tentang Saya',
    summary: 'Nama, jurusan, kampus, dan perkenalan singkat.',
    Component: HomePage,
  },
  {
    path: '/hobby',
    label: 'Hobi',
    summary: 'Belajar teknologi baru, membuat proyek, serta menikmati film dan podcast tentang teknologi dan AI.',
    Component: HobbyPage,
  },
  {
    path: '/dream',
    label: 'Cita-cita',
    summary: 'Cita-cita menjadi software engineer di OpenAI dan mengembangkan AI yang bermanfaat.',
    Component: DreamPage,
  },
]
