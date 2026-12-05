import type { Manuscript, ManuscriptSection, Notebook } from "@/db/schema";
import { parseSectionBlocks, type Block } from "@/lib/document-blocks";
import { wordTargetFor } from "@/lib/guideline";

/**
 * A print stylesheet for the manuscript: A4, serif body at thesis sizing, and
 * every structural block the Word export recognises rendered as the same
 * element. Opened in a browser tab, "Save as PDF" yields the PDF copy.
 */

const STYLES = `
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  html { background: #ece9e1; }
  body {
    margin: 0;
    font-family: "Times New Roman", Times, Georgia, serif;
    color: #111827;
    line-height: 1.6;
    font-size: 12pt;
  }
  .page {
    background: #ffffff;
    max-width: 210mm;
    min-height: 297mm;
    margin: 16px auto;
    padding: 22mm 20mm 20mm;
    box-shadow: 0 1px 3px rgba(16, 24, 39, 0.14);
  }
  .title { font-size: 20pt; font-weight: 700; line-height: 1.25; margin: 0 0 10px; }
  .facts { font-size: 9.5pt; color: #6b7280; margin: 0 0 18px; }
  .facts div { margin: 2px 0; }
  h2 {
    font-size: 14pt;
    color: #1e3494;
    margin: 22px 0 4px;
    page-break-after: avoid;
    line-height: 1.3;
  }
  h3 {
    font-size: 12pt;
    margin: 16px 0 4px;
    color: #111827;
    page-break-after: avoid;
  }
  .meta { font-size: 8.5pt; font-style: italic; color: #6b7280; margin: 0 0 10px; }
  p { margin: 0 0 9px; text-align: justify; hyphens: auto; }
  ul { margin: 0 0 9px; padding-left: 20px; }
  li { margin: 2px 0; text-align: justify; }
  .numbered { margin: 2px 0 2px 20px; text-align: justify; }
  .placeholder {
    border-left: 3px solid #2f4fd8;
    border-top: 1px solid #c7c2b4;
    border-bottom: 1px solid #c7c2b4;
    padding: 7px 12px;
    margin: 12px 0;
    font-size: 10pt;
    font-style: italic;
    color: #4b5563;
    background: #f9fafb;
    text-align: left;
  }
  .placeholder strong { color: #1e3494; font-style: normal; }
  table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; font-size: 9.5pt; }
  th, td { border: 1px solid #d1d5db; padding: 5px 7px; vertical-align: top; text-align: left; }
  th { background: #f5f4ef; font-weight: 700; }
  hr { border: 0; border-top: 1px solid #d1d5db; margin: 16px 0; }
  .notice {
    margin: 22px 0 0;
    border-top: 1px solid #d1d5db;
    padding-top: 10px;
    font-size: 8.5pt;
    font-style: italic;
    color: #6b7280;
  }
  .toolbar {
    position: sticky; top: 0; z-index: 5;
    display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
    background: #0f1218; color: #fff;
    padding: 10px 16px;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    font-size: 13px;
  }
  .toolbar span { opacity: 0.7; margin-right: auto; }
  .toolbar button {
    font: inherit; font-size: 13px;
    background: #2f4fd8; color: #fff; border: 0;
    border-radius: 3px; padding: 6px 12px; cursor: pointer;
  }
  .toolbar button.ghost { background: transparent; border: 1px solid #343b49; }
  .toolbar button:hover { filter: brightness(1.08); }
  @media print {
    html, body { background: #fff; }
    .toolbar { display: none; }
    .page { box-shadow: none; margin: 0; max-width: none; min-height: 0; padding: 0; }
    @page { size: A4; margin: 20mm; }
    h2, h3 { page-break-after: avoid; }
    p { orphans: 3; widows: 3; }
  }
`;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderBlock(block: Block): string {
  switch (block.kind) {
    case "subheading":
      return `<h3>${escapeHtml(block.text)}</h3>`;
    case "label":
      return `<h3>${escapeHtml(block.text)}</h3>`;
    case "bullet":
      return `<li${block.level === 1 ? ' style="margin-left:16px"' : ""}>${escapeHtml(block.text)}</li>`;
    case "numbered":
      return `<p class="numbered">${escapeHtml(block.text)}</p>`;
    case "tablePlaceholder":
      return `<div class="placeholder"><strong>${escapeHtml(block.label)}</strong><br>${escapeHtml(block.text)}</div>`;
    case "table":
      return [
        "<table>",
        `<thead><tr>${block.header.map((cell) => `<th>${escapeHtml(cell)}</th>`).join("")}</tr></thead>`,
        `<tbody>${block.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
          .join("")}</tbody>`,
        "</table>",
      ].join("");
    case "rule":
      return "<hr>";
    default:
      return `<p>${escapeHtml(block.text)}</p>`;
  }
}

