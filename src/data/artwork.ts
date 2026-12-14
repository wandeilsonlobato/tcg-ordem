/**
 * Adaptador de ilustrações — único ponto que conhece o empacotador (Vite).
 * Numa migração para Next.js, só este arquivo muda.
 * As ilustrações vivem em assets/illustrations/ e são arquivos independentes, sem texto (ART-10).
 */

const files = import.meta.glob('../../assets/illustrations/**/*.{svg,png,jpg,jpeg,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const byPath = new Map<string, string>();
for (const [key, url] of Object.entries(files)) {
  const relative = key.split('/assets/illustrations/')[1];
  if (relative) byPath.set(relative, url);
}

export function artworkUrl(path: string): string | undefined {
  return byPath.get(path);
}
