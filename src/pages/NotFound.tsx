import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => {
  return (
    <div style={{ textAlign: 'center', padding: '50px 20px' }}>
      <h1 style={{ fontSize: '4rem', color: '#0f172a', margin: '0 0 10px 0' }}>404</h1>
      <h2 style={{ color: '#475569', marginBottom: '20px' }}>Página no encontrada</h2>
      <p style={{ color: '#64748b', marginBottom: '24px' }}>La dirección a la que intentas acceder no existe en la aplicación.</p>
      <Link to="/" style={{ background: '#2563eb', color: '#fff', padding: '10px 20px', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold' }}>Volver al Inicio</Link>
    </div>
  );
};