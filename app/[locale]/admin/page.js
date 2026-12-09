import { t } from '@/lib/i18n';
import AdminPanel from '@/components/AdminPanel';

export default async function AdminPage({ params }) {
  const { locale } = await params;
  const d = t(locale);
  return (
    <section className="wrap" style={{ paddingTop: 34, paddingBottom: 70 }}>
      <h1 style={{ fontSize: 'clamp(24px,3.4vw,34px)', marginBottom: 18 }}>{d.admin.title}</h1>
      <AdminPanel d={d} locale={locale} />
    </section>
  );
}
