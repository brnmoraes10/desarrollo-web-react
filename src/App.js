import logo from './logo.svg';
import './App.css';
import Titulo from './Componentes/Titulo';
import TarjetaDePerfil from './Componentes/TarjetaDePerfil';
import ListaDeHabilidades from './Componentes/ListaDeHabilidades';
import { useState } from 'react';

function App() {

 const usuario = {
    nombre: 'Brayan Moraes',
    profesion: 'Desarrollador Web',
    edad: 30
  };

  const [mostrarLista, setMostrarLista] = useState(true);

  const habilidades = ['React', 'JavaScript', 'HTML'];

  const toggleMostrarLista = () => {
    setMostrarLista(!mostrarLista);
  };

  return (
    <div>
      <Titulo />
      <TarjetaDePerfil usuario={usuario} />

      <button onClick={toggleMostrarLista}>
        {mostrarLista ? 'Ocultar habilidades' : 'Mostrar habilidades'}
      </button>

      {mostrarLista && <ListaDeHabilidades habilidades={habilidades} />}
    </div>
  );
}


export default App;
