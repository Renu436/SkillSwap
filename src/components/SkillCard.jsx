import { Users, ArrowRight } from 'lucide-react';
import './SkillCard.css';

const categoryColors = {
  Programming: { bg: '#ede9ff', color: '#6c47ff' },
  Design: { bg: '#fce7f3', color: '#db2777' },
  Communication: { bg: '#fef9c3', color: '#ca8a04' },
  'Data & AI': { bg: '#d1fae5', color: '#059669' },
  Media: { bg: '#dbeafe', color: '#2563eb' },
  Marketing: { bg: '#fee2e2', color: '#dc2626' },
};

export default function SkillCard({ skill, onExplore }) {
  const { icon: Icon, name, description, category, level, students } = skill;
  const catStyle = categoryColors[category] || { bg: '#f1f5f9', color: '#475569' };

  return (
    <article className="skill-card">
      <div className="skill-card__top">
        <div className="skill-card__icon-wrap" style={{ background: catStyle.bg, color: catStyle.color }} aria-hidden="true">
          <Icon size={26} strokeWidth={1.75} />
        </div>
        <span
          className="skill-card__category"
          style={{ background: catStyle.bg, color: catStyle.color }}
        >
          {category}
        </span>
      </div>

      <h3 className="skill-card__name">{name}</h3>
      <p className="skill-card__desc">{description}</p>

      <div className="skill-card__meta">
        <span className="skill-card__level">{level}</span>
        <span className="skill-card__students">
          <Users size={13} aria-hidden="true" />
          {students} students
        </span>
      </div>

      <button
        className="skill-card__btn"
        onClick={() => onExplore(skill)}
        aria-label={`Explore ${name}`}
      >
        Explore
        <ArrowRight size={15} aria-hidden="true" />
      </button>
    </article>
  );
}
