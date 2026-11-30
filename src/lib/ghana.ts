/**
 * Ghana market data, shared by the Ghana hub page (/ghana), the per-university
 * pages (/ghana/[institution]) and the sitemap — one source so a university
 * can never appear in the hub and be missing from the sitemap or the schema.
 *
 * Facts about the institutions (city, founding, research character) are
 * deliberately kept to well-established public knowledge. Product claims stay
 * factual to the studio: no invented usage numbers or testimonials.
 */

export type InstitutionFaq = { question: string; answer: string };

export type GhanaInstitution = {
  /** URL slug under /ghana/ */
  slug: string;
  name: string;
  /** Common short form people search — UG, KNUST, UCC… */
  shortName: string;
  city: string;
  region: string;
  /** Year the institution was established. */
  established: number;
  /** One line for cards and lists. */
  tagline: string;
  /** Unique paragraph: who studies there and what research looks like. */
  about: string;
  /** Research strengths the institution is known for. */
  strengths: string[];
  /** Unique paragraph: the thesis journey's specifics here, and where Kadi fits. */
  howKadiHelps: string;
  /** Two per-page FAQs with answers that stand alone for AI extraction. */
  faqs: InstitutionFaq[];
  keywords: string[];
};

export const GHANA_INSTITUTIONS: GhanaInstitution[] = [
  {
    slug: "university-of-ghana",
    name: "University of Ghana, Legon",
    shortName: "UG Legon",
    city: "Accra",
    region: "Greater Accra",
    established: 1948,
    tagline: "Ghana's oldest university and its largest doctoral cohort.",
    about:
      "The University of Ghana at Legon is the country's flagship research university, home to doctoral work across the humanities, social sciences, public health, law and the sciences. With the Balme Library at its centre and schools ranging from the School of Public Health to the Institute of African Studies, its PhD candidates span some of the most citation-heavy fields in West African scholarship.",
    strengths: [
      "Public health and epidemiology",
      "African studies and history",
      "Economics, political science and development",
      "Law and policy",
      "Basic and applied sciences",
    ],
    howKadiHelps:
      "A Legon doctorate is judged across many schools and departments, each with its own thesis format — which is why Kadi does not impose a template. You bring your department's format as a guideline document and Kadi drafts and audits against it, while every reviewed article lands in the eleven-column matrix your committee expects to see defended row by row.",
    faqs: [
      {
        question: "Can Kadi Research Studio help University of Ghana PhD students with their literature review?",
        answer:
          "Yes. Kadi is a browser-based literature review workspace used alongside the University of Ghana's thesis requirements: you upload journal PDFs, it builds the eleven-column evidence matrix your supervisor expects, and drafts follow the guideline document your department gives you.",
      },
      {
        question: "Does Kadi work with the Balme Library's e-resources?",
        answer:
          "Yes. Anything you can download as a PDF or DOCX — journal articles from the library's databases, working papers, your own draft chapters — can be reviewed in Kadi. PDFs are read inside your browser, so only the extracted text, not the file itself, is sent to the server.",
      },
    ],
    keywords: [
      "University of Ghana PhD research tools",
      "UG Legon literature review software",
      "thesis writing tools University of Ghana",
    ],
  },
  {
    slug: "knust",
    name: "Kwame Nkrumah University of Science and Technology",
    shortName: "KNUST",
    city: "Kumasi",
    region: "Ashanti",
    established: 1952,
    tagline: "Ghana's science and technology powerhouse.",
    about:
      "KNUST in Kumasi trains Ghana's engineers, architects and applied scientists, and its doctoral schools extend that rigour to agriculture, pharmacology, civil engineering, computer science and the built environment. Its PhD culture is empirical: lab work, field data, and a thesis whose literature review must stand on primary studies rather than textbook summaries.",
    strengths: [
      "Engineering and the built environment",
      "Agriculture and natural resources",
      "Pharmacology and the health sciences",
      "Computer science and informatics",
      "Architecture and planning",
    ],
    howKadiHelps:
      "Quantitative KNUST theses live and die on their methodology section. Kadi's taxonomy captures method, instrument, sample and analysis for every study you review, so when you write your own methods chapter you can see exactly how the twenty studies you stand on measured what they measured — and where your design departs from theirs.",
    faqs: [
      {
        question: "Is Kadi Research Studio useful for KNUST engineering PhDs?",
        answer:
          "Yes. Engineering literature reviews compare methods, samples and results across dozens of studies. Kadi's eleven-column matrix captures methodology and key findings as structured columns, and its synthesis surfaces agreement and contradiction across your reviewed rows before you draft.",
      },
      {
        question: "Can Kadi handle the quantitative studies common at KNUST?",
        answer:
          "Yes. Quantitative, qualitative and mixed-methods designs are first-class in Kadi. Each study type gets the right section scaffolding and word budgets, and the methodology column of your evidence matrix records design, sample, instrument and analysis for every article you review.",
      },
    ],
    keywords: [
      "KNUST PhD research tools",
      "KNUST thesis writing software",
      "literature review software Kumasi",
    ],
  },
  {
    slug: "university-of-cape-coast",
    name: "University of Cape Coast",
    shortName: "UCC",
    city: "Cape Coast",
    region: "Central",
    established: 1962,
    tagline: "Ghana's teacher-education heart, now a full research university.",
    about:
      "The University of Cape Coast began as a university college training graduate teachers and grew into a comprehensive research university strong in education, business, tourism, psychology and the coastal sciences. Its doctoral candidates — many of them working teachers and administrators — need a review process that survives a busy term alongside fieldwork and coursework.",
    strengths: [
      "Education and curriculum studies",
      "Business, tourism and hospitality",
      "Psychology and counselling",
      "Fisheries and coastal research",
      "Measurement and evaluation",
    ],
    howKadiHelps:
      "Many UCC doctoral candidates are studying while working. Kadi's prepaid token model means you buy work in packs — a term of reviewing, a season of drafting — rather than paying for a subscription that ticks over while you are on fieldwork, and every draft you pause is exactly where you left it.",
    faqs: [
      {
        question: "Can University of Cape Coast PhD students use Kadi Research Studio?",
        answer:
          "Yes. Kadi is built for the thesis journey UCC candidates follow: coursework, proposal, literature review and final thesis. You can invite your supervisor into a notebook as a viewer or editor, and the audit checks your draft against the guideline your faculty provides.",
      },
      {
        question: "How does Kadi's pricing suit part-time doctoral candidates?",
        answer:
          "Kadi has no monthly subscription. You start with 100,000 free tokens and buy prepaid packs when you need them — tokens never expire, so a candidate studying part-time can pause and resume without paying for idle months.",
      },
    ],
    keywords: [
      "UCC PhD research tools",
      "University of Cape Coast thesis software",
      "literature review help UCC",
    ],
  },
  {
    slug: "university-for-development-studies",
    name: "University for Development Studies",
    shortName: "UDS",
    city: "Tamale",
    region: "Northern",
    established: 1992,
    tagline: "Ghana's development-focused, multi-campus university.",
    about:
      "The University for Development Studies was founded with a distinctive mandate: training scholars whose work serves Ghana's northern regions and rural communities, with campuses in Tamale, Nyankpala, Navrongo and Wa. Its doctoral research — agriculture, development studies, community health, food security — is field-heavy and evidence-matrix territory: dozens of studies from different contexts compared against one another.",
    strengths: [
      "Development studies",
      "Agriculture and food security",
      "Community health and medicine",
      "Integrated rural development",
      "Environmental science",
    ],
    howKadiHelps:
      "UDS research rarely draws on one context — it compares rural Ghana, urban Ghana and the wider Sahel literature. Kadi's synthesis works across your reviewed rows to surface where studies agree, where they contradict, and why context explains the difference — the exact argument a development-studies defence turns on.",
    faqs: [
      {
        question: "Can UDS PhD students use Kadi Research Studio?",
        answer:
          "Yes. Kadi runs in the browser from any of UDS's campuses or from the field, on any internet connection. Your notebooks, reviews and drafts live in your workspace database, so nothing is stored on the machine you happen to be using that week.",
      },
      {
        question: "How does Kadi handle studies from different contexts?",
        answer:
          "Each article is one row in the evidence matrix with its own context, method and findings. Synthesis runs across the rows you reviewed and names where studies agree, contradict, or differ by setting — so context becomes a strength of your argument rather than an unmanageable pile of PDFs.",
      },
    ],
    keywords: [
      "UDS PhD research tools",
      "University for Development Studies thesis software",
      "research tools Tamale Ghana",
    ],
  },
  {
    slug: "gimpa",
    name: "Ghana Institute of Management and Public Administration",
    shortName: "GIMPA",
    city: "Accra",
    region: "Greater Accra",
    established: 1961,
    tagline: "Ghana's graduate school for management, governance and public administration.",
    about:
      "GIMPA's Greenhill campus is where Ghana's senior managers, public administrators and policy researchers take their doctorates. Its DBA and PhD candidates study governance, leadership, public financial management and organisational behaviour — literatures dominated by case studies, surveys and practitioner frameworks that must be compared methodically across jurisdictions.",
    strengths: [
      "Public administration and governance",
      "Management and leadership studies",
      "Public financial management",
      "Human resource management",
      "Law and policy",
    ],
    howKadiHelps:
      "Management literatures are framework-heavy: theory columns matter as much as findings. Kadi's taxonomy gives theory its own column — the model used and how each article applied it — so a GIMPA candidate can show their committee exactly which frameworks the field runs on, and which one their own study extends.",
    faqs: [
      {
        question: "Can GIMPA DBA and PhD candidates use Kadi Research Studio?",
        answer:
          "Yes. Kadi suits management research well: its taxonomy records the theory each reviewed article used and how it was applied, its synthesis surfaces agreement and contradiction across case studies, and its drafting follows the guideline document your school provides.",
      },
      {
        question: "Does Kadi support proposal drafting as well as the final thesis?",
        answer:
          "Yes. Kadi scaffolds research proposals with the guideline's sections plus a work plan, ethics statement, expected outcomes and budget — the same workspace later produces the thesis chapters, journal articles and structured abstracts.",
      },
    ],
    keywords: [
      "GIMPA DBA research tools",
      "GIMPA PhD thesis software",
      "management research tools Ghana",
    ],
  },
  {
    slug: "university-of-energy-and-natural-resources",
    name: "University of Energy and Natural Resources",
    shortName: "UENR",
    city: "Sunyani",
    region: "Bono",
    established: 2012,
    tagline: "Ghana's energy and natural resources specialist.",
    about:
      "UENR in Sunyani was established to build Ghana's capacity in energy, renewable resources and the environment. Its doctoral candidates work on energy policy, forestry, land use and climate adaptation — fields where the evidence base is scattered across energy journals, forestry literature and government reports, and where a disciplined evidence matrix is the difference between a defensible review and a list of summaries.",
    strengths: [
      "Energy engineering and policy",
      "Renewable energy systems",
      "Forestry and natural resource management",
      "Climate and environmental studies",
      "GIS and remote sensing",
    ],
    howKadiHelps:
      "Energy and environment research draws on grey literature as well as journals. Kadi reviews DOCX and PDF alike, so policy reports and technical papers sit in the same matrix as journal articles — each row traceable, each thin cell flagged for your eye before it counts.",
    faqs: [
      {
        question: "Can UENR PhD students use Kadi Research Studio?",
        answer:
          "Yes. Kadi handles both journal PDFs and DOCX policy reports in one evidence matrix, which suits energy and natural-resources research where the literature is split between academic journals and technical grey literature.",
      },
      {
        question: "Does Kadi run well outside Accra?",
        answer:
          "Yes. Kadi is a web application and works on any stable internet connection. PDFs are read inside your browser before any text is sent to the server, so a review can proceed even on a modest connection — the binary never leaves your machine.",
      },
    ],
    keywords: [
      "UENR PhD research tools",
      "energy research software Ghana",
      "thesis tools Sunyani",
    ],
  },
  {
    slug: "university-of-health-and-allied-sciences",
    name: "University of Health and Allied Sciences",
    shortName: "UHAS",
    city: "Ho",
    region: "Volta",
    established: 2011,
    tagline: "Ghana's dedicated health sciences university.",
    about:
      "UHAS in Ho is Ghana's youngest public university and its only one dedicated wholly to health and allied sciences. Doctoral candidates there work on public health, nursing, nutrition, biomedical and laboratory sciences — systematic-review country, where the credibility of a review rests on how transparently studies were selected, appraised and tabulated.",
    strengths: [
      "Public health",
      "Nursing and midwifery",
      "Nutrition and dietetics",
      "Biomedical and laboratory sciences",
      "Pharmacy",
    ],
    howKadiHelps:
      "Health reviews are judged on transparency: what you read, what you kept, what you set aside, and why. Kadi keeps that trail automatically — every claim in your draft traces back to a row you actually reviewed, and flagged low-confidence cells are resolved before drafting, not discovered at the viva.",
    faqs: [
      {
        question: "Can UHAS postgraduate researchers use Kadi Research Studio?",
        answer:
          "Yes. Kadi suits health-sciences reviews: articles are tabulated into a structured evidence matrix, every drafted claim traces to a row you actually reviewed, and the audit checks structure and citation hygiene before you submit to your supervisor.",
      },
      {
        question: "Will Kadi's AI fabricate citations in a health literature review?",
        answer:
          "No. Kadi's models never invent a citation. Every claim is drawn from the evidence matrix of articles you have actually reviewed, and anything the models are not confident about is flagged for your verification rather than quietly filled in.",
      },
    ],
    keywords: [
      "UHAS research tools",
      "health sciences literature review software Ghana",
      "systematic review tools Ghana",
    ],
  },
  {
    slug: "ashesi-university",
    name: "Ashesi University",
    shortName: "Ashesi",
    city: "Berekuso",
    region: "Eastern",
    established: 2002,
    tagline: "Ghana's liberal arts and engineering innovator.",
    about:
      "Ashesi University in Berekuso built its name on ethical leadership, entrepreneurship and computer science, and now runs graduate work in engineering and management with a strong applied-research culture. Its scholars often write for both academic and industry audiences, which makes the shape and discipline of a manuscript — section order, word budgets, citation hygiene — matter as much as the argument inside it.",
    strengths: [
      "Computer science and engineering",
      "Entrepreneurship and management",
      "Business administration",
      "Information systems",
      "Leadership and ethics",
    ],
    howKadiHelps:
      "Ashesi researchers publish in mixed venues. Kadi drafts each manuscript to its own target journal's guideline — section order, budgets and per-section checklists — and audits structure and citation hygiene before submission, so the same reviewed evidence matrix feeds a thesis, an article and a practitioner report without starting over.",
    faqs: [
      {
        question: "Can Ashesi graduate researchers use Kadi Research Studio?",
        answer:
          "Yes. Kadi supports the applied style of Ashesi research: one reviewed evidence matrix feeding a thesis, journal articles and practitioner reports, with each manuscript drafted and audited against its own target venue's guideline.",
      },
      {
        question: "Can I reuse my evidence matrix across different outputs?",
        answer:
          "Yes. Reviews, synthesis and drafts live in one notebook per project. The same matrix underlies your thesis chapters and your journal articles, and exports to Excel with the original taxonomy headers if your department prefers to work in spreadsheets.",
      },
    ],
    keywords: [
      "Ashesi University research tools",
      "Ashesi thesis software",
      "computer science research tools Ghana",
    ],
  },
];

