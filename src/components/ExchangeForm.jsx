import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, User, Mail, Lightbulb, BookOpen, MessageSquare } from 'lucide-react';
import { skills } from '../data/skills';
import './ExchangeForm.css';

const INITIAL_STATE = {
  fullName: '',
  email: '',
  skillTeach: '',
  skillLearn: '',
  message: '',
};

const INITIAL_ERRORS = {
  fullName: '',
  email: '',
  skillTeach: '',
  skillLearn: '',
};

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ExchangeForm() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = { ...INITIAL_ERRORS };
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!form.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!validateEmail(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.skillTeach) newErrors.skillTeach = 'Please select a skill you can teach.';
    if (!form.skillLearn) newErrors.skillLearn = 'Please select a skill you want to learn.';
    return newErrors;
  };

  const hasErrors = (errs) => Object.values(errs).some(Boolean);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (hasErrors(newErrors)) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      // Persist to localStorage
      const existing = JSON.parse(localStorage.getItem('skillswap_submissions') || '[]');
      const entry = { ...form, id: Date.now(), submittedAt: new Date().toISOString() };
      localStorage.setItem('skillswap_submissions', JSON.stringify([...existing, entry]));

      setLoading(false);
      setSubmitted(true);
      setForm(INITIAL_STATE);
      setErrors(INITIAL_ERRORS);
    }, 800);
  };

  if (submitted) {
    return (
      <section id="exchange-form" className="section exchange-form-section" aria-labelledby="exchange-form-title">
        <div className="container">
          <div className="exchange-success">
            <div className="exchange-success__icon">
              <CheckCircle size={48} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h2 id="exchange-form-title" className="exchange-success__title">You're in the community!</h2>
            <p className="exchange-success__text">
              Your skill exchange request has been saved. We'll match you with
              students who complement your skills. Keep an eye on your inbox!
            </p>
            <button
              className="btn btn--primary"
              onClick={() => setSubmitted(false)}
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="exchange-form" className="section exchange-form-section" aria-labelledby="exchange-form-title">
      <div className="container">
        <div className="exchange-form__layout">
          {/* Info panel */}
          <div className="exchange-form__info">
            <span className="section-label">Get involved</span>
            <h2 id="exchange-form-title" className="section-title">Start Your Skill Exchange</h2>
            <p className="section-subtitle">
              Tell us what you can teach and what you want to learn. We'll
              connect you with the right students in the community.
            </p>

            <ul className="exchange-form__perks">
              {[
                { icon: Lightbulb, text: 'Share your unique expertise' },
                { icon: BookOpen, text: 'Learn any skill for free' },
                { icon: CheckCircle, text: 'Get matched with peers fast' },
                { icon: MessageSquare, text: 'Flexible schedule, any format' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="exchange-form__perk">
                  <span className="exchange-form__perk-icon" aria-hidden="true">
                    <Icon size={15} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="exchange-form__card">
            <form
              className="exchange-form__form"
              onSubmit={handleSubmit}
              noValidate
            >
              {/* Full name */}
              <div className={`form-field${errors.fullName ? ' form-field--error' : ''}`}>
                <label htmlFor="fullName" className="form-label">
                  Full Name
                </label>
                <div className="form-input-wrap">
                  <User size={16} className="form-input-icon" aria-hidden="true" />
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className="form-input"
                    placeholder="Your full name"
                    value={form.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                    aria-required="true"
                    aria-invalid={errors.fullName ? 'true' : undefined}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                  />
                </div>
                {errors.fullName && (
                  <p id="error-fullName" className="form-error" role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className={`form-field${errors.email ? ' form-field--error' : ''}`}>
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <div className="form-input-wrap">
                  <Mail size={16} className="form-input-icon" aria-hidden="true" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="you@university.edu"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                </div>
                {errors.email && (
                  <p id="error-email" className="form-error" role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Skill I can teach */}
              <div className={`form-field${errors.skillTeach ? ' form-field--error' : ''}`}>
                <label htmlFor="skillTeach" className="form-label">
                  Skill I Can Teach
                </label>
                <div className="form-input-wrap">
                  <Lightbulb size={16} className="form-input-icon" aria-hidden="true" />
                  <select
                    id="skillTeach"
                    name="skillTeach"
                    className="form-input form-select"
                    value={form.skillTeach}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={errors.skillTeach ? 'true' : undefined}
                    aria-describedby={errors.skillTeach ? 'error-skillTeach' : undefined}
                  >
                    <option value="">Select a skill to teach…</option>
                    {skills.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.skillTeach && (
                  <p id="error-skillTeach" className="form-error" role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    {errors.skillTeach}
                  </p>
                )}
              </div>

              {/* Skill I want to learn */}
              <div className={`form-field${errors.skillLearn ? ' form-field--error' : ''}`}>
                <label htmlFor="skillLearn" className="form-label">
                  Skill I Want to Learn
                </label>
                <div className="form-input-wrap">
                  <BookOpen size={16} className="form-input-icon" aria-hidden="true" />
                  <select
                    id="skillLearn"
                    name="skillLearn"
                    className="form-input form-select"
                    value={form.skillLearn}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={errors.skillLearn ? 'true' : undefined}
                    aria-describedby={errors.skillLearn ? 'error-skillLearn' : undefined}
                  >
                    <option value="">Select a skill to learn…</option>
                    {skills.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.skillLearn && (
                  <p id="error-skillLearn" className="form-error" role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    {errors.skillLearn}
                  </p>
                )}
              </div>

              {/* Message (optional) */}
              <div className="form-field">
                <label htmlFor="message" className="form-label">
                  Message{' '}
                  <span className="form-label-optional">(optional)</span>
                </label>
                <div className="form-input-wrap form-input-wrap--textarea">
                  <MessageSquare size={16} className="form-input-icon form-input-icon--textarea" aria-hidden="true" />
                  <textarea
                    id="message"
                    name="message"
                    className="form-input form-textarea"
                    placeholder="Tell us a bit about your background, availability, or what you're hoping to get out of the exchange…"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`btn btn--primary exchange-form__submit${loading ? ' exchange-form__submit--loading' : ''}`}
                disabled={loading}
                aria-busy={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    Submitting…
                  </>
                ) : (
                  <>
                    <Send size={17} aria-hidden="true" />
                    Submit Exchange Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