/** Bullets are wrapped so consecutive items form one list, not one list each. */
function renderBlocks(blocks: Block[]): string {
  const out: string[] = [];
  let openList = false;

  const closeList = () => {
    if (openList) {
      out.push("</ul>");
      openList = false;
    }
  };

  for (const block of blocks) {
    if (block.kind === "bullet") {
      if (!openList) {
        out.push("<ul>");
        openList = true;
      }
      out.push(renderBlock(block));
      continue;
    }
    closeList();
    out.push(renderBlock(block));
  }

  closeList();
  return out.join("\n");
}

function sectionHtml(section: ManuscriptSection, index: number): string {
  const words = section.content.trim() ? section.content.trim().split(/\s+/).length : 0;
  const budget = section.wordMax > 0 ? `${section.wordMin}-${section.wordMax}` : "open";
  const blocks = parseSectionBlocks(section.content);
  const body =
    blocks.length === 0
      ? '<p class="meta">Not yet written.</p>'
      : renderBlocks(blocks);

  return [
    `<h2>${escapeHtml(section.heading)}</h2>`,
    `<p class="meta">Section ${index + 1} · ${words} of ${budget} words · ${escapeHtml(section.status)}</p>`,
    body,
  ].join("\n");
}

export type ManuscriptPrintInput = {
  manuscript: Manuscript;
  notebook: Pick<Notebook, "title" | "researchArea">;
  sections: ManuscriptSection[];
  words: number;
};

export function buildManuscriptPrintHtml(input: ManuscriptPrintInput): string {
  const { manuscript, notebook, sections, words } = input;

  const facts = [
    `${manuscript.kind} template · ${manuscript.studyType} study · ${manuscript.researchType} research`,
    notebook.researchArea ? `Research area: ${notebook.researchArea}` : null,
    manuscript.targetJournal ? `Target journal: ${manuscript.targetJournal}` : null,
    `Status: ${manuscript.status} · ${words} words (guideline target ${wordTargetFor(manuscript.kind).wordMin}-${wordTargetFor(manuscript.kind).wordMax})`,
  ].filter((line): line is string => Boolean(line));

  const abstract = manuscript.abstract?.trim()
    ? `<h2>Abstract</h2>\n${renderBlocks(parseSectionBlocks(manuscript.abstract))}`
    : "";

  const keywords = manuscript.keywords?.length
    ? `<p><strong>Keywords:</strong> ${escapeHtml(manuscript.keywords.join("; "))}</p>`
    : "";

  const body = sections.map(sectionHtml).join("\n");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(manuscript.title)}</title>
<style>${STYLES}</style>
</head>
<body>
  <div class="toolbar" data-html2canvas-ignore>
    <span>Manuscript · ${escapeHtml(manuscript.title)}</span>
    <button type="button" onclick="window.print()">Save as PDF / Print</button>
    <button type="button" class="ghost" onclick="window.close()">Close</button>
  </div>
  <article class="page">
    <h1 class="title">${escapeHtml(manuscript.title)}</h1>
    <div class="facts">${facts.map((fact) => `<div>${escapeHtml(fact)}</div>`).join("")}</div>
    ${abstract}
    ${keywords}
    ${body}
    <p class="notice">Generated by Kadi Research Studio from the notebook “${escapeHtml(
      notebook.title,
    )}” on ${new Date().toISOString().slice(0, 10)}. Every AI-drafted paragraph must be verified against its source before submission.</p>
  </article>
</body>
</html>`;
}