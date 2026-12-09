import Link from 'next/link';
import { t } from '@/lib/i18n';
export default function Header({ locale }) {
  const d = t(locale); const other = locale === 'ar' ? 'en' : 'ar';
  return (<header className="header"><div className="header-in">
    <Link href={`/${locale}`} className="brand">{d.brand}<span>.</span></Link>
    <nav><Link href={`/${locale}`}>{d.nav.courses}</Link><Link href={`/${locale}/about`}>{d.nav.about}</Link></nav>
    <span className="spacer" />
    <Link className="pill" href={`/${other}`}>{other === 'ar' ? 'العربية' : 'English'}</Link>
  </div></header>);
}
