import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { createElement } from 'react';
import OgImage from '../../components/OgImage';
import { renderOgPng } from '../../lib/og';

type Props = { post: CollectionEntry<'blog'> };

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.map(post => ({
    params: { slug: post.id },
    props: { post },
  }));
};

export const GET: APIRoute<Props> = ({ props: { post } }) =>
  renderOgPng(
    createElement(OgImage, {
      title: post.data.title,
      description: post.data.description,
      tags: post.data.tags,
    }),
  );
