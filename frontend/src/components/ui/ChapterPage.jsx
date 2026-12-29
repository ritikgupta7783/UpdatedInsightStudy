import { ChevronDown } from "lucide-react";
import RouteAwareLink from "../../Pages/RouteAwareLink.jsx";
import PageHeader from "./PageHeader.jsx";

function Item({ group, label, chapter, extra, actions }) {
  return (
    <details name={group} className="ui-card group p-0">
      <summary className="flex cursor-pointer list-none items-center gap-4 p-4">
        <span className="text-2xl" aria-hidden="true">{chapter.icon}</span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg">{label}{chapter.title}</h2>
          {chapter.author && <p className="text-sm italic text-muted">{chapter.author}</p>}
          <p className="text-sm text-muted">{chapter.description}</p>
          {chapter.page && <span className="ui-badge mt-1">Page {chapter.page}</span>}
          {extra}
        </div>
        <ChevronDown className="size-5 shrink-0 text-muted group-open:rotate-180" aria-hidden="true" />
      </summary>
      <ul className="grid gap-3 px-4 pb-4 md:grid-cols-3">
        {actions.map(([key, title, description]) => (
          <li key={key}>
            <RouteAwareLink to={chapter.resources[key]} className="block h-full rounded-md border border-border p-3 text-text no-underline">
              <span className="block font-semibold">{title}</span>
              <span className="block text-sm text-muted">{description}</span>
            </RouteAwareLink>
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function ChapterPage({ title, description, chapters, actions, poemActions, label = (chapter) => `Chapter ${chapter.id}: `, books, book, onBook }) {
  return (
    <div className="ui-page">
      <PageHeader
        title={title}
        description={description}
        actions={books?.map(([value, name]) => (
          <button key={value} type="button" aria-pressed={book === value} onClick={() => onBook(value)} className={`ui-btn ${book === value ? "ui-btn-primary" : "ui-btn-secondary"}`}>{name}</button>
        ))}
      />
      <div className="grid gap-3">
        {chapters.map((chapter) => (
          <div key={`${book}-${chapter.id}`} className="grid gap-3">
            <Item group="chapters" label={label(chapter)} chapter={chapter} actions={actions} />
            {chapter.poem && <Item group="chapters" label="Poem: " chapter={chapter.poem} actions={poemActions} />}
          </div>
        ))}
      </div>
    </div>
  );
}
