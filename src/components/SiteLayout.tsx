import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navItems } from '../data/content';

const PROJECT_REPOSITORY = 'https://github.com/NooboGreenD/HOE_U';

export function SEO({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} — HOE`;
    const metaDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (metaDescription) metaDescription.content = description;
    if (ogTitle) ogTitle.content = `${title} — HOE`;
    if (ogDescription) ogDescription.content = description;
  }, [title, description]);

  return null;
}

function ScrollReset() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const element = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = element.current;
    if (!node || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={element}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link className="brand" to="/" aria-label="HOE — на главную">
          <span className="brand-word">HOE</span>
          <span className="brand-subtitle">АРХИВ ОКОВЬЯ</span>
        </Link>

        <nav id="site-mobile-menu" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Основная навигация">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link className="nav-map-mobile" to="/mir#karta" onClick={() => setMenuOpen(false)}>
            Карта мира <ArrowUpRight size={15} strokeWidth={1.6} />
          </Link>
        </nav>

        <Link className="header-map-link" to="/mir#karta">
          <span>Карта мира</span><ArrowUpRight size={15} strokeWidth={1.6} />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="site-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div className={`mobile-menu-backdrop ${menuOpen ? 'is-visible' : ''}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top shell">
        <div className="footer-about">
          <Link to="/" className="footer-brand" aria-label="HOE — на главную">HOE<span> / ОКОВЬЕ</span></Link>
          <p>Мир не ждал твоего появления.<br />Он жил задолго до тебя.</p>
        </div>
        <div className="footer-nav-block">
          <span className="footer-label">РАЗДЕЛЫ</span>
          <div className="footer-links">
            {navItems.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          </div>
        </div>
        <div className="footer-contact">
          <span className="footer-label">АРХИВ ПРОЕКТА</span>
          <a href={PROJECT_REPOSITORY} target="_blank" rel="noreferrer">
            GitHub · HOE_U <ArrowUpRight size={15} />
          </a>
          <p>Официальные контакты и социальные каналы команды пока не указаны.</p>
        </div>
      </div>
      <div className="footer-bottom shell">
        <span>© HOE · АРХИВ МИРА</span>
        <span>«Звёздный Тлен» — рабочее название во внутренних документах.</span>
        <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          НАВЕРХ <ArrowDown className="footer-top-arrow" size={13} />
        </a>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollReset />
      <a className="skip-link" href="#main-content">К содержимому</a>
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}

export function PageHero({
  index,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  note,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  note?: string;
}) {
  return (
    <section className="page-hero">
      <img className="page-hero-image" src={image} alt={imageAlt} fetchPriority="high" />
      <div className="page-hero-shade" />
      <div className="page-hero-grid shell">
        <div className="page-hero-copy">
          <div className="eyebrow page-eyebrow"><span className="eyebrow-index">{index}</span><span>{eyebrow}</span></div>
          <h1>{title}</h1>
          <p>{description}</p>
          {note && <span className="page-hero-note">{note}</span>}
        </div>
        <div className="page-hero-caption">
          <span>АРХИВНЫЙ КАДР</span>
          <span>{imageAlt}</span>
        </div>
      </div>
      <div className="page-hero-bottom shell"><span>HOE / СВОД МИРА</span><span>ЛИСТ {index}</span></div>
    </section>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className = '',
}: {
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <div className={`section-heading ${className}`.trim()}>
      <div className="section-heading-main">
        {(index || eyebrow) && (
          <div className="eyebrow">
            {index && <span className="eyebrow-index">{index}</span>}
            {eyebrow && <span>{eyebrow}</span>}
          </div>
        )}
        <h2>{title}</h2>
      </div>
      {description && <p className="section-heading-description">{description}</p>}
    </div>
  );
}

export function ArchiveTag({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'red' | 'light' }) {
  return <span className={`archive-tag archive-tag-${tone}`}>{children}</span>;
}
