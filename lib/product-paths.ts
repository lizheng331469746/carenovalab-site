export function productSlug(value: string): string {
  // Preserve existing URLs when these makeup-remover display names change.
  if (value === 'Heartleaf & Cherry Blossom Twist-Up Cleansing Balm') return 'cleansing-balm';
  if (value === 'Rose Water Micellar Makeup Remover Wipes') return 'micellar-makeup-remover';
  return value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/\s*&\s*/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function categoryPath(categorySlug: string): `/products/${string}` {
  return `/products/${categorySlug}`;
}

export function groupPath(categorySlug: string, groupName: string): `/products/${string}` {
  return `/products/${categorySlug}/${productSlug(groupName)}`;
}

export function productPath(categorySlug: string, groupName: string, productName: string): `/products/${string}` {
  return `/products/${categorySlug}/${productSlug(groupName)}/${productSlug(productName)}`;
}

export function normalizeSkincarePath(path: string): string {
  const groups: Record<string, string> = {
    'toner-treatment-pads': 'toners-facial-mists',
    'active-serums': 'serums-treatments',
    'ampoules-boosters': 'serums-treatments',
    'facial-treatment-oils': 'serums-treatments',
    'moisturizers-face-creams': 'moisturizers-creams',
    'face-masks-hydrogel-masks': 'face-masks',
    'eye-lip-treatments': 'eye-lip-care',
  };
  return path.replace(/^\/products\/skincare\/([^/]+)(?=\/|$)/, (match, group: string) => groups[group] ? `/products/skincare/${groups[group]}` : match);
}
