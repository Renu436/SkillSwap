import { Zap, Mail, MapPin, Phone, Globe, Share2, Link, ArrowRight } from 'lucide-react';
import './Footer.css';

const NAV = [
  {
    title: 'Platform',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Explore Skills', href: '#explore' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Join Community', href: '#community' },
    ],
  },
  {
    title: 'Skills',
    links: [
      { label: 'Web Development', href: '#explore' },
      { label: 'Data Science', href: '#explore' },
      { label: 'UI/UX Design', href: '#explore' },
      { label: 'Digital Marketing', href: '#explore' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#home' },
      { label: 'Blog', href: '#home' },
      { label: 'Privacy Policy', href: '#home' },
      { label: 'Terms of Service', href: '#home' },
    ],
  },
];

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <a
              href="#home"
              className="footer__logo"
              onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
            >
              <span className="footer__logo-icon" aria-hidden="true">
                <Zap size={18} strokeWidth={2.5} />
              </span>
              <span className="footer__logo-text">SkillSwap</span>
            </a>
            <p className="footer__tagline">
              A student-first platform for sharing knowledge and growing
              together. Teach what you know. Learn what you need.
            </p>
            <div className="footer__contact">
              <span className="footer__contact-item">
                <Mail size={15} aria-hidden="true" />
                hello@skillswap.edu
              </span>
              <span className="footer__contact-item">
                <Phone size={15} aria-hidden="true" />
                +91 98765 43210
              </span>
              <span className="footer__contact-item">
                <MapPin size={15} aria-hidden="true" />
                Bangalore, India
              </span>
            </div>
            <div className="footer__socials">
              {[
                { icon: Share2, label: 'Twitter' },
                { icon: Link, label: 'GitHub' },
                { icon: Globe, label: 'LinkedIn' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#home"
                  className="footer__social"
                  aria-label={label}
                  onClick={(e) => e.preventDefault()}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {NAV.map(({ title, links }) => (
            <div className="footer__col" key={title}>
              <h4 className="footer__col-title">{title}</h4>
              <nav aria-label={`${title} links`}>
                <ul className="footer__col-links">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="footer__link"
                        onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                      >
                        <ArrowRight size={12} className="footer__link-arrow" aria-hidden="true" />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} SkillSwap. Made with ❤️ for students
            everywhere.
          </p>
          <p className="footer__copy footer__copy--right">
            Built with React &amp; Vite
          </p>
        </div>
      </div>
    </footer>
  );
}
