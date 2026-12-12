import { Route, Routes } from 'react-router-dom'
import { useMetaPageView } from './hooks/useMetaPageView'
import BlackFriday from './pages/BlackFriday'
import BlackFridayPromo from './pages/BlackFridayPromo'
import Home from './pages/Home'
import Lancamento from './pages/Lancamento'

export default function App() {
  useMetaPageView()

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* Página 1: captação de leads para a abertura da Black Friday */}
      <Route path="/black-friday" element={<BlackFriday />} />
      {/* Página 2: oferta / planos da Black Friday */}
      <Route path="/black-friday/promo" element={<BlackFridayPromo />} />
      {/* Receita de Elite!: inscrição na live de lançamento */}
      <Route path="/lancamento" element={<Lancamento />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
