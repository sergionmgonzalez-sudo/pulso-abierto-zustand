import { useParams, Link } from 'react-router-dom';
import { cryptoMeta } from '../services/cryptoService';
import { isCoinFavorite, useFavoritesStore } from '../store/useFavoritesStore';

export function Detail() {
  const { id } = useParams<{ id: string }>();
  const coinId = id ?? '';
  const meta = coinId ? cryptoMeta[coinId] : undefined;

  const isFavorite = useFavoritesStore((state) =>
    isCoinFavorite(state.favoriteIds, coinId)
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  if (!meta) {
    return (
      <section>
        <p>No se encontraron datos para esta criptomoneda.</p>
        <Link to="/">Volver al listado</Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/">← Volver al listado</Link>
      <h2>
        {meta.name} ({meta.ticker})
      </h2>
      <img src={meta.icon} alt={meta.name} width={48} height={48} />

      <button
        type="button"
        onClick={() => toggleFavorite(coinId)}
        aria-pressed={isFavorite}
      >
        {isFavorite ? '★ Quitar de favoritos' : '☆ Agregar a favoritos'}
      </button>
    </section>
  );
}