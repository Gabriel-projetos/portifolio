import './App.css'

import { LanguageProvider } from './context/LanguageContext'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

// == Imports Paginas ==========
import Home               from './pages/home/home'
import Contato            from './pages/contato/contato';
import Trabalhos          from './pages/trabalheComigo/trabalheComigo';
import Sobre              from './pages/sobre/sobre';
import Projetos           from './pages/projetos/projetos';

import Auth               from './pages/auth/auth';
import ProtectedRoute     from './components/protectedRoute';
import Admin              from './pages/interno/admin';

// Componente auxiliar para checar a rota atual e mudar a classe do main
function MainLayout() {
  const location = useLocation();

  // Defina aqui quais rotas NÃO devem ter a borda e o comportamento de "caixinha"
  const isLandingPage = location.pathname === '/' || 
                        location.pathname === '/sobre';

  return (
    <main className={isLandingPage ? 'landing-page' : ''}>
      <div className='container-app'>
        <Routes>
          <Route path='/' element={<Trabalhos/>}/>
          <Route path='/menu' element={<Home/>}/>
          <Route path='/auth' element={<Auth/>}/>
          <Route path='/sobre' element={<Sobre/>}/>
          <Route path='/contato' element={<Contato/>}/>
          <Route path='/projetos' element={<Projetos/>}/>

          {/* --- Rotas Protegidas */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<Admin/>} />
          </Route>
        </Routes>
      </div>
    </main>
  );
}

function App() {
  return (
    <>
      <title>Gabriel Motta Rossetto</title>
      <LanguageProvider>
        <BrowserRouter>
          <MainLayout />
        </BrowserRouter>
      </LanguageProvider>
    </>
  )
}

export default App