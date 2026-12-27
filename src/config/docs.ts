import { getCollection } from 'astro:content';

export const getDocs = async () => (await getCollection('docs')).sort((a, b) => a.data.order - b.data.order);
