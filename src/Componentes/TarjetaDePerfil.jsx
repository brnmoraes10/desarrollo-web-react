import React from 'react';

function TarjetaDePerfil({ usuario }) {
  return (
    <div>
      <h2>Nombre: {usuario.nombre}</h2>
      <p>Profesión: {usuario.profesion}</p>
      <p>Edad: {usuario.edad}</p>
    </div>
  );
}

export default TarjetaDePerfil;
