import Link from 'next/link';
import { notFound } from 'next/navigation';
import { t, catName } from '@/lib/i18n';
import { getCourse } from '@/lib/courses';
export default async function CoursePage({ params }) {
  const { locale, slug } = await params; const d = t(locale);
  const course = await getCourse(slug); if (!course) notFound();
  const c = course[locale] || course.en;
  const mins = course.lessons.reduce((n, l) => n + (l.minutes || 0), 0);
  return (<section className="wrap" style={{ paddingTop: 36, paddingBottom: 70 }}>
    <p className="muted"><Link href={`/${locale}`}>← {d.course.back}</Link></p>
    <span className="tag">{catName(course.category, locale)}</span>
    <h1 style={{ marginTop: 12, fontSize: 'clamp(28px,4vw,44px)' }}>{c.title}</h1>
    <p style={{ color: 'var(--ink-2)', marginTop: 10, maxWidth: 640 }}>{c.desc}</p>
    <p className="meta" style={{ marginTop: 10 }}>{course.lessons.length} {d.course.lessons} · {mins} {d.course.minutes} · {d.course.level}: {(course.level[locale] || course.level.en)} · {d.course.free}</p>
    <p style={{ marginTop: 22, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <Link className="btn primary" href={`/${locale}/learn/${course.slug}/${course.lessons[0].slug}`}>{d.course.start}</Link>
      <Link className="btn" href={`/${locale}/enroll/${course.slug}`}>{d.enroll.title}</Link>
    </p>
    <h2 style={{ marginTop: 40, marginBottom: 12 }}>{d.course.curriculum}</h2>
    <ol className="curriculum">{course.lessons.map((l, i) => (
      <li key={l.slug}><Link href={`/${locale}/learn/${course.slug}/${l.slug}`}>
        <span className="num">{i + 1}</span><span className="ttl">{(l[locale] || l.en).title}</span>
        <span className="mins">{l.minutes} {d.course.minutes}</span>{l.quiz ? <span className="tag">{d.lesson.quiz}</span> : null}
      </Link></li>))}</ol>
    <div className="card" style={{ padding: 20, marginTop: 30 }}>
      <p className="muted" style={{ fontSize: 13 }}>{d.course.by}</p>
      <p style={{ fontSize: 18, fontWeight: 600 }}>{(course.instructor[locale] || course.instructor.en)}</p>
      <p className="muted" style={{ marginTop: 8 }} dir="rtl" lang="ar">{d.fullName}</p>
      <p style={{ marginTop: 10 }}><a href="tel:01203151804" dir="ltr">01203151804</a> · <a href="https://wa.me/201203151804">WhatsApp</a></p>
    </div>
  </section>);
}
