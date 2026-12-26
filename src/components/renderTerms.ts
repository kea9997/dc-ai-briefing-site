/** Render the literal Markdown token, before the Markdown renderer escapes its text. */
export function renderTerm(term: string, definition?: string): string {
  const label = term.trim();
  if (!definition?.trim()) return escapeHtml(label);
  return `<button type="button" class="term" data-term="${escapeAttr(label)}" data-def="${escapeAttr(definition.trim())}">${escapeHtml(label)}</button>`;
}

export function renderTerms(content: string): string {
  return content.replace(/\[\[([^\]|\n]+)(?:\|([^\]\n]+))?\]\]/g, (_m, term, def) => renderTerm(term, def));
}
function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeAttr(s: string): string {
  return escapeHtml(s).replace(/"/g, '&quot;');
}
