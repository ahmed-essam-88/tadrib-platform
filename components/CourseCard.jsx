import Link from 'next/link';
import { catName, t } from '@/lib/i18n';
export default function CourseCard({ course, locale }) {
  const d = t(locale); const c = course[locale] || course.en;
  const mins = course.lessons.reduce((n, l) => n + (l.minutes || 0), 0);
  return (<Link href={`/${locale}/courses/${course.slug}`} className="pcard">
    <div className="pcard-top"><span className="tag">{catName(course.category, locale)}</span></div>
    <h3>{c.title}</h3><p className="muted">{c.desc}</p>
    <p className="meta">{course.lessons.length} {d.course.lessons} · {mins} {d.course.minutes} · {d.course.free}</p>
  </Link>);
}
