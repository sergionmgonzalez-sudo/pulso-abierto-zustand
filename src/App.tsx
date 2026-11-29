import { Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import { Detail } from './pages/Detail';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f8fafc', color: '#1e293b', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ background: '#0f172a', color: '#fff', padding: '1rem 16px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', boxSizing: 'border-box' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.2rem' }}>Pulso Abierto</Link>
          <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Módulo React & TypeScript</span>
        </div>
      </header>
      
      <main style={{ flex: 1, maxWidth: '1100px', width: '100%', margin: '0 auto', padding: '24px 16px', boxSizing: 'border-box' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/criptomonedas/:id" element={<Detail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer style={{ background: '#0f172a', color: '#94a3b8', padding: '24px 20px', textAlign: 'center', fontSize: '0.85rem' }}>
        <p style={{ margin: 0 }}>© {new Date().getFullYear()} Pulso Abierto </p>
      </footer>
    </div>
  );
}

export default App;