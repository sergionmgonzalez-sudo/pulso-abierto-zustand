import { Link } from 'react-router-dom';
import type { CryptoMetaInfo } from '../types/crypto';
import { isCoinFavorite, useFavoritesStore } from '../store/useFavoritesStore';

interface CryptoCardProps {
  coin: CryptoMetaInfo;
}

export function CryptoCard({ coin }: CryptoCardProps) {
  // Evitamos leer coin.id si coin llegara indefinido
  const coinId = coin?.id ?? '';
  const isFavorite = useFavoritesStore((state) =>
    isCoinFavorite(state.favoriteIds, coinId)
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  // Si no hay datos de la criptomoneda, no renderizamos la tarjeta
  if (!coin) return null;

  // Alternamos el estado de favorito evitando que el clic dispare la navegación del enlace
  const handleToggleFavorite = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(coin.id);
  };

  return (
    <article
      style={{
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        padding: '16px',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '12px',
      }}
    >
      {/* Encabezado en horizontal con ícono, nombre y botón de favorito */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src={coin.icon} alt={coin.name} width={32} height={32} />
          <div>
            <h3 style={{ margin: 0 }}>{coin.name}</h3>
            <span>{coin.ticker}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleFavorite}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite ? `Quitar ${coin.name} de favoritos` : `Agregar ${coin.name} a favoritos`
          }
        >
          {isFavorite ? '★ Favorito' : '☆ Favorito'}
        </button>
      </div>

      {/* Precio y enlace al detalle alineados en horizontal */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <strong>${coin.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong>
        {/* Ruta alineada con /criptomonedas/:id definida en App.tsx */}
        <Link to={`/criptomonedas/${coin.id}`}>Ver detalle</Link>
      </div>
    </article>
  );
}