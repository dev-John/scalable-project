export const parsePrice = (raw: string): number =>
  +raw.replace('$', '').replace(',', '.');
