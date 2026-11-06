import './RouteLoading.css'

export default function RouteLoading() {
  return (
    <div className="route-loading" role="status" aria-live="polite">
      <span className="route-loading__indicator" aria-hidden="true" />
      <span>Loading workspace…</span>
    </div>
  )
}
