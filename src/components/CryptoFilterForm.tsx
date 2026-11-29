import React, { useState } from 'react';
import { z } from 'zod';

const filterSchema = z.object({
  searchText: z.string().trim(),
  currencyFilter: z.enum(['all', 'bitcoin', 'ethereum', 'solana']),
}).refine(
  (data) => {
    if (data.currencyFilter === 'all') {
      return data.searchText === '' || data.searchText.length >= 2;
    }
    return true;
  },
  {
    message: 'El término de búsqueda debe tener al menos 2 caracteres.',
    path: ['searchText'],
  }
);

interface CryptoFilterFormProps {
  onSearch: (searchText: string, currencyFilter: string) => void;
  onConsultClick: () => void;
  isLoading: boolean;
}

export const CryptoFilterForm: React.FC<CryptoFilterFormProps> = ({ onSearch, onConsultClick, isLoading }) => {
  const [searchText, setSearchText] = useState('');
  const [currencyFilter, setCurrencyFilter] = useState('all');
  const [errors, setErrors] = useState<{ searchText?: string; currencyFilter?: string }>({});

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = e.target.value;
    setCurrencyFilter(selectedValue);
    
    if (selectedValue !== 'all') {
      setSearchText('');
      setErrors({});
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = filterSchema.safeParse({ searchText, currencyFilter });

    if (!result.success) {
      const fieldErrors = result.error.format();
      setErrors({
        searchText: fieldErrors.searchText?._errors[0],
        currencyFilter: fieldErrors.currencyFilter?._errors[0],
      });
      return;
    }

    setErrors({});
    onSearch(result.data.searchText, result.data.currencyFilter);
    onConsultClick();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '20px', background: '#f8f9fa', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', boxSizing: 'border-box', width: '100%' }}>
      
      {/* Grilla simétrica de 2 columnas con ancho 100% */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '16px', width: '100%', boxSizing: 'border-box' }}>
        
        {/* Columna 1: Campo de búsqueda */}
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', boxSizing: 'border-box' }}>
          <label htmlFor="search-input" style={{ fontWeight: '600', marginBottom: '6px', color: currencyFilter !== 'all' ? '#94a3b8' : '#1e293b', fontSize: '0.9rem', textAlign: 'left' }}>
            Filtrar por nombre:
          </label>
          <input
            id="search-input"
            type="text"
            value={searchText}
            disabled={currencyFilter !== 'all'}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder={currencyFilter !== 'all' ? 'Deshabilitado (moneda específica en uso)' : 'Ej: bitcoin...'}
            style={{ 
              width: '100%', 
              height: '42px', 
              padding: '0 12px', 
              borderRadius: '6px', 
              border: '1px solid #cbd5e1', 
              fontSize: '0.95rem', 
              boxSizing: 'border-box', 
              backgroundColor: currencyFilter !== 'all' ? '#f1f5f9' : '#fff',
              color: currencyFilter !== 'all' ? '#94a3b8' : '#1e293b',
              cursor: currencyFilter !== 'all' ? 'not-allowed' : 'text'
            }}
          />
          {errors.searchText && <span style={{ color: '#dc2626', fontSize: '0.8rem', marginTop: '4px', textAlign: 'left' }}>⚠️ {errors.searchText}</span>}
        </div>

        {/* Columna 2: Selector de moneda */}
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', boxSizing: 'border-box' }}>
          <label htmlFor="currency-select" style={{ fontWeight: '600', marginBottom: '6px', color: '#1e293b', fontSize: '0.9rem', textAlign: 'left' }}>
            Moneda específica:
          </label>
          <select
            id="currency-select"
            value={currencyFilter}
            onChange={handleCurrencyChange}
            style={{ 
              width: '100%', 
              height: '42px', 
              padding: '0 12px', 
              borderRadius: '6px', 
              border: '1px solid #cbd5e1', 
              fontSize: '0.95rem', 
              boxSizing: 'border-box', 
              backgroundColor: '#fff',
              color: '#1e293b'
            }}
          >
            <option value="all">Todas las disponibles</option>
            <option value="bitcoin">Bitcoin (BTC)</option>
            <option value="ethereum">Ethereum (ETH)</option>
            <option value="solana">Solana (SOL)</option>
          </select>
        </div>

      </div>

      <div>
        <button type="submit" disabled={isLoading} style={{ background: '#2563eb', color: '#fff', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.95rem' }}>
          {isLoading ? 'Consultando...' : 'Consultar Cotizaciones'}
        </button>
      </div>
    </form>
  );
};