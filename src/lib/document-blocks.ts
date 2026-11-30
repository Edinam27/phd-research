/**
 * Turns the plain prose a manuscript section holds into document blocks.
 *
 * Sections are stored as plain text — no markdown survives drafting — but the
 * prose still carries structure the author expects to see in Word: numbered
 * guideline sub-headings, bullet lists, "INSERT TABLE n HERE ABOUT" callouts
 * the template asks for, and the occasional model-authored markdown table.
 * This module reads that structure back out so the Word export can lay it out
 * as headings, lists and real tables instead of one undifferentiated column of
 * text.
 *
 * Shared by the .docx exporter and the print view, so both render the same
 * document.
 */

export type Block =
  /** A numbered guideline sub-heading, e.g. "1. Conceptualisation of X". */
  | { kind: "subheading"; text: string }
  /** A bullet list item. */
  | { kind: "bullet"; text: string; level: 0 | 1 }
  /** A numbered list item, kept as text so the author's own numbering survives. */
  | { kind: "numbered"; text: string }
  /** A placeholder the template asks for, e.g. "INSERT TABLE 2 HERE ABOUT ...". */
  | { kind: "tablePlaceholder"; text: string; label: string }
  /** A markdown table the model reached for, as rows of cells. */
  | { kind: "table"; header: string[]; rows: string[][] }
  /** A sub-section title written on its own line, with no numbering. */
  | { kind: "label"; text: string }
  /** Ordinary prose. Consecutive lines are joined into one paragraph. */
  | { kind: "paragraph"; text: string }
  /** A horizontal rule the author placed between passages. */
  | { kind: "rule" };

/**
 * Paragraphs the guideline wants labelled rather than headed — a structured
 * abstract's Purpose / Methods / Findings, for instance. Rendered as a run-in
 * label so it reads as prose, not as a heading.
 */
const LABELLED_PARAGRAPH =
  /^(purpose|design|methodology|methods|approach|findings|results|conclusions?|implications?|originality|value|contribution|contributions|practical implications|theoretical implications|social implications|limitations|recommendations)\s*:\s*(.+)$/i;

/**
 * A line that opens a list of short, self-contained items — a hypothesis set, a
 * set of objectives — rather than a sentence. Each item gets its own line
 * instead of being folded into the line before it.
 */
const ENUMERATED_ITEM = /^(?:hypoth(?:esis|eses)\s*)?\d+[.)]\s+\S|^[HC]\d+\s*[:.]/i;

const TABLE_CALLOUT = /^insert\s+(table|figure)\s+([0-9]+|[ivxlcdm]+)\s+here\s*(?:about\s+)?(.*)$/i;

const SUBHEADING = /^(?:\(?\d+(?:\.\d+)*\)?[.)]?)\s+\S.{0,110}$/;

const BULLET = /^(\s*)[-*•·–]\s+(.*)$/;
const NUMBERED = /^(\d+[.)])\s+(.*)$/;
const RULE = /^(?:-{3,}|\*{3,}|_{3,})$/;
const TABLE_SEPARATOR = /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/;

/**
 * A short line the author left standing on its own. Only treated as a
 * sub-section title when it genuinely reads like one, so a one-line paragraph
 * is never turned into a heading.
 */
const STANDALONE_LABEL = /^(?:[A-Z][A-Za-z-]*)(?:\s+(?:[A-Za-z-]+|and|or|of|the|to|in|for|on|by|with|from|&)){0,5}$/;

function isMarkdownTableLine(line: string): boolean {
  return line.includes("|") && line.trim().startsWith("|");
}

/** Table cells arrive with the model's own emphasis; strip it for the document. */
function cleanCell(cell: string): string {
  return cell
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map(cleanCell);
}

/** A line's indent in spaces; tabs became spaces upstream. */
function indentOf(line: string): number {
  return (line.match(/^ */)?.[0] ?? "").length;
}

/**
 * A numbered line is a sub-heading when its numbering is structured — "2.1",
 * "2.1.3", "(2)" — because that is how the guideline numbers its sub-sections.
 * A flat "1., 2., 3." run is the author's own enumerated list, and keeps its
 * numbering rather than becoming a heading.
 */
function isNumberedHeading(line: string): boolean {
  const match = line.match(/^\(?\d+(?:\.\d+)+\)?[.)]?\s+\S/);
  return Boolean(match) && asSubheading(line);
}

/**
 * A sub-heading only counts when it is short, carries no closing punctuation,
 * and is not simply a sentence that happens to be brief.
 */
function asSubheading(line: string): boolean {
  if (line.length > 110) return false;
  if (/[.!?]$/.test(line)) return false;
  return SUBHEADING.test(line);
}

/** True when the line starts a run-in label, e.g. "Purpose: ...". */
function isLabelledParagraph(line: string): boolean {
  return LABELLED_PARAGRAPH.test(line);
}

/**
 * Reads one section's prose into blocks: sub-headings, lists, the template's
 * table callouts, any table the model reached for, and ordinary paragraphs.
 */
