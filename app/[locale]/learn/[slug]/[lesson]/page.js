import { notFound } from 'next/navigation';
import { t } from '@/lib/i18n';
import { getCourse } from '@/lib/courses';
import LessonView from '@/components/LessonView';
export default async function LearnPage({ params }) {
  const { locale, slug, lesson } = await params; const d = t(locale);
  const course = await getCourse(slug); if (!course) notFound();
  const i = course.lessons.findIndex((l) => l.slug === lesson); if (i < 0) notFound();
  const l = course.lessons[i];
  return (<LessonView locale={locale} d={d} courseSlug={course.slug} courseTitle={(course[locale] || course.en).title}
    lesson={{ slug: l.slug, title: (l[locale] || l.en).title, body: (l[locale] || l.en).body, quiz: l.quiz || null, minutes: l.minutes }}
    total={course.lessons.length} position={i + 1}
    nextSlug={course.lessons[i + 1] ? course.lessons[i + 1].slug : null}
    prevSlug={course.lessons[i - 1] ? course.lessons[i - 1].slug : null} />);
}
