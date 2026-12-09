import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { readJSON, writeJSON } from '@/lib/store';

export const dynamic = 'force-dynamic';

const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauthorised' }, { status: 401 });
  return NextResponse.json(await readJSON('courses.json'));
}

export async function POST(req) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauthorised' }, { status: 401 });
  const body = await req.json();
  const list = await readJSON('courses.json');
  if (body.kind === 'lesson') {
    const course = list.find((c) => c.slug === body.courseSlug);
    if (!course) return NextResponse.json({ error: 'course not found' }, { status: 404 });
    const lesson = {
      slug: slugify(body.enTitle) || `lesson-${course.lessons.length + 1}`,
      en: { title: String(body.enTitle || '').slice(0, 120), body: String(body.enBody || '').slice(0, 4000) },
      ar: { title: String(body.arTitle || body.enTitle || '').slice(0, 120), body: String(body.arBody || body.enBody || '').slice(0, 4000) },
      minutes: Number(body.minutes) || 10,
    };
    course.lessons.push(lesson);
    await writeJSON('courses.json', list, `add lesson to ${course.slug}`);
    return NextResponse.json({ courses: list });
  }
  const slug = slugify(body.enTitle);
  if (!slug) return NextResponse.json({ error: 'title required' }, { status: 400 });
  if (list.some((c) => c.slug === slug)) return NextResponse.json({ error: 'course exists' }, { status: 409 });
  const course = {
    slug,
    category: body.category || 'web',
    level: { en: 'Beginner', ar: 'مبتدئ' },
    instructor: { en: 'Ahmed Essam', ar: 'احمد عصام' },
    hours: 1,
    en: { title: String(body.enTitle).slice(0, 120), desc: String(body.enDesc || '').slice(0, 240), long: String(body.enDesc || '').slice(0, 600) },
    ar: { title: String(body.arTitle || body.enTitle).slice(0, 120), desc: String(body.arDesc || body.enDesc || '').slice(0, 240), long: String(body.arDesc || body.enDesc || '').slice(0, 600) },
    lessons: [],
  };
  list.push(course);
  await writeJSON('courses.json', list, `add course ${slug}`);
  return NextResponse.json({ courses: list });
}
