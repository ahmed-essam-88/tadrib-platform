'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
export default function LessonView({ locale, d, courseSlug, courseTitle, lesson, total, position, nextSlug, prevSlug }) {
  const key = `manhaj:${courseSlug}`;
  const [done, setDone] = useState([]); const [answers, setAnswers] = useState({}); const [score, setScore] = useState(null);
  useEffect(() => { try { const raw = localStorage.getItem(key); setDone(raw ? JSON.parse(raw) : []); } catch {} }, [key]);
  function markDone() { const next = done.includes(lesson.slug) ? done : [...done, lesson.slug]; setDone(next); try { localStorage.setItem(key, JSON.stringify(next)); } catch {} }
  function submitQuiz(e) { e.preventDefault(); if (!lesson.quiz) return; let right = 0; lesson.quiz.forEach((q, i) => { if (Number(answers[i]) === q.answer) right += 1; }); setScore({ right, total: lesson.quiz.length }); }
  const isDone = done.includes(lesson.slug);
  const paragraphs = String(lesson.body || '').split('\n\n');
  return (<section className="wrap" style={{ paddingTop: 30, paddingBottom: 70, maxWidth: 760 }}>
    <p className="muted"><Link href={`/${locale}/courses/${courseSlug}`}>← {courseTitle}</Link>{' · '}{position}/{total}{' · '}{lesson.minutes} {d.course.minutes}</p>
    <h1 style={{ marginTop: 10, fontSize: 'clamp(24px,3.4vw,34px)' }}>{lesson.title}</h1>
    <article style={{ marginTop: 18, color: 'var(--ink-2)', lineHeight: 1.85 }}>{paragraphs.map((p, i) => <p key={i} style={{ marginBottom: 14 }}>{p}</p>)}</article>
    <div style={{ marginTop: 22, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <button className="btn primary" onClick={markDone} disabled={isDone}>{isDone ? d.lesson.completed : d.lesson.done}</button>
      <span className="tag">{d.lesson.progress}: {done.length}/{total}</span>
    </div>
    {lesson.quiz ? (<form onSubmit={submitQuiz} className="card" style={{ padding: 20, marginTop: 26 }}>
      <h2 style={{ fontSize: 18 }}>{d.lesson.quiz}</h2>
      {lesson.quiz.map((q, i) => (<div key={i} className="field" style={{ marginTop: 14 }}>
        <p style={{ fontWeight: 600, marginBottom: 8 }}>{(q.q[locale] || q.q.en)}</p>
        {q.options.map((o, j) => (<label key={j} style={{ display: 'block', marginBottom: 6 }}>
          <input type="radio" name={`q${i}`} checked={Number(answers[i]) === j} onChange={() => setAnswers({ ...answers, [i]: j })} />{' '}{(o[locale] || o.en)}
        </label>))}
        {score ? <p className="muted" style={{ fontSize: 13 }}>{Number(answers[i]) === q.answer ? d.lesson.correct : d.lesson.wrong}</p> : null}
      </div>))}
      <button className="btn primary" type="submit">{d.lesson.submit}</button>
      {score ? <p style={{ marginTop: 12, fontWeight: 600 }}>{d.lesson.score}: {score.right}/{score.total}</p> : null}
    </form>) : null}
    <div style={{ marginTop: 30, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {prevSlug ? <Link className="btn" href={`/${locale}/learn/${courseSlug}/${prevSlug}`}>← {d.lesson.prev}</Link> : null}
      {nextSlug ? <Link className="btn" href={`/${locale}/learn/${courseSlug}/${nextSlug}`}>{d.lesson.next} →</Link> : null}
      <Link className="btn" href={`/${locale}/courses/${courseSlug}`}>{d.lesson.back}</Link>
    </div>
  </section>);
}
