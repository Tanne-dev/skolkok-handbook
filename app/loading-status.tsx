type LoadingStatusProps = {
  message: string;
  floating?: boolean;
};

export default function LoadingStatus({message, floating = false}: LoadingStatusProps) {
  return (
    <div
      className={floating ? 'loading-status-region floating' : 'loading-status-region'}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {message && (
        <div className="loading-status">
          <span className="loading-spinner" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
