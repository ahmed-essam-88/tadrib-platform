import { NextResponse } from 'next/server';
import { readJSON, writeJSON } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, phone, courseSlug, courseTitle, ref, note } = body || {};
    if (!name || !phone || !courseSlug) {
      return NextResponse.json({ error: 'missing name, phone or course' }, { status: 400 });
    }
    const list = await readJSON('enrolments.json');
    const id = `TD-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.floor(Math.random() * 90 + 10)}`;
    const enrolment = {
      id,
      createdAt: new Date().toISOString(),
      name: String(name).slice(0, 120),
      phone: String(phone).slice(0, 40),
      courseSlug: String(courseSlug).slice(0, 80),
      courseTitle: String(courseTitle || '').slice(0, 160),
      reference: String(ref || '').slice(0, 80),
      note: String(note || '').slice(0, 300),
      status: 'pending',
    };
    list.unshift(enrolment);
    await writeJSON('enrolments.json', list, `enrolment ${id}`);
    return NextResponse.json({ id, ok: true });
  } catch (err) {
    console.error('[enrol]', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET(req) {
  const id = new URL(req.url).searchParams.get('id');
  const list = await readJSON('enrolments.json');
  const found = id ? list.find((e) => e.id === id) : null;
  if (!found) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(found);
}
