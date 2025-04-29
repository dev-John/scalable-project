export enum CacheKeysEnum {
  CURRENCIES = 'inMemoryCache:currencies',
}

export enum CacheKeysTTLEnum {
  CURRENCIES = 1000 * 60 * 60 * 24, // 24h
}
