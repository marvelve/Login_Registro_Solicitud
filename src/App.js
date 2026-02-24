import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Registro from './pages/Registro';
import Login from './pages/Login';
import Solicitud from './pages/Solicitud';
import Formularios from './pages/Formularios';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Solicitud" element={<Solicitud />} />
        <Route path="/Formularios" element={<Formularios />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
