import { getCollection } from 'astro:content';

// Published (non-draft) posts, newest first
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
}

export const hasPosts = async () => (await getPosts()).length > 0;

// Sorted by title so the order doesn't depend on the filesystem
export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.title.localeCompare(b.data.title));
}
