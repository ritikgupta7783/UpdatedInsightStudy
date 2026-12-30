const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

const safeHref = (value) => {
  try {
    const url = new URL(value);
    return ['http:', 'https:', 'mailto:'].includes(url.protocol) ? escapeHtml(url.href) : '#';
  } catch {
    return '#';
  }
};

const inline = (source) => escapeHtml(source)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/**([^*]+)**/g, '<strong>$1</strong>')
  .replace(/*([^*]+)*/g, '<em>$1</em>')
  .replace(/[([^]]+)]((https?:\/\/[^\s)]+))/g, '<a href="$2" rel="nofollow noopener noreferrer">$1</a>');

export const renderMarkdown = (markdown = '') => {
  const lines = String(markdown).replace(/\r\n?/g, '\n').split('\n');
  const output = [];
  let inCode = false;
  let code = [];
  let list = null;
  const closeList = () => { if (list) { output.push(`</${list}>`); list = null; } };

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      closeList();
      if (inCode) {
        output.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
        code = [];
      }
      inCode = !inCode;
      continue;
    }
    if (inCode) { code.push(line); continue; }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    const item = line.match(/^\s*([-*]|\d+\.)\s+(.+)$/);
    if (heading) {
      closeList();
      const level = heading[1].length;
      const id = heading[2].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      output.push(`<h${level} id="${id}">${inline(heading[2])}</h${level}>`);
    } else if (item) {
      const nextList = /^\d/.test(item[1]) ? 'ol' : 'ul';
      if (list !== nextList) { closeList(); list = nextList; output.push(`<${list}>`); }
      output.push(`<li>${inline(item[2])}</li>`);
    } else if (line.trim()) {
      closeList();
      output.push(`<p>${inline(line)}</p>`);
    } else closeList();
  }
  if (inCode) output.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
  closeList();
  return output.join('\n');
};

export const readingTime = (markdown = '') => Math.max(1, Math.ceil(String(markdown).trim().split(/\s+/).length / 220));
