import { Users, Star, MessageCircle, ArrowRight, Trophy, Heart } from 'lucide-react';
import './Community.css';

const testimonials = [
  {
    name: 'Priya Sharma',
    initials: 'PS',
    subject: 'B.Tech CSE, 3rd Year',
    quote:
      'I taught Python and learned UI/UX design in return. Best deal of my college life — SkillSwap is genuinely amazing.',
    color: 'purple',
  },
  {
    name: 'Arjun Mehra',
    initials: 'AM',
    subject: 'BBA, 2nd Year',
    quote:
      'Found someone to help me with digital marketing in exchange for my photography skills. The community here is super supportive.',
    color: 'blue',
  },
  {
    name: 'Sneha Kapoor',
    initials: 'SK',
    subject: 'B.Sc Data Science, Final Year',
    quote:
      'SkillSwap changed how I think about learning. Why pay when you can share? Finished Machine Learning basics in just 3 weeks!',
    color: 'teal',
  },
];

const stats = [
  { icon: Users, value: '2,400+', label: 'Community Members', color: 'purple' },
  { icon: Star, value: '4.9/5', label: 'Average Rating', color: 'yellow' },
  { icon: MessageCircle, value: '850+', label: 'Exchanges Completed', color: 'blue' },
  { icon: Trophy, value: '12+', label: 'Skill Categories', color: 'green' },
];

const colorMap = {
  purple: { bg: '#ede9ff', color: '#6c47ff' },
  blue: { bg: '#dbeafe', color: '#2563eb' },
  teal: { bg: '#d1fae5', color: '#059669' },
  yellow: { bg: '#fef9c3', color: '#ca8a04' },
  green: { bg: '#d1fae5', color: '#059669' },
};

export default function Community() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="community" className="section community" aria-labelledby="community-title">
      <div className="container">
        {/* Header */}
        <div className="community__header">
          <span className="section-label">
            <Heart size={12} aria-hidden="true" />
            Our community
          </span>
          <h2 id="community-title" className="section-title">Join Thousands of Students</h2>
          <p className="section-subtitle">
            SkillSwap is more than a platform — it's a movement. Students are
            turning their gaps into strengths, one exchange at a time.
          </p>
        </div>

        {/* Stats row */}
        <div className="community__stats">
          {stats.map(({ icon: Icon, value, label, color }) => {
            const style = colorMap[color];
            return (
              <div className="community__stat" key={label}>
                <span
                  className="community__stat-icon"
                  style={{ background: style.bg, color: style.color }}
                  aria-hidden="true"
                >
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <span className="community__stat-value">{value}</span>
                <span className="community__stat-label">{label}</span>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="community__testimonials">
          {testimonials.map(({ name, initials, subject, quote, color }) => {
            const style = colorMap[color];
            return (
              <div className="testimonial" key={name}>
                <div className="testimonial__quote-mark">"</div>
                <p className="testimonial__text">{quote}</p>
                <div className="testimonial__author">
                  <div
                    className="testimonial__avatar"
                    style={{ background: style.bg, color: style.color }}
                  >
                    {initials}
                  </div>
                  <div>
                    <p className="testimonial__name">{name}</p>
                    <p className="testimonial__subject">{subject}</p>
                  </div>
                  <div className="testimonial__stars" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={13} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA banner */}
        <div className="community__banner">
          <div className="community__banner-content">
            <h3 className="community__banner-title">
              Ready to join the community?
            </h3>
            <p className="community__banner-text">
              Fill out the exchange form and start your first skill swap today.
            </p>
          </div>
          <div className="community__banner-actions">
            <button
              className="btn btn--outline"
              onClick={() => scrollTo('#exchange-form')}
            >
              Share Your Skills
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button
              className="btn"
              style={{ background: '#fff', color: 'var(--color-primary)', fontWeight: 700 }}
              onClick={() => scrollTo('#explore')}
            >
              Explore Skills
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
