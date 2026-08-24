import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { profileRoutes } from './data/routes'
import { NavigationPage } from './pages/NavigationPage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<NavigationPage routes={profileRoutes} />} />
        {profileRoutes.map(({ path, Component }) => (
          <Route
            element={<Component />}
            key={path}
            path={path.slice(1)}
          />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
