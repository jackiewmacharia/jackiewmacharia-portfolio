import type { APIRoute } from 'astro';
import { createElement } from 'react';
import OgImage from '../components/OgImage';
import { renderOgPng } from '../lib/og';

export const GET: APIRoute = () =>
  renderOgPng(
    createElement(OgImage, {
      title: 'Jackie Macharia',
      description: 'Senior Software Engineer building great user experiences.',
      variant: 'site',
    }),
  );
