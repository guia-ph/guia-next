import type { MetadataRoute } from 'next';

/* Served at /manifest.webmanifest; Next links it from every page. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Guia — Remote engineers and operators from the Philippines',
    short_name: 'Guia',
    description:
      'Philippine-based engineers, technical VAs and admin professionals who keep your hours and report into your team.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f2f2f3',
    theme_color: '#5980a6',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
