import { Link } from 'react-router-dom';
import { FaChevronRight, FaHome } from 'react-icons/fa';

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
        <li>
          <Link to="/" className="flex items-center gap-1 transition hover:text-primary dark:hover:text-accent" aria-label="Home">
            <FaHome className="text-xs" /> Home
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1">
            <FaChevronRight className="text-[10px] text-slate-300" aria-hidden="true" />
            {i === items.length - 1 ? (
              <span className="font-medium text-slate-900 dark:text-white" aria-current="page">{item.label}</span>
            ) : (
              <Link to={item.path} className="transition hover:text-primary dark:hover:text-accent">{item.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
