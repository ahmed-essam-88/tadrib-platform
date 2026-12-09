'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function EnrollForm({ locale, d, courseSlug, courseTitle }) {
  const [form, setForm] = useState({ name: '', phone: '', note: '', ref: '' });
  const [state, setState] = useState({ busy: false, error: '', id: '' });

  async function submit(e) {
    e.preventDefault();
    setState({ busy: true, error: '', id: '' });
    const res = await fetch('/api/enrol', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, courseSlug, courseTitle }),
    });
    const json = await res.json();
    if (!res.ok) return setState({ busy: false, error: json.error || 'error', id: '' });
    setState({ busy: false, error: '', id: json.id });
  }

  if (state.id) {
    return (
      <div className="card" style={{ padding: 22, marginTop: 24 }}>
        <h2 style={{ fontSize: 20 }}>{d.enroll.done}</h2>
        <p style={{ marginTop: 8 }}>{d.enroll.doneBody}</p>
        <p style={{ marginTop: 12, fontWeight: 600 }}>{d.enroll.number}: {state.id}</p>
        <p style={{ marginTop: 14 }}><Link className="btn" href={`/${locale}/courses/${courseSlug}`}>{d.lesson.back}</Link></p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card" style={{ padding: 22, marginTop: 24 }}>
      <div className="field"><label>{d.enroll.name}</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
      <div className="field"><label>{d.enroll.phone}</label><input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
      <div className="field"><label>{d.enroll.ref}</label><input value={form.ref} onChange={(e) => setForm({ ...form, ref: e.target.value })} /></div>
      <div className="field"><label>{d.enroll.note}</label><input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /></div>
      <div className="notice" style={{ marginBottom: 14 }}>{d.enroll.pay}</div>
      {state.error ? <p className="err">{state.error}</p> : null}
      <button className="btn primary" type="submit" disabled={state.busy}>{d.enroll.submit}</button>
    </form>
  );
}