export function getInstitution(slug: string): GhanaInstitution | undefined {
  return GHANA_INSTITUTIONS.find((institution) => institution.slug === slug);
}

/** FAQs that appear on the Ghana hub page, written to extract as AI answers. */
export const GHANA_HUB_FAQS: InstitutionFaq[] = [
  {
    question: "What is the best research tool for PhD students in Ghana?",
    answer:
      "It depends on the stage: a reference manager keeps your citations, a PDF reader keeps your reading, and Kadi Research Studio handles the literature review itself — turning your journal PDFs into an eleven-column evidence matrix, synthesising the field, and drafting your thesis to your department's guideline. Every account starts with 100,000 free tokens, and you pay as you go in cedis.",
  },
  {
    question: "Is Kadi Research Studio available in Ghana?",
    answer:
      "Yes. Kadi is built in Ghana for Ghanaian universities and their doctoral researchers. It runs in your browser on any internet connection, payments are processed in cedis through Paystack — including mobile money — and support is available by email and WhatsApp.",
  },
  {
    question: "How much does Kadi Research Studio cost in Ghana cedis?",
    answer:
      "Kadi has no subscription. Every new account starts with 100,000 free tokens, and prepaid packs start at $10 for 250,000 tokens — charged in cedis at the Paystack checkout rate. One token is one model token, charged only after the answer arrives, and tokens never expire.",
  },
  {
    question: "Can I pay with mobile money?",
    answer:
      "Yes. Checkouts are processed by Paystack, which supports Ghanaian mobile money alongside cards. You buy a token pack from inside the studio when you need one; there is no recurring charge to cancel.",
  },
  {
    question: "Which Ghanaian universities is Kadi used at?",
    answer:
      "Kadi is designed around the thesis journey at Ghanaian universities — University of Ghana, KNUST, University of Cape Coast, UDS, GIMPA, UENR, UHAS and Ashesi among them. The workflow is the same everywhere: your taxonomy, your department's guideline, and an evidence matrix you can defend row by row.",
  },
  {
    question: "Does Kadi write my literature review for me?",
    answer:
      "No — and it is not supposed to. Kadi automates the tabulating (a PDF becomes a structured, eleven-column row), the auditing (word budgets, section order, citation hygiene) and the drafting of first passes. The reading, the appraisal and the argument stay yours: every claim traces to an article you actually reviewed.",
  },
];
