import { Link } from 'react-router-dom';
import Branch from '../container/Branch.jsx';

const Homepage = () => (
  <>
    <Branch />
    <section className="ui-page">
      <div className="ui-card mx-auto max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[.16em] text-primary">Insight Study Blog</p>
        <h2 className="mt-2 text-2xl font-bold">Learn smarter. Build consistently.</h2>
        <p className="mt-2 text-muted">Explore practical guides on study skills, coding, technology and exam preparation.</p>
        <Link to="/blog" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          Read the latest articles <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  </>
);

export default Homepage;
