import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './app/Layout'
import Showcase from './pages/Showcase'
import Estimator from './pages/Estimator'
import Process from './pages/Process'
import Palettes from './pages/Palettes'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Showcase />} />
          <Route path="estimator" element={<Estimator />} />
          <Route path="process" element={<Process />} />
          <Route path="palettes" element={<Palettes />} />
          <Route path="404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
