import { Search, Handshake, GraduationCap, ArrowRight } from 'lucide-react';
import './HowItWorks.css';

const steps = [
  {
    step: '01',
    icon: Search,
    title: 'Discover Skills',
    description:
      'Browse our growing catalogue of student-taught skills. Filter by category, search by name, and find exactly what you want to learn.',
    color: 'purple',
  },
  {
    step: '02',
    icon: Handshake,
    title: 'Connect with Students',
    description:
      "Fill out the exchange form to introduce yourself. Tell the community what you can teach and what you're eager to learn.",
    color: 'blue',
  },
  {
    step: '03',
    icon: GraduationCap,
    title: 'Exchange Knowledge',
    description:
      'Meet up, go online, or message each other. Teach what you know, learn what you need — both students grow together.',
    color: 'teal',
  },
];

export default function HowItWorks() {
  const scrollToForm = () => {
    const el = document.querySelector('#exchange-form');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="how-it-works" className="section how-it-works" aria-labelledby="how-it-works-title">
      <div className="container">
        <div className="how-it-works__header">
          <span className="section-label">Simple process</span>
          <h2 id="how-it-works-title" className="section-title">How SkillSwap Works</h2>
          <p className="section-subtitle">
            Three easy steps to start learning from peers and sharing your own
            expertise with the student community.
          </p>
        </div>

        <div className="how-it-works__steps">
          {steps.map(({ step, icon: Icon, title, description, color }, idx) => (
            <div key={step} className="hiw-step">
              <div className={`hiw-step__icon-wrap hiw-step__icon-wrap--${color}`} aria-hidden="true">
                <Icon size={28} strokeWidth={1.75} />
              </div>
              <span className="hiw-step__number" aria-hidden="true">{step}</span>
              <h3 className="hiw-step__title">{title}</h3>
              <p className="hiw-step__desc">{description}</p>
              {idx < steps.length - 1 && (
                <ArrowRight className="hiw-step__arrow" size={20} aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        <div className="how-it-works__cta">
          <button className="btn btn--primary" onClick={scrollToForm}>
            Start Your First Exchange
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
