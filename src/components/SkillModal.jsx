import { useEffect, useRef } from 'react';
import { X, Users, ArrowRight } from 'lucide-react';
import './SkillModal.css';

export default function SkillModal({ skill, onClose }) {
  const { icon: Icon, name, description, category, level, students } = skill;
  const modalRef = useRef(null);
  const triggerRef = useRef(document.activeElement);

  useEffect(() => {
    // Move focus into the modal
    modalRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      // Trap Tab within the modal
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      // Return focus to the element that opened the modal
      if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus();
      }
    };
  }, [onClose]);

  const scrollToForm = () => {
    onClose();
    setTimeout(() => {
      const el = document.querySelector('#exchange-form');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="modal"
        ref={modalRef}
        tabIndex="-1"
      >
        <button className="modal__close" onClick={onClose} aria-label="Close dialog">
          <X size={20} />
        </button>

        <div className="modal__icon-wrap" aria-hidden="true">
          <Icon size={36} strokeWidth={1.5} />
        </div>

        <span className="modal__category">{category}</span>
        <h2 id="modal-title" className="modal__title">{name}</h2>
        <p className="modal__desc">{description}</p>

        <div className="modal__meta">
          <div className="modal__meta-item">
            <span className="modal__meta-label">Level</span>
            <span className="modal__meta-value">{level}</span>
          </div>
          <div className="modal__meta-item">
            <span className="modal__meta-label">Students</span>
            <span className="modal__meta-value">
              <Users size={14} aria-hidden="true" /> {students}
            </span>
          </div>
        </div>

        <button className="btn btn--primary modal__cta" onClick={scrollToForm}>
          Request This Skill
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
