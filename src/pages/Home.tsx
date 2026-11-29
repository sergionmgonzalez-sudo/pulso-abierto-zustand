import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchCryptoPrices, cryptoMeta } from '../services/cryptoService';
import type { CryptoMetaInfo } from '../types/crypto';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { CryptoList } from '../components/CryptoList';
import { CryptoFilterForm } from '../components/CryptoFilterForm';

function mapPricesToCoins(
  data: Record<string, { usd?: number } | undefined>
): CryptoMetaInfo[] {
  return Object.entries(cryptoMeta)
    .map(([id, meta]) => {
      const price = data[id]?.usd;
      if (typeof price !== 'number') return null;
      return {
        id,
        name: meta.name,
        ticker: meta.ticker,
        icon: meta.icon,
        price,
      };
    })
    .filter((item): item is CryptoMetaInfo => item !== null);
}

export function Home() {
  // Leemos favoriteIds directamente con selector para derivar cantidad y filtrar favoritos
  const favoriteIds = useFavoritesStore((state) => state.favoriteIds);
  const favoritesCount = favoriteIds.length;

  const [coins, setCoins] = useState<CryptoMetaInfo[]>([]);
  const [searchText, setSearchText] = useState('');
  const [currencyFilter, setCurrencyFilter] = useState('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const latestRequestId = useRef(0);

  const loadPrices = useCallback(async () => {
    const requestId = ++latestRequestId.current;
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const data = await fetchCryptoPrices();
      if (requestId !== latestRequestId.current) return;
      setCoins(mapPricesToCoins(data));
    } catch {
      if (requestId !== latestRequestId.current) return;
      setErrorMsg('No se pudieron cargar las cotizaciones. Intentá nuevamente.');
      setCoins([]);
    } finally {
      if (requestId === latestRequestId.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    const requestId = ++latestRequestId.current;

    const initialLoad = async () => {
      try {
        const data = await fetchCryptoPrices();
        if (!active || requestId !== latestRequestId.current) return;
        setCoins(mapPricesToCoins(data));
        setErrorMsg(null);
      } catch {
        if (!active || requestId !== latestRequestId.current) return;
        setErrorMsg('No se pudieron cargar las cotizaciones. Intentá nuevamente.');
        setCoins([]);
      } finally {
        if (active && requestId === latestRequestId.current) {
          setIsLoading(false);
        }
      }
    };

    void initialLoad();

    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (newSearchText: string, newCurrencyFilter: string) => {
    setSearchText(newSearchText);
    setCurrencyFilter(newCurrencyFilter);
  };

  const normalizedQuery = searchText.trim().toLowerCase();
  const filteredCoins = coins.filter((coin) => {
    // Si está activado el modo favoritos, mostramos solo los IDs guardados
    if (onlyFavorites && !favoriteIds.includes(coin.id)) {
      return false;
    }

    if (currencyFilter !== 'all') {
      return coin.id === currencyFilter;
    }

    if (!normalizedQuery) return true;

    return (
      coin.name.toLowerCase().includes(normalizedQuery) ||
      coin.ticker.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <section>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '12px',
          flexWrap: 'wrap',
        }}
      >
        <h2>Cotizaciones</h2>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span>Favoritos guardados</span>

          {/* Botón para alternar entre todas las monedas y la lista de favoritos */}
          <button
            type="button"
            onClick={() => setOnlyFavorites((prev) => !prev)}
            aria-pressed={onlyFavorites}
          >
            {onlyFavorites ? 'Ver todas' : `Ver favoritos (${favoritesCount})`}
          </button>
        </div>
      </header>

      <CryptoFilterForm
        onSearch={handleSearch}
        onConsultClick={() => void loadPrices()}
        isLoading={isLoading}
      />

      {isLoading && <p role="status">Cargando cotizaciones...</p>}

      {!isLoading && errorMsg && (
        <div role="alert">
          <p>{errorMsg}</p>
          <button type="button" onClick={() => void loadPrices()}>
            Reintentar
          </button>
        </div>
      )}

      {!isLoading && !errorMsg && filteredCoins.length === 0 && (
        <p>
          {onlyFavorites
            ? 'Todavía no tenés criptomonedas marcadas como favoritas.'
            : 'No hay criptomonedas disponibles para mostrar.'}
        </p>
      )}

      {!isLoading && !errorMsg && filteredCoins.length > 0 && (
        <CryptoList coins={filteredCoins} />
      )}
    </section>
  );
}