export function parseSectionBlocks(content: string): Block[] {
  const lines = content
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\t/g, " ").trimEnd());

  const blocks: Block[] = [];
  let paragraph: string[] = [];

  const flush = () => {
    if (paragraph.length === 0) return;
    const text = paragraph.join(" ").replace(/\s{2,}/g, " ").trim();
    paragraph = [];
    if (!text) return;
    blocks.push({ kind: "paragraph", text });
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      flush();
      continue;
    }

    if (RULE.test(trimmed)) {
      flush();
      blocks.push({ kind: "rule" });
      continue;
    }

    // A markdown table: a header row, a separator row, then body rows.
    if (isMarkdownTableLine(trimmed) && TABLE_SEPARATOR.test(lines[index + 1]?.trim() ?? "")) {
      flush();
      const header = splitRow(trimmed);
      const rows: string[][] = [];
      let cursor = index + 2;
      while (cursor < lines.length && isMarkdownTableLine(lines[cursor].trim())) {
        rows.push(splitRow(lines[cursor].trim()));
        cursor += 1;
      }
      blocks.push({ kind: "table", header, rows });
      index = cursor - 1;
      continue;
    }

    const callout = trimmed.match(TABLE_CALLOUT);
    if (callout) {
      flush();
      const [, kind, number, description] = callout;
      const noun = kind.toLowerCase() === "figure" ? "Figure" : "Table";
      const detail = description?.trim();
      blocks.push({
        kind: "tablePlaceholder",
        text: trimmed,
        label: detail ? `${noun} ${number} — ${detail}` : `${noun} ${number}`,
      });
      continue;
    }

    const bullet = trimmed.match(BULLET);
    if (bullet && !isLabelledParagraph(trimmed)) {
      flush();
      // Nesting comes from the author's own indentation: a line indented two
      // spaces beyond the item above it is a sub-point of that item.
      const level: 0 | 1 = indentOf(line) >= 2 ? 1 : 0;
      blocks.push({ kind: "bullet", text: bullet[2].trim(), level });
      continue;
    }

    // A numbered line is a sub-heading when its numbering is structured
    // ("2.1", "(2)"); a flat "1., 2., 3." run is the author's own list.
    const numbered = trimmed.match(NUMBERED);

    if (numbered && isNumberedHeading(trimmed)) {
      flush();
      blocks.push({ kind: "subheading", text: trimmed.replace(/[.)]$/, "").trim() });
      continue;
    }

    if (asSubheading(trimmed) && !numbered && !/[.!?]$/.test(trimmed)) {
      flush();
      blocks.push({ kind: "subheading", text: trimmed });
      continue;
    }

    if (numbered || ENUMERATED_ITEM.test(trimmed)) {
      flush();
      blocks.push({ kind: "numbered", text: trimmed });
      continue;
    }

    // A short standalone line, followed by a blank line, reads as a sub-section
    // title — but only when it is title-shaped: capitalised words, no closing
    // punctuation. A one-line sentence is left as prose.
    const isShortLabel =
      trimmed.length <= 70 &&
      !/[.!?:;,]$/.test(trimmed) &&
      /^[A-Z]/.test(trimmed) &&
      (lines[index + 1] ?? "").trim() === "" &&
      STANDALONE_LABEL.test(trimmed) &&
      !/^(table|figure|source|note|notes)\b/i.test(trimmed);

    if (isShortLabel) {
      flush();
      blocks.push({ kind: "label", text: trimmed });
      continue;
    }

    // A run-in label ("Purpose: ...") starts a new paragraph of its own rather
    // than being folded into the sentence above it.
    if (isLabelledParagraph(trimmed)) {
      flush();
      blocks.push({ kind: "paragraph", text: trimmed });
      continue;
    }

    paragraph.push(trimmed);
  }

  flush();
  return blocks;
}

/**
 * The prose-only form of a section: what the Word export writes when "clean
 * copy" is asked for. Structure is kept as plain text so nothing is lost, but
 * no table is invented around it.
 */
export function blocksToProse(blocks: Block[]): string {
  return blocks
    .map((block) => {
      switch (block.kind) {
        case "subheading":
          return block.text;
        case "bullet":
          return `${block.level === 1 ? "  " : ""}- ${block.text}`;
        case "numbered":
          return block.text;
        case "tablePlaceholder":
          return block.text;
        case "table":
          return [block.header, ...block.rows].map((row) => row.join(" | ")).join("\n");
        case "label":
          return block.text;
        case "rule":
          return "";
        default:
          return block.text;
      }
    })
    .filter((line) => line.length > 0)
    .join("\n\n");
}

/**
 * A neutral swap for the em dash, en dash and curly quotes. Some journals and
 * reference managers still mangle these; clean copy keeps only what every
 * word processor round-trips.
 */
export function plainTypography(text: string): string {
  return text
    .replace(/[—–]/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/…/g, "...")
    .replace(/ /g, " ");
}