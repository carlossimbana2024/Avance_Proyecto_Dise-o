// src/App.jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Register from './components/Register';
import Login from './components/Login';
import Contacto from './components/Contacto';
import SobreNosotros from './components/SobreNosotros';

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <div className="logo">🏋️‍♂️ Polygym</div> {/* Logo placeholder */}
        <div className="nav-links">
          <Link to="/">Inicio</Link> | 
          <Link to="/register">Registrarse</Link> | 
          <Link to="/login">Acceso</Link> | 
          <Link to="/contacto">Contáctanos</Link> | 
          <Link to="/sobre-nosotros">Sobre Nosotros</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;