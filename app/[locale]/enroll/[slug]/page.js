import Link from 'next/link';
import { notFound } from 'next/navigation';
import { t } from '@/lib/i18n';
import { getCourse } from '@/lib/courses';
import EnrollForm from '@/components/EnrollForm';

export default async function EnrollPage({ params }) {
  const { locale, slug } = await params;
  const d = t(locale);
  const course = await getCourse(slug);
  if (!course) notFound();
  const c = course[locale] || course.en;
  return (
    <section className="wrap" style={{ paddingTop: 34, paddingBottom: 70, maxWidth: 720 }}>
      <p className="muted"><Link href={`/${locale}/courses/${course.slug}`}>← {c.title}</Link></p>
      <h1 style={{ marginTop: 10, fontSize: 'clamp(26px,3.6vw,38px)' }}>{d.enroll.title}</h1>
      <p style={{ color: 'var(--ink-2)', marginTop: 10 }}>{d.enroll.intro}</p>
      <EnrollForm locale={locale} d={d} courseSlug={course.slug} courseTitle={c.title} />
    </section>
  );
}
