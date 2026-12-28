export default function Loading() {
  return (
    <main className="page-loading" role="status" aria-live="polite" aria-busy="true">
      <div className="page-loading-bar" aria-hidden="true" />
      <div className="page-loading-hero">
        <div className="school-width page-loading-hero-inner">
          <p className="page-loading-status">Memuat informasi sekolah...</p>
          <div className="page-loading-line page-loading-line-lg" aria-hidden="true" />
          <div className="page-loading-line page-loading-line-md" aria-hidden="true" />
        </div>
      </div>
      <div className="school-width page-loading-body" aria-hidden="true">
        <div className="page-loading-grid">
          <div className="page-loading-card" />
          <div className="page-loading-card" />
        </div>
      </div>
    </main>
  );
}
