import Link from 'next/link';
import { t, categories, catName } from '@/lib/i18n';
import { getCourses } from '@/lib/courses';
import CourseCard from '@/components/CourseCard';
export default async function Home({ params, searchParams }) {
  const { locale } = await params; const sp = (await searchParams) || {};
  const d = t(locale); const q = String(sp.q || '').trim().toLowerCase(); const cat = String(sp.cat || '');
  const all = await getCourses();
  const cats = [...new Set(all.map((c) => c.category))].map((id) => ({ id, name: catName(id, locale) }));
  const list = all.filter((c) => {
    if (cat && c.category !== cat) return false;
    if (!q) return true;
    return [c.en.title, c.ar.title, c.en.desc, c.ar.desc, c.level.en, c.level.ar].join(' ').toLowerCase().includes(q);
  });
  return (<>
    <section className="hero"><div className="wrap">
      <p className="kicker">{d.hero.kicker}</p><h1>{d.hero.title}</h1><p className="sub">{d.hero.sub}</p>
      <form className="searchbar" action={`/${locale}`} method="get">
        <input name="q" defaultValue={q} placeholder={d.search.placeholder} aria-label={d.search.label} />
        {cat ? <input type="hidden" name="cat" value={cat} /> : null}
        <button className="btn primary" type="submit">{d.search.button}</button>
      </form>
      <div className="cats"><Link href={`/${locale}`} className={!cat ? 'on' : ''}>{d.filters.all}</Link>
        {cats.map((c) => <Link key={c.id} href={`/${locale}?cat=${c.id}`} className={cat === c.id ? 'on' : ''}>{c.name}</Link>)}
      </div>
    </div></section>
    <section className="wrap" style={{ paddingBottom: 70 }}>
      <h2 style={{ marginBottom: 16 }}>{list.length} {list.length === 1 ? (d.filters.resultsOne || d.filters.results) : d.filters.results}</h2>
      <div className="grid">{list.map((c) => <CourseCard key={c.slug} course={c} locale={locale} />)}</div>
    </section>
  </>);
}
