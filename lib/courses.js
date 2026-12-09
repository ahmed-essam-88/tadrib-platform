import { readJSON } from '@/lib/store';

export async function getCourses() {
  return readJSON('courses.json');
}

export async function getCourse(slug) {
  const list = await getCourses();
  return list.find((c) => c.slug === slug) || null;
}
