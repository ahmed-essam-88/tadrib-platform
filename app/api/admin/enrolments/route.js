import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { readJSON, writeJSON } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauthorised' }, { status: 401 });
  return NextResponse.json(await readJSON('enrolments.json'));
}

export async function PATCH(req) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauthorised' }, { status: 401 });
  const { id, status } = await req.json();
  const list = await readJSON('enrolments.json');
  const item = list.find((e) => e.id === id);
  if (!item) return NextResponse.json({ error: 'not found' }, { status: 404 });
  item.status = status === 'confirmed' ? 'confirmed' : 'pending';
  await writeJSON('enrolments.json', list, `enrolment ${id} ${item.status}`);
  return NextResponse.json({ enrolments: list });
}
