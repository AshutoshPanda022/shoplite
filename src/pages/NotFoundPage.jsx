import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="center-message">
      <h1>Page not found</h1>
      <Link to="/" className="btn btn-primary">Go to the shop</Link>
    </div>
  );
}
