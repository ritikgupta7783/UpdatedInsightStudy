import RouteAwareLink from "../../Pages/RouteAwareLink.jsx";
import EmptyState from "./EmptyState.jsx";
import PageHeader from "./PageHeader.jsx";

export default function YearList({ title, description, years }) {
  return (
    <div className="ui-page">
      <PageHeader title={title} description={description} />
      {years.length === 0 ? (
        <EmptyState title="Coming soon" />
      ) : (
        <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {years.map(({ year, path }) => (
            <li key={year}>
              <RouteAwareLink to={path} className="ui-card block text-center font-semibold text-primary no-underline hover:border-primary">PYQ {year}</RouteAwareLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
