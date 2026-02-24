import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../imagenes/Logo_interivalle.jpg';
import '../styles/Global.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    
    <div className="page-container">
    <div className="card">

      <div className="logo-container">
      <img src={logo} className="logo-interivalle" />
    </div>

    <h2 className="titulo">Bienvenido</h2>
    
      <div >
        <button className="btn btn-primary" onClick={() => navigate('/registro')}>
          Registrarse
        </button>

        <button className="btn btn-secondary" onClick={() => navigate('/login')}>
          Iniciar Sesión
        </button>
      </div>
    </div>
    </div>
  );
};

export default Home;
