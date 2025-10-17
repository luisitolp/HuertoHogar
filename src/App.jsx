import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import './App.css'
import "./components/pages/pages_css.css"
import Home from './components/pages/Home'
import Cart from './components/pages/Cart'
import Catalogo from './components/pages/Catalogo'
import Kart from './components/pages/Kart'
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={Home} />
        <Route path='/cart' Component={Cart} />
        <Route path='/catalogo' Component={Catalogo} />
        <Route path="/Kart"      Component={Kart} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
