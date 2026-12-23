export type PageId =
  | 'home'
  | 'products'
  | 'specifications'
  | 'applications'
  | 'supply-chain'
  | 'global-reach'
  | 'quote';

export interface NavPageMeta {
  id: PageId;
  label: string;
  hash: string;
}

export const PRIMARY_NAV_PAGES: NavPageMeta[] = [
  { id: 'home', label: 'Home', hash: '#/' },
  { id: 'products', label: 'Products', hash: '#/products' },
  { id: 'specifications', label: 'Specifications', hash: '#/specifications' },
  { id: 'applications', label: 'Applications', hash: '#/applications' },
  { id: 'supply-chain', label: 'Supply Chain', hash: '#/supply-chain' },
  { id: 'global-reach', label: 'Global Reach', hash: '#/global-reach' },
];

export const PAGE_HASH_MAP: Record<PageId, string> = {
  home: '#/',
  products: '#/products',
  specifications: '#/specifications',
  applications: '#/applications',
  'supply-chain': '#/supply-chain',
  'global-reach': '#/global-reach',
  quote: '#/quote',
};

export function parsePageFromHash(hash: string): PageId {
  const normalized = hash.replace(/^#\/?/, '').trim().toLowerCase();
  switch (normalized) {
    case 'products':
      return 'products';
    case 'specifications':
      return 'specifications';
    case 'applications':
      return 'applications';
    case 'supply-chain':
      return 'supply-chain';
    case 'global-reach':
      return 'global-reach';
    case 'quote':
    case 'inquiry':
      return 'quote';
    default:
      return 'home';
  }
}
