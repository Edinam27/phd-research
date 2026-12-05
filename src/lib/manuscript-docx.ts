import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  HeadingLevel,
  LeaderType,
  PageNumber,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TabStopType,
  TextRun,
  WidthType,
} from "docx";

import type { Manuscript, ManuscriptSection, Notebook } from "@/db/schema";
import { wordTargetFor } from "@/lib/guideline";
import { parseSectionBlocks, plainTypography, type Block } from "@/lib/document-blocks";

const INK = "111827";
const MUTED = "6B7280";
const RULE = "D1D5DB";
const ACCENT = "2F4FD8";
const ACCENT_INK = "1E3494";
const ACCENT_SOFT = "E9EDFF";
const PANEL = "F5F4EF";

/** 12pt Times New Roman, 1.5 line spacing, justified — the usual thesis house style. */
const BODY = { font: "Times New Roman", size: 24, color: INK };

const CONTENT_WIDTH = 9360; // A4 minus 1440-twip margins on each side, in twips.

export type ManuscriptDocumentOptions = {
  /** Include the editing apparatus: contents, budgets, checklist state, appendix. */
  includeApparatus?: boolean;
  /** Swap typographic punctuation for its plain equivalent. */
  plainText?: boolean;
  /**
   * Submission copy: drops the template facts, "Not yet written." sections,
   * table-placeholder panels and the studio footer, leaving only the
   * manuscript itself. Implies includeApparatus: false.
   */
  submissionReady?: boolean;
};

export type ManuscriptDocumentInput = {
  manuscript: Manuscript;
  notebook: Pick<Notebook, "title" | "researchArea">;
  sections: ManuscriptSection[];
  words: number;
  options?: ManuscriptDocumentOptions;
};

function muted(text: string, options: { size?: number; italics?: boolean; color?: string } = {}): TextRun {
  return new TextRun({
    text,
    size: options.size ?? 20,
    italics: options.italics ?? false,
    color: options.color ?? MUTED,
  });
}

/** The rule a heading or panel sits under. */
function rule(color = RULE, size = 6): { style: (typeof BorderStyle)[keyof typeof BorderStyle]; size: number; color: string; space: number } {
  return { style: BorderStyle.SINGLE, size, color, space: 4 };
}

/** One line of body prose, with an optional run-in label ("Purpose: ..."). */
function proseParagraph(text: string): Paragraph {
  const labelled = text.match(/^([A-Z][A-Za-z /]{2,28}):\s+(.+)$/);
  if (labelled) {
    return new Paragraph({
      children: [new TextRun({ text: `${labelled[1]}: `, bold: true, ...BODY }), new TextRun({ text: labelled[2], ...BODY })],
    });
  }
  return new Paragraph({ text });
}

function bulletParagraph(text: string, level: 0 | 1): Paragraph {
  return new Paragraph({
    text,
    bullet: { level },
    spacing: { after: 60 },
  });
}

/** The footer: title on the left, live "Page X of Y" fields on the right. */
function footerParagraph(manuscriptTitle: string): Paragraph {
  return new Paragraph({
    tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_WIDTH, leader: LeaderType.NONE }],
    border: { top: { style: BorderStyle.SINGLE, size: 4, color: RULE, space: 6 } },
    children: [
      muted(`${manuscriptTitle} · `, { size: 18 }),
      new TextRun({ children: ["Page ", PageNumber.CURRENT], size: 18, color: MUTED }),
      new TextRun({ text: " of ", size: 18, color: MUTED }),
      new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, color: MUTED }),
    ],
  });
}

function tableCell(text: string, options: { header?: boolean; width: number }): TableCell {
  return new TableCell({
    width: { size: options.width, type: WidthType.DXA },
    shading: options.header ? { fill: PANEL } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [
      new Paragraph({
        spacing: { line: 276, after: 0 },
        children: [
          new TextRun({
            text,
            font: "Times New Roman",
            size: 20,
            bold: options.header ?? false,
            color: INK,
          }),
        ],
      }),
    ],
  });
}

