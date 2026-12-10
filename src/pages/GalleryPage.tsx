import { useMemo, useState } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { LightboxModal } from '../components/gallery/LightboxModal';
import { GALLERY_PHOTOS } from '../data/gallery';
import type { GalleryPhoto } from '../types/archive';

export function GalleryPage() {
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);

  const yearsDescending = useMemo(() => {
    return Array.from(new Set(GALLERY_PHOTOS.map((p) => p.year))).sort((a, b) => b - a);
  }, []);

  const orderedPhotos = useMemo(() => {
    const list =
      yearFilter === 'All'
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((p) => String(p.year) === yearFilter);

    return [...list].sort((a, b) => b.year - a.year);
  }, [yearFilter]);

  const groupedByYear = useMemo(() => {
    const map = new Map<number, GalleryPhoto[]>();
    for (const p of orderedPhotos) {
      const arr = map.get(p.year);
      if (arr) arr.push(p);
      else map.set(p.year, [p]);
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [orderedPhotos]);

  const activeIndex = activePhotoId
    ? orderedPhotos.findIndex((p) => p.id === activePhotoId)
    : -1;
  const activePhoto: GalleryPhoto | null =
    activeIndex >= 0 ? orderedPhotos[activeIndex] : null;

  return (
    <div>
      <PageHeader
        eyebrow="Field, Camp & Parade Visuals"
        title="Photo Gallery"
        description="Year-wise photographs spanning parades, national camps, institutional drill, PRCN officer training, and community outreach from 2026 to 2016."
        breadcrumb="Gallery"
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase' }}>
              Select Year:
            </span>
            <div className="chip-row">
              <button
                type="button"
                onClick={() => {
                  setYearFilter('All');
                  setActivePhotoId(null);
                }}
                className={`chip ${yearFilter === 'All' ? 'chip--active' : ''}`}
              >
                All Years (2026–2016)
              </button>
              {yearsDescending.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => {
                    setYearFilter(String(yr));
                    setActivePhotoId(null);
                  }}
                  className={`chip ${yearFilter === String(yr) ? 'chip--active' : ''}`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>

          {groupedByYear.length === 0 ? (
            <div className="empty-state">
              No photographs available for the selected year.
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 'var(--space-12)' }}>
              {groupedByYear.map(([yr, photos]) => (
                <section key={yr} aria-labelledby={`gallery-year-${yr}`}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      borderBottom: '1px solid var(--color-border-olive)',
                      paddingBottom: 'var(--space-3)',
                      marginBottom: 'var(--space-5)',
                    }}
                  >
                    <h2
                      id={`gallery-year-${yr}`}
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'var(--text-2xl)',
                        color: 'var(--color-brass)',
                        margin: 0,
                      }}
                    >
                      Year {yr}
                    </h2>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                      gap: 'var(--space-4)',
                    }}
                  >
                    {photos.map((photo) => (
                      <button
                        key={photo.id}
                        type="button"
                        className="gallery-tile"
                        onClick={() => setActivePhotoId(photo.id)}
                        aria-label={`View ${photo.year} photograph`}
                      >
                        <img src={photo.src} alt={photo.caption} loading="lazy" />
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      <LightboxModal
        photo={activePhoto}
        onClose={() => setActivePhotoId(null)}
        hasPrev={activeIndex > 0}
        hasNext={activeIndex >= 0 && activeIndex < orderedPhotos.length - 1}
        onPrev={() => {
          if (activeIndex > 0) setActivePhotoId(orderedPhotos[activeIndex - 1].id);
        }}
        onNext={() => {
          if (activeIndex >= 0 && activeIndex < orderedPhotos.length - 1) {
            setActivePhotoId(orderedPhotos[activeIndex + 1].id);
          }
        }}
      />
    </div>
  );
}
