export type Marketplace = 'Ozon' | 'Wildberries' | 'Yandex Market' | 'MegaMarket' | 'AliExpress';

export interface ProductPrice {
  marketplace: Marketplace;
  price: number;
  oldPrice?: number;
  url: string;
  rating: number;
  reviewsCount: number;
  deliveryDate: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  prices: ProductPrice[];
}