/** A real Word table, so the author can edit cells rather than retype a block. */
function blockTable(block: Extract<Block, { kind: "table" }>): Table {
  const columns = Math.max(block.header.length, ...block.rows.map((row) => row.length), 1);
  const width = Math.floor(CONTENT_WIDTH / columns);
  const borders = {
    top: rule(),
    bottom: rule(),
    left: rule(),
    right: rule(),
    insideHorizontal: rule("E4E1D8", 4),
    insideVertical: rule("E4E1D8", 4),
  };

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: Array.from({ length: columns }, () => width),
    layout: TableLayoutType.FIXED,
    borders,
    rows: [
      new TableRow({
        tableHeader: true,
        children: Array.from({ length: columns }, (_, index) =>
          tableCell(block.header[index] ?? "", { header: true, width }),
        ),
      }),
      ...block.rows.map(
        (row) =>
          new TableRow({
            children: Array.from({ length: columns }, (_, index) =>
              tableCell(row[index] ?? "", { width }),
            ),
          }),
      ),
    ],
  });
}

/**
 * A quiet panel for the template's "INSERT TABLE n HERE ABOUT ..." callouts.
 * It marks where a table belongs without pretending to be the table.
 */
function placeholderPanel(text: string, label: string): Paragraph {
  return new Paragraph({
    keepNext: true,
    spacing: { before: 200, after: 200 },
    border: {
      top: rule("C7C2B4", 4),
      bottom: rule("C7C2B4", 4),
      left: { style: BorderStyle.SINGLE, size: 18, color: ACCENT, space: 8 },
      right: rule("C7C2B4", 4),
    },
    indent: { left: 200 },
    children: [
      new TextRun({ text: label, bold: true, size: 20, color: ACCENT_INK }),
      new TextRun({ text: `  ${text.replace(/^insert\s+table\s+\S+\s+here\s*/i, "").trim()}`, size: 20, italics: true, color: MUTED }),
    ],
  });
}

/** Renders one parsed block as Word paragraphs. */
function blockParagraphs(block: Block): (Paragraph | Table)[] {
  switch (block.kind) {
    case "subheading":
      return [
        new Paragraph({
          keepNext: true,
          spacing: { before: 240, after: 80 },
          children: [new TextRun({ text: block.text, bold: true, font: "Times New Roman", size: 24, color: ACCENT_INK })],
        }),
      ];
    case "label":
      return [
        new Paragraph({
          keepNext: true,
          spacing: { before: 200, after: 60 },
          children: [new TextRun({ text: block.text, bold: true, font: "Times New Roman", size: 24, color: INK })],
        }),
      ];
    case "bullet":
      return [bulletParagraph(block.text, block.level)];
    case "numbered":
      return [new Paragraph({ text: block.text, indent: { left: 360, hanging: 360 } })];
    case "tablePlaceholder":
      return [placeholderPanel(block.text, block.label)];
    case "table":
      return [blockTable(block)];
    case "rule":
      return [
        new Paragraph({
          spacing: { before: 120, after: 120 },
          border: { bottom: rule() },
          children: [muted("")],
        }),
      ];
    default:
      return [proseParagraph(block.text)];
  }
}

/** The italic placeholder shown where a section has not been written yet. */
function notWritten(): Paragraph {
  return new Paragraph({
    children: [new TextRun({ text: "Not yet written.", italics: true, color: MUTED, font: BODY.font, size: BODY.size })],
  });
}

/**
 * Section prose as Word paragraphs, parsed into headings, lists and tables.
 * When `submission` is set, template callouts ("INSERT TABLE n HERE …") are
 * dropped rather than rendered as panels — a submission copy must not carry
 * scaffolding instructions.
 */
function sectionParagraphs(content: string, submission = false): (Paragraph | Table)[] {
  const blocks = parseSectionBlocks(content).filter(
    (block) => !(submission && block.kind === "tablePlaceholder"),
  );
  if (blocks.length === 0) return [notWritten()];
  return blocks.flatMap(blockParagraphs);
}

/** A body paragraph or table, or an empty marker when the section is blank. */
function sectionBody(content: string, submission = false): (Paragraph | Table)[] {
  if (!content.trim()) return submission ? [] : [notWritten()];
  return sectionParagraphs(content, submission);
}

/* ------------------------------------------------------------------ */
/* Reference list — submission copy                                    */
/* ------------------------------------------------------------------ */

/** The secondary-source appendix the drafting prompt asks for; never submitted. */
const NAMED_WITHIN = /^named\s+within/i;

/** Labels and callouts that are apparatus, not entries. */
const REFERENCE_NOISE =
  /^(references?|bibliography|works cited|named within.*)$/i;

/**
 * Reads the drafted References section into clean APA entries: one per line,
 * numbering and bullets stripped, the secondary-source appendix dropped,
 * duplicates removed and the list sorted alphabetically — APA order.
 */
