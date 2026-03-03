// types.ts

export interface StrapiImage {
  id: number;
  documentId?: string;
  url: string;
  alternativeText?: string;
  width?: number;
  height?: number;
}

export interface Category {
  id: number;
  documentId?: string;
  name: string;
  slug: string;
}

export interface Product {
  id: number;
  documentId?: string;
  name: string;
  slug: string;
  description: string;
  composition?: string;
  usage?: string;
  contraindications?: string;
  price: number;
  stock: number;
  sku: string;
  images: StrapiImage[];
  category?: Category;
}
