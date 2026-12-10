import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../../types/archive';

interface LightboxModalProps {
  photo: GalleryPhoto | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export function LightboxModal({
  photo,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
}: LightboxModalProps) {
  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev && onPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext && onNext) onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photo, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1200,
        backgroundColor: 'rgba(7, 10, 7, 0.92)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-6)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          maxWidth: '960px',
          width: '100%',
          backgroundColor: 'var(--color-bg-secondary)',
          border: '1px solid var(--color-border-brass)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 'var(--space-4) var(--space-5)',
            borderBottom: '1px solid var(--color-border-subtle)',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                color: 'var(--color-brass)',
                textTransform: 'uppercase',
              }}
            >
              {photo.year}
            </span>
            <h2 style={{ margin: '0.2rem 0 0', fontSize: 'var(--text-lg)', fontFamily: 'var(--font-heading)' }}>
              Year {photo.year} Photograph
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo lightbox"
            className="btn btn--secondary"
            style={{ padding: '0.45rem 0.65rem' }}
          >
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            position: 'relative',
            backgroundColor: '#060806',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            maxHeight: '68vh',
            overflow: 'hidden',
          }}
        >
          {hasPrev && onPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous photograph"
              style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '42px',
                height: '42px',
                borderRadius: '9999px',
                border: '1px solid var(--color-border-strong)',
                background: 'rgba(9, 14, 9, 0.85)',
                color: 'var(--color-ink-primary)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <ChevronLeft size={20} />
            </button>
          )}
          <img
            src={photo.src}
            alt={photo.caption}
            style={{
              maxHeight: '66vh',
              width: 'auto',
              objectFit: 'contain',
              margin: '0 auto',
            }}
          />
          {hasNext && onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next photograph"
              style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '42px',
                height: '42px',
                borderRadius: '9999px',
                border: '1px solid var(--color-border-strong)',
                background: 'rgba(9, 14, 9, 0.85)',
                color: 'var(--color-ink-primary)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        <div style={{ padding: 'var(--space-4) var(--space-5)', borderTop: '1px solid var(--color-border-subtle)' }}>
          <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
            {photo.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
