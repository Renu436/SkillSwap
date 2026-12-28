import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X, BookOpen } from 'lucide-react';
import SkillCard from './SkillCard';
import SkillModal from './SkillModal';
import { skills, CATEGORIES } from '../data/skills';
import './ExploreSkills.css';

export default function ExploreSkills() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return skills.filter((s) => {
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q);
      const matchesCategory =
        activeCategory === 'All' || s.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [query, activeCategory]);

  const hasFilters = query !== '' || activeCategory !== 'All';

  const clearFilters = () => {
    setQuery('');
    setActiveCategory('All');
  };

  return (
    <section id="explore" className="section explore" aria-labelledby="explore-title">
      <div className="container">
        {/* Header */}
        <div className="explore__header">
          <span className="section-label">
            <BookOpen size={12} aria-hidden="true" />
            Browse skills
          </span>
          <h2 id="explore-title" className="section-title">Explore Skills to Learn</h2>
          <p className="section-subtitle">
            Discover skills shared by fellow students. Search, filter, and find
            the perfect match for what you want to master.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="explore__controls">
          <div className="explore__search-wrap">
            <Search size={18} className="explore__search-icon" aria-hidden="true" />
            <input
              type="search"
              className="explore__search"
              placeholder="Search skills…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search skills"
            />
            {query && (
              <button
                className="explore__search-clear"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="explore__filters" role="group" aria-label="Filter by category">
            <SlidersHorizontal size={16} className="explore__filter-icon" aria-hidden="true" />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`explore__filter-btn${activeCategory === cat ? ' explore__filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {hasFilters && (
            <button className="explore__clear-all" onClick={clearFilters}>
              <X size={14} aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>

        {/* Results count */}
        <p className="explore__count" aria-live="polite" aria-atomic="true">
          {filtered.length === skills.length
            ? `Showing all ${skills.length} skills`
            : `${filtered.length} skill${filtered.length !== 1 ? 's' : ''} found`}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="explore__grid">
            {filtered.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
                onExplore={setSelectedSkill}
              />
            ))}
          </div>
        ) : (
          <div className="explore__empty">
            <div className="explore__empty-icon">🔍</div>
            <h3 className="explore__empty-title">No skills found</h3>
            <p className="explore__empty-text">
              No skills match "<strong>{query}</strong>"
              {activeCategory !== 'All' && ` in ${activeCategory}`}. Try a
              different search term or{' '}
              <button className="explore__empty-link" onClick={clearFilters}>
                clear your filters
              </button>
              .
            </p>
          </div>
        )}
      </div>

      {selectedSkill && (
        <SkillModal skill={selectedSkill} onClose={() => setSelectedSkill(null)} />
      )}
    </section>
  );
}
