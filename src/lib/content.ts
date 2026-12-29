import { getCollection } from 'astro:content';

// Published (non-draft) posts, newest first
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
}

export const hasPosts = async () => (await getPosts()).length > 0;
