export interface CryptoPrice {
  usd: number;
}

export interface CryptoResponse {
  bitcoin?: CryptoPrice;
  ethereum?: CryptoPrice;
  solana?: CryptoPrice;
  [key: string]: CryptoPrice | undefined;
}

export interface CryptoMetaInfo {
  id: string;
  name: string;
  ticker: string;
  icon: string;
  price: number;
}