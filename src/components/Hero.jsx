import { ArrowRight, Sparkles, Users, BookOpen } from 'lucide-react';
import './Hero.css';

const stats = [
  { icon: Users, value: '2,400+', label: 'Active Students' },
  { icon: BookOpen, value: '12+', label: 'Skill Categories' },
  { icon: Sparkles, value: '850+', label: 'Exchanges Made' },
];

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-headline">
      {/* Background decorations */}
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <Sparkles size={13} />
            Student Skill Exchange Platform
          </div>

          <h1 id="hero-headline" className="hero__headline">
            Your Skills Are{' '}
            <span className="gradient-text">Someone Else's</span>
            <br />
            Superpower
          </h1>

          <p className="hero__subtext">
            SkillSwap connects students who want to share what they know with
            students who want to learn it. Teach your strengths. Discover new
            ones. No money required — just knowledge.
          </p>

          <div className="hero__actions">
            <button
              className="btn btn--primary hero__btn"
              onClick={() => scrollTo('#explore')}
            >
              Explore Skills
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button
              className="btn btn--secondary hero__btn"
              onClick={() => scrollTo('#exchange-form')}
            >
              Share Your Skills
            </button>
          </div>

          {/* Stats strip */}
          <div className="hero__stats">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="hero__stat">
                <span className="hero__stat-icon" aria-hidden="true">
                  <Icon size={15} />
                </span>
                <span className="hero__stat-value">{value}</span>
                <span className="hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Illustration card */}
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__card hero__card--main">
            <div className="hero__card-header">
              <div className="hero__avatar hero__avatar--purple">R</div>
              <div>
                <p className="hero__card-name">Riya teaches</p>
                <p className="hero__card-skill">UI/UX Design</p>
              </div>
            </div>
            <div className="hero__swap-arrow">⇄</div>
            <div className="hero__card-header">
              <div className="hero__avatar hero__avatar--blue">A</div>
              <div>
                <p className="hero__card-name">Aarav teaches</p>
                <p className="hero__card-skill">Python Programming</p>
              </div>
            </div>
            <div className="hero__card-badge">
              <Sparkles size={12} /> Exchange in progress
            </div>
          </div>

          <div className="hero__card hero__card--floating hero__card--top-right">
            <span className="hero__card-mini-icon">🎯</span>
            <span className="hero__card-mini-text">12 skills available today</span>
          </div>

          <div className="hero__card hero__card--floating hero__card--bottom-left">
            <span className="hero__card-mini-icon">✨</span>
            <span className="hero__card-mini-text">New match found!</span>
          </div>
        </div>
      </div>
    </section>
  );
}
