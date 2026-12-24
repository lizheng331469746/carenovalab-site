const base = (process.env.NEXT_PUBLIC_R2_BASE_URL || '').replace(/\/$/, '');

export function asset(path: string) {
  // These images ship with the app even when other assets are served from R2.
  if (path.startsWith('/images/products/mb-l01/') || path.startsWith('/images/products/launch-01/') ||
      path.startsWith('/images/products/cleansing/') || path.startsWith('/images/products/makeup-removers/') ||
      path.startsWith('/images/insights/saudi-body-mist/') ||
      path.startsWith('/images/insights/facial-cleansing-bars/')) return path;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  if (!base) return path.startsWith('/') ? path : `/${path}`;
  return `${base}/${path.replace(/^\//, '')}`;
}

