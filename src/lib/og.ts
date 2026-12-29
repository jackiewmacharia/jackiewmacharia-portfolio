import type { ReactElement } from 'react';
import satori, { type SatoriOptions } from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';

// Satori can't read WOFF2 (all Fontsource v6 ships), so the WOFF files are vendored.
// Paths are relative to the project root, where `astro build` runs.
const fonts: SatoriOptions['fonts'] = [
  { name: 'Inter', data: readFileSync('src/assets/fonts/inter-latin-400-normal.woff'), weight: 400, style: 'normal' },
  { name: 'Inter', data: readFileSync('src/assets/fonts/inter-latin-700-normal.woff'), weight: 700, style: 'normal' },
];

export async function renderOgPng(element: ReactElement): Promise<Response> {
  const svg = await satori(element, { width: 1200, height: 630, fonts });
  const png = new Uint8Array(new Resvg(svg).render().asPng());

  return new Response(png, {
    headers: {
      'Content-Type': 'image/png',
    },
  });
}
