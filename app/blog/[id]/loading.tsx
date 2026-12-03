export default function LoadingPost() {
  return (
    <main className="post-page page-shell" aria-label="Loading story">
      <div className="loading-bar loading-breadcrumb" />
      <div className="loading-post-header">
        <div className="loading-bar loading-kicker" />
        <div className="loading-bar loading-title" />
        <div className="loading-bar loading-deck" />
        <div className="loading-bar loading-byline" />
      </div>
      <div className="loading-bar loading-art" />
      <div className="loading-copy">
        <div className="loading-bar" />
        <div className="loading-bar" />
        <div className="loading-bar loading-short" />
      </div>
    </main>
  );
}
