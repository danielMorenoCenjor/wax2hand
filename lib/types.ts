export type Jacket = {
  id: string;
  lot: string;
  title: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  size?: string;
  condition?: string;
  description?: string;
  url: string;
  images: string[];
  sellerId: string;
  sellerName?: string;
  sellerUrl?: string;
  createdAt?: string;
  scrapedAt: string;
  status: 'available' | 'reserved' | 'sold';
};

export type Catalogue = {
  generatedAt: string;
  filterKeyword: string;
  domain: string;
  count: number;
  jackets: Jacket[];
};
