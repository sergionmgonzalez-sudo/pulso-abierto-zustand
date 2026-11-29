import type { CryptoResponse } from '../types/crypto';

const API_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

export async function fetchCryptoPrices(): Promise<CryptoResponse> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status} ${response.statusText}`);
  }

  const data: CryptoResponse = await response.json();
  return data;
}

export const cryptoMeta: Record<string, { ticker: string; icon: string; name: string }> = {
  bitcoin: {
    name: 'Bitcoin',
    ticker: 'BTC',
    icon: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
  },
  ethereum: {
    name: 'Ethereum',
    ticker: 'ETH',
    icon: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
  },
  solana: {
    name: 'Solana',
    ticker: 'SOL',
    icon: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
  },
};