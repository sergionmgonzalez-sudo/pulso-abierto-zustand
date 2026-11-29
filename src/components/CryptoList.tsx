import type { CryptoMetaInfo } from '../types/crypto';
import { CryptoCard } from './CryptoCard';

interface CryptoListProps {
  coins: CryptoMetaInfo[];
}

export function CryptoList({ coins }: CryptoListProps) {
  return (
    // Distribuimos las tarjetas en horizontal adaptable
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '16px',
        alignItems: 'stretch',
      }}
    >
      {coins.map((coin) => (
        <CryptoCard key={coin.id} coin={coin} />
      ))}
    </div>
  );
}