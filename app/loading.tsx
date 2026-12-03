export default function LoadingHome() {
  return (
    <main>
      <section className="intro page-shell" aria-label="Loading journal">
        <div className="loading-post-header">
          <div className="loading-bar loading-kicker" />
          <div className="loading-bar loading-title" />
          <div className="loading-bar loading-deck" />
        </div>
        <div className="loading-bar loading-art" />
      </section>
      <section className="stories-section">
        <div className="page-shell">
          <div className="loading-bar loading-title" />
          <div className="loading-bar loading-art" />
        </div>
      </section>
    </main>
  );
}
