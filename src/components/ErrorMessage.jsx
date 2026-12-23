export default function ErrorMessage({ error, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <p>Something went wrong: {error.message}</p>
      {onRetry && <button className="btn" onClick={onRetry}>Try again</button>}
    </div>
  );
}
