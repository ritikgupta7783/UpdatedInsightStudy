import RouteAwareLink from "../../Pages/RouteAwareLink.jsx";
import PageHeader from "./PageHeader.jsx";

export default function SubjectGrid({ title, description, subjects, base, heading, children }) {
  return (
    <div className="ui-page">
      <PageHeader title={title} description={description} />
      {heading && <h2 className="mb-4">{heading}</h2>}
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => (
          <li key={subject.name}>
            <RouteAwareLink to={subject.to ?? `${base}/${subject.name.toLowerCase().replace(/\s+/g, "-")}`} className="ui-card block h-full text-text no-underline hover:border-primary">
              <span className="block text-2xl" aria-hidden="true">{subject.icon}</span>
              <h3>{subject.name}</h3>
              <span className="block text-sm text-muted">{subject.description}</span>
            </RouteAwareLink>
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}