function apaReferenceEntries(content: string): string[] {
  const entries: string[] = [];
  for (const rawLine of content.replace(/\r\n?/g, "\n").split("\n")) {
    const line = rawLine.trim();
    if (!line) continue;
    if (NAMED_WITHIN.test(line)) break;
    if (REFERENCE_NOISE.test(line)) continue;
    if (/^insert\s+(table|figure)\s/i.test(line)) continue;
    const entry = line
      .replace(/^(?:\[\d+\]|\d+[.)]|\(\d+\)|[-*•·–])\s+/, "")
      .trim();
    if (entry) entries.push(entry);
  }

  const seen = new Set<string>();
  return entries
    .filter((entry) => {
      const key = entry.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
}

/**
 * The reference list as Word paragraphs: hanging indent, left-aligned, no
 * numbering — standard APA list formatting for a submission copy.
 */
function apaReferenceParagraphs(
  content: string,
  plain: (text: string) => string,
): (Paragraph | Table)[] {
  return apaReferenceEntries(content).map(
    (entry) =>
      new Paragraph({
        alignment: AlignmentType.LEFT,
        indent: { left: 720, hanging: 720 },
        spacing: { after: 120 },
        children: [new TextRun({ text: plain(entry), ...BODY })],
      }),
  );
}

function wordBudget(section: ManuscriptSection): string {
  const words = section.content.trim() ? section.content.trim().split(/\s+/).length : 0;
  const budget = section.wordMax > 0 ? `${section.wordMin}-${section.wordMax}` : "open";
  return `${words} of ${budget} words`;
}

function checklistSummary(section: ManuscriptSection): { done: number; total: number } {
  const state = section.checklistState ?? {};
  const total = Object.keys(state).length;
  const done = Object.values(state).filter(Boolean).length;
  return { done, total };
}

export type ManuscriptOutlineEntry = { heading: string; words: number; budget: string };

/** The outline list, shared with the print view and the on-screen preview. */
export function manuscriptOutline(
  sections: ManuscriptSection[],
): ManuscriptOutlineEntry[] {
  return sections.map((section) => {
    const words = section.content.trim() ? section.content.trim().split(/\s+/).length : 0;
    const budget = section.wordMax > 0 ? `${section.wordMin}-${section.wordMax}` : "open";
    return { heading: section.heading, words, budget };
  });
}

/**
 * The manuscript as an editable Word document: title page facts, a contents
 * list, then every section on real Heading 1/2 styles so Word's navigation
 * pane, "insert table of contents" and any journal template all work on it.
 */
export async function buildManuscriptDocx(input: ManuscriptDocumentInput): Promise<Buffer> {
  const { manuscript, notebook, sections, words } = input;
  const options = input.options ?? {};
  const submission = options.submissionReady ?? false;
  const apparatus = submission ? false : options.includeApparatus ?? true;
  const clean = (text: string): string => (options.plainText ? plainTypography(text) : text);

  const facts = [
    `${manuscript.kind} template · ${manuscript.studyType} study · ${manuscript.researchType} research`,
    notebook.researchArea ? `Research area: ${notebook.researchArea}` : null,
    manuscript.targetJournal ? `Target journal: ${manuscript.targetJournal}` : null,
    `Status: ${manuscript.status} · ${words} words (guideline target ${wordTargetFor(manuscript.kind).wordMin}-${wordTargetFor(manuscript.kind).wordMax})`,
  ].filter((line): line is string => Boolean(line));

  const children: (Paragraph | Table)[] = [
    new Paragraph({ text: clean(manuscript.title), heading: HeadingLevel.TITLE }),
    ...(facts
      .filter((line) => !submission || line.startsWith("Target journal:"))
      .map((line) => new Paragraph({ children: [muted(line)], spacing: { after: 40 } }))),
  ];

  if (manuscript.abstract?.trim()) {
    children.push(
      new Paragraph({
        spacing: { before: 240, after: 80 },
        children: [muted("ABSTRACT", { size: 18, color: MUTED })],
      }),
      ...sectionParagraphs(manuscript.abstract),
    );
  }

  if (manuscript.keywords?.length) {
    children.push(
      new Paragraph({
        spacing: { before: 120, after: 200 },
        children: [
          new TextRun({ text: "Keywords: ", bold: true, ...BODY, size: 22 }),
          new TextRun({ text: manuscript.keywords.join("; "), ...BODY, size: 22 }),
        ],
      }),
    );
  }

  if (apparatus) {
    children.push(
      new Paragraph({
        spacing: { before: 320, after: 120 },
        border: { bottom: rule() },
        children: [muted("CONTENTS", { size: 18, color: MUTED })],
      }),
      ...manuscriptOutline(sections).map(
        (entry) =>
          new Paragraph({
            spacing: { after: 30 },
            tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_WIDTH, leader: LeaderType.DOT }],
            children: [
              new TextRun({ text: entry.heading, size: 20, color: INK }),
              new TextRun({ text: `\t${entry.words} / ${entry.budget}`, size: 18, color: MUTED }),
            ],
          }),
      ),
    );
  }

  for (const section of sections) {
    const checklist = checklistSummary(section);
    const meta = apparatus
      ? `${wordBudget(section)} · ${section.status}${checklist.total > 0 ? ` · checklist ${checklist.done}/${checklist.total}` : ""}`
      : "";

    // The submission copy renders the reference list as standard APA:
    // alphabetical, unnumbered, hanging indent — no drafting apparatus.
    const body =
      submission && section.sectionKey === "references"
        ? apaReferenceParagraphs(section.content, clean)
        : sectionBody(section.content, submission);

    // Submission copy omits a section that carries nothing.
    if (body.length === 0 && !apparatus) continue;

    children.push(
      new Paragraph({
        text: clean(section.heading),
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 360, after: 60 },
        pageBreakBefore: false,
      }),
    );

    if (meta) {
      children.push(
        new Paragraph({ children: [muted(meta, { size: 18, italics: true })], spacing: { after: 160 } }),
      );
    }

    children.push(...body);
  }

  if (apparatus) {
    const rows: TableRow[] = [
      new TableRow({
        tableHeader: true,
        children: [
          tableCell("Section", { header: true, width: 4680 }),
          tableCell("Status", { header: true, width: 1560 }),
          tableCell("Words", { header: true, width: 1560 }),
          tableCell("Guideline budget", { header: true, width: 1560 }),
        ],
      }),
    ];
    for (const section of sections) {
      const sectionWords = section.content.trim() ? section.content.trim().split(/\s+/).length : 0;
      const budget = section.wordMax > 0 ? `${section.wordMin}-${section.wordMax}` : "open";
      rows.push(
        new TableRow({
          children: [
            tableCell(section.heading, { width: 4680 }),
            tableCell(section.status, { width: 1560 }),
            tableCell(String(sectionWords), { width: 1560 }),
            tableCell(budget, { width: 1560 }),
          ],
        }),
      );
    }

    children.push(
      new Paragraph({
        text: "Section budgets",
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 400, after: 60 },
      }),
      new Paragraph({
        children: [
          muted(
            "What the publication guideline asks of each section, and where this draft stands. Update the status as each section is finished.",
            { size: 18, italics: true },
          ),
        ],
        spacing: { after: 160 },
      }),
      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [4680, 1560, 1560, 1560],
        layout: TableLayoutType.FIXED,
        borders: {
          top: rule(),
          bottom: rule(),
          left: rule(),
          right: rule(),
          insideHorizontal: rule("E4E1D8", 4),
          insideVertical: rule("E4E1D8", 4),
        },
        rows,
      }),
    );
  }

  if (!submission) {
    children.push(
      new Paragraph({
        border: { top: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 8 } },
        spacing: { before: 400 },
        children: [
          muted(
            `Generated by Kadi Research Studio from the notebook "${notebook.title}" on ${new Date()
              .toISOString()
              .slice(0, 10)}. Every AI-drafted paragraph must be verified against its source before submission.`,
            { size: 18, italics: true },
          ),
        ],
      }),
    );
  }

  const document = new Document({
    creator: "Kadi Research Studio",
    title: manuscript.title,
    description: `Manuscript exported from the notebook "${notebook.title}"`,
    styles: {
      default: {
        document: {
          run: BODY,
          paragraph: { spacing: { line: 360, after: 160 }, alignment: AlignmentType.BOTH },
        },
        title: {
          run: { ...BODY, size: 36, bold: true, color: INK },
          paragraph: { spacing: { after: 200 }, alignment: AlignmentType.LEFT },
        },
        heading1: {
          run: { ...BODY, size: 28, bold: true, color: ACCENT_INK },
          paragraph: { keepNext: true, spacing: { before: 360, after: 100 } },
        },
        heading2: {
          run: { ...BODY, size: 24, bold: true, color: INK },
          paragraph: { keepNext: true, spacing: { before: 240, after: 80 } },
        },
      },
    },
    sections: [
      {
        properties: {
          page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } },
        },
        footers: {
          default: new Footer({ children: [footerParagraph(manuscript.title)] }),
        },
        children,
      },
    ],
  });

  return Packer.toBuffer(document);
}