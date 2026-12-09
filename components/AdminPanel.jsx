'use client';
import { useEffect, useState } from 'react';

export default function AdminPanel({ d, locale }) {
  const [authed, setAuthed] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState('enrolments');
  const [enrolments, setEnrolments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [course, setCourse] = useState({ enTitle: '', arTitle: '', enDesc: '', arDesc: '', category: 'web' });
  const [lesson, setLesson] = useState({ courseSlug: '', enTitle: '', arTitle: '', enBody: '', arBody: '', minutes: 10 });
  const [msg, setMsg] = useState('');

  async function load() {
    const [e, c] = await Promise.all([fetch('/api/admin/enrolments'), fetch('/api/admin/courses')]);
    if (e.status === 401) return setAuthed(false);
    setAuthed(true);
    setEnrolments(await e.json());
    setCourses(await c.json());
    if (!lesson.courseSlug && (await c.clone)) {}
  }
  useEffect(() => { load(); }, []);

  async function login(e) {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    if (!res.ok) return setError('Wrong email or password');
    setEmail(''); setPassword(''); load();
  }

  async function setStatus(id, status) {
    const res = await fetch('/api/admin/enrolments', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) });
    const json = await res.json();
    if (json.enrolments) setEnrolments(json.enrolments);
  }

  async function addCourse(e) {
    e.preventDefault();
    const res = await fetch('/api/admin/courses', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(course) });
    const json = await res.json();
    if (json.courses) { setCourses(json.courses); setCourse({ enTitle: '', arTitle: '', enDesc: '', arDesc: '', category: 'web' }); setMsg('saved'); }
    else setMsg(json.error || 'error');
  }

  async function addLesson(e) {
    e.preventDefault();
    const res = await fetch('/api/admin/courses', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...lesson, kind: 'lesson' }) });
    const json = await res.json();
    if (json.courses) { setCourses(json.courses); setLesson({ courseSlug: lesson.courseSlug, enTitle: '', arTitle: '', enBody: '', arBody: '', minutes: 10 }); setMsg('saved'); }
    else setMsg(json.error || 'error');
  }

  if (authed === null) return <p className="muted">…</p>;
  if (!authed) {
    return (
      <form onSubmit={login} style={{ maxWidth: 380 }}>
        <div className="field"><label>{d.admin.email}</label><input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div className="field"><label>{d.admin.password}</label><input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        {error ? <p className="err">{error}</p> : null}
        <button className="btn primary" type="submit">{d.admin.login}</button>
      </form>
    );
  }

  return (
    <div>
      <div className="tabs">
        <button aria-selected={tab === 'enrolments'} onClick={() => setTab('enrolments')}>{d.admin.enrolments} ({enrolments.length})</button>
        <button aria-selected={tab === 'courses'} onClick={() => setTab('courses')}>{d.admin.courses} ({courses.length})</button>
      </div>
      {msg ? <p className="muted" style={{ marginTop: 10 }}>{msg}</p> : null}

      {tab === 'enrolments' ? (
        <div style={{ marginTop: 16 }}>
          {enrolments.length === 0 ? <p className="muted">{d.admin.empty}</p> : null}
          {enrolments.map((e) => (
            <div key={e.id} className="card" style={{ padding: 16, marginBottom: 12 }}>
              <p style={{ fontWeight: 600 }}>{e.name} · {e.phone}</p>
              <p className="muted" style={{ fontSize: 13 }}>{e.courseTitle || e.courseSlug} · {e.reference || '—'} · {e.id}</p>
              <p className="muted" style={{ fontSize: 12.5 }}>{new Date(e.createdAt).toLocaleString(locale === 'ar' ? 'ar-EG' : 'en-GB')}</p>
              <p style={{ marginTop: 8 }}>
                <span className="tag">{e.status === 'confirmed' ? d.admin.confirmed : d.admin.pending}</span>{' '}
                <button className="btn" onClick={() => setStatus(e.id, e.status === 'confirmed' ? 'pending' : 'confirmed')}>
                  {e.status === 'confirmed' ? d.admin.markPending : d.admin.markConfirmed}
                </button>
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ marginTop: 16, display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
          <form onSubmit={addCourse} className="card" style={{ padding: 18 }}>
            <h3 style={{ marginBottom: 10 }}>{d.admin.newCourse}</h3>
            <div className="field"><label>{d.admin.titleEn}</label><input required value={course.enTitle} onChange={(e) => setCourse({ ...course, enTitle: e.target.value })} /></div>
            <div className="field"><label>{d.admin.titleAr}</label><input value={course.arTitle} onChange={(e) => setCourse({ ...course, arTitle: e.target.value })} /></div>
            <div className="field"><label>{d.admin.descEn}</label><input value={course.enDesc} onChange={(e) => setCourse({ ...course, enDesc: e.target.value })} /></div>
            <div className="field"><label>{d.admin.category}</label>
              <select value={course.category} onChange={(e) => setCourse({ ...course, category: e.target.value })}>
                {['web', 'data', 'business', 'design', 'language'].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <button className="btn primary" type="submit">{d.admin.save}</button>
          </form>

          <form onSubmit={addLesson} className="card" style={{ padding: 18 }}>
            <h3 style={{ marginBottom: 10 }}>{d.admin.newLesson}</h3>
            <div className="field"><label>{d.admin.course}</label>
              <select required value={lesson.courseSlug} onChange={(e) => setLesson({ ...lesson, courseSlug: e.target.value })}>
                <option value="">—</option>
                {courses.map((c) => <option key={c.slug} value={c.slug}>{(c[locale] || c.en).title}</option>)}
              </select>
            </div>
            <div className="field"><label>{d.admin.titleEn}</label><input required value={lesson.enTitle} onChange={(e) => setLesson({ ...lesson, enTitle: e.target.value })} /></div>
            <div className="field"><label>{d.admin.titleAr}</label><input value={lesson.arTitle} onChange={(e) => setLesson({ ...lesson, arTitle: e.target.value })} /></div>
            <div className="field"><label>{d.admin.bodyEn}</label><textarea rows={4} value={lesson.enBody} onChange={(e) => setLesson({ ...lesson, enBody: e.target.value })} /></div>
            <div className="field"><label>{d.admin.minutes}</label><input type="number" value={lesson.minutes} onChange={(e) => setLesson({ ...lesson, minutes: e.target.value })} /></div>
            <button className="btn primary" type="submit">{d.admin.save}</button>
          </form>
        </div>
      )}
    </div>
  );
}
