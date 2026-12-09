'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function EnrollForm({ locale, d, courseSlug, courseTitle }) {
    const [state, setState] = useState({ busy: false, error: '', id: '' });

  async function submit(e) {
    e.preventDefault();
    setState({ busy: true, error: '', id: '' });
    const res = await fetch('/api/enrol', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseSlug, courseTitle }),
    });
    const json = await res.json();
    if (!res.ok) return setState({ busy: false, error: json.error || 'error', id: '' });
    setState({ busy: false, error: '', id: json.id });
  }

  if (state.id) {
    const waText = `${d.enroll.waHello} ${state.id}\n${courseTitle}\n\n${d.enroll.waMine}:`;
    const waLink = `https://wa.me/201203151804?text=${encodeURIComponent(waText)}`;
    return (
      <div className="card" style={{ padding: 22, marginTop: 24 }}>
        <h2 style={{ fontSize: 20 }}>{d.enroll.done}</h2>
        <p style={{ marginTop: 8 }}>{d.enroll.doneBody}</p>
        <p style={{ marginTop: 12, fontWeight: 600 }}>{d.enroll.number}: {state.id}</p>
        <p style={{ marginTop: 14 }}><a className="btn primary" href={waLink} target="_blank" rel="noopener noreferrer">{d.enroll.waBtn}</a></p>
        <p style={{ marginTop: 14 }}><Link className="btn" href={`/${locale}/courses/${courseSlug}`}>{d.lesson.back}</Link></p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card" style={{ padding: 22, marginTop: 24 }}>
      <div className="notice" style={{ marginBottom: 14 }}>{d.enroll.pay}</div>
      {state.error ? <p className="err">{state.error}</p> : null}
      <button className="btn primary" type="submit" disabled={state.busy}>{d.enroll.submit}</button>
    </form>
  );
}
