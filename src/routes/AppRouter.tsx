import { Navigate, Route, Routes } from 'react-router-dom'
import { ProjectCreatePage } from '../pages/ProjectCreatePage'
import { ModuleConfigPage } from '../pages/ModuleConfigPage'
import { FieldConfigPage } from '../pages/FieldConfigPage'
import { ResultPage } from '../pages/ResultPage'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/create" replace />} />
      <Route path="/create" element={<ProjectCreatePage />} />
      <Route path="/modules" element={<ModuleConfigPage />} />
      <Route path="/fields" element={<FieldConfigPage />} />
      <Route path="/result" element={<ResultPage />} />
      <Route path="*" element={<Navigate to="/create" replace />} />
    </Routes>
  )
}

