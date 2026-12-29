import React from "react";
import Breadcrumbs from "./Breadcrumbs.jsx";
import PageHeader from "./PageHeader.jsx";
import Accordion from "./Accordion.jsx";
import EmptyState from "./EmptyState.jsx";
export default function PyqSolutions({ title, description, breadcrumbs = [], questions = [], emptyMessage = "No questions available yet.", className = "" }) {
  const items = questions.map((question, index) => ({ id: question.id ?? index, title: question.question ?? question.title ?? `Question ${index + 1}`, content: question.answer ?? question.content }));
  return <main className={`ui-page ${className}`.trim()}><Breadcrumbs items={breadcrumbs}/><PageHeader title={title} description={description}/>{items.length ? <Accordion items={items}/> : <EmptyState description={emptyMessage}/>}</main>;
}
