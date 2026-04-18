import { BrowserRouter } from 'react-router-dom'
import { GeneratorLayout } from './layout/GeneratorLayout'
import { AppRouter } from './routes/AppRouter'

export function App() {
  return (
    <BrowserRouter>
      <GeneratorLayout>
        <AppRouter />
      </GeneratorLayout>
    </BrowserRouter>
  )
}

