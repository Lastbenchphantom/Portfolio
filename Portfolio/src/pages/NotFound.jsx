import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <main className="container-page py-20 md:py-28">
      <Seo title="Page not found" path="/404" />
      <h1 className="mb-4 text-h1">Page not found</h1>
      <p className="mb-8 max-w-xl text-lead text-ink-2">
        There is nothing at this address. The link may be old or mistyped.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link to="/" className="btn btn-primary">Go to the home page</Link>
        <Link to="/projects" className="btn btn-secondary">See my work</Link>
      </div>
    </main>
  );
}
