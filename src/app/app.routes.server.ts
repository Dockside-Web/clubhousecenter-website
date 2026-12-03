import { RenderMode, ServerRoute } from '@angular/ssr';
import { spaces } from './data/spaces';

export const serverRoutes: ServerRoute[] = [
  {
    // Build a page for every space in data/spaces.ts
    path: 'spaces/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => spaces.map(s => ({ slug: s.slug }))
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
