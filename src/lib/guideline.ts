/**
 * Publication guideline, transcribed from `guideline_for_publications1.docx`.
 *
 * The document is a journal checklist. It fixes, in order:
 *   Full manuscript (5000-8000) -> Introduction (450-550) -> Theory ->
 *   Literature (Theory/Model 300; global perspective 300; contextual
 *   background 300; hypothesis pairings 150-200 each, or 300 per variable for
 *   qualitative work) -> Methodology (Data Collection 200-400; Instrumentation
 *   and Analysis 200-300) -> Analysis and Results (quantitative diagnostics and
 *   Tables 1-4, or qualitative coding and themes) -> Discussion (250-500) ->
 *   Conclusion and implications (250-300) -> Limitations (100) -> References.
 *
 * Those numbers are enforced as word budgets and as per-section checklists, and
 * are injected verbatim into the drafting prompts.
 */

export const FULL_MANUSCRIPT = { wordMin: 5000, wordMax: 8000 } as const;

/** Word budget for an undergraduate project report / dissertation (UPSA framework: 7,000-10,000 words). */
export const FULL_PROJECT = { wordMin: 7000, wordMax: 10000 } as const;

/** The total word budget that applies to a given manuscript kind. */
export function wordTargetFor(kind: string): { wordMin: number; wordMax: number } {
  return kind === "project" ? FULL_PROJECT : FULL_MANUSCRIPT;
}

export type StudyType = "quantitative" | "qualitative" | "mixed";
/** What kind of paper is being written, independent of its methodological orientation. */
export type ResearchType =
  | "empirical"
  | "conceptual"
  | "systematic-review"
  | "narrative-review"
  | "case-study"
  | "editorial";
export type ManuscriptKind = "article" | "proposal" | "abstract" | "project";

export type GuidelineSection = {
  /** Stable key, also used as the DB `section_key`. */
  key: string;
  heading: string;
  wordMin: number;
  wordMax: number;
  /** Whether the section appears in a quantitative, qualitative or any study. */
  appliesTo: "all" | "quantitative" | "qualitative";
  /** Verbatim requirements from the guideline, used as the compliance checklist. */
  checklist: string[];
  /** Writing instruction handed to the drafting model. */
  guidance: string;
  /** Tables the guideline expects to be inserted here. */
  tables?: string[];
};

export const ARTICLE_SECTIONS: GuidelineSection[] = [
  {
    key: "introduction",
    heading: "Introduction",
    wordMin: 450,
    wordMax: 550,
    appliesTo: "all",
    checklist: [
      "Global understanding of your main variables, with arguments for and against in the literature, focused on the importance of those variables",
      "Conceptualisation of your key variable based on earlier definitions (where necessary)",
      "The aim or purpose of your study",
      "Research problem identified, and the gap stated",
      "Motivation for this study",
      "Specific objectives of the study",
      "Potential contributions of this study (policy-makers, managers, businesses, practitioners)",
      "Structure of the paper",
    ],
    guidance:
      "Open on the global significance of the main variables, then narrow to the context. Define and conceptualise each key variable from earlier definitions. State the research problem and the precise gap, the aim/purpose, the motivation, the numbered specific objectives, the expected contributions to policy-makers, managers, businesses and practitioners, and close with a paragraph mapping the structure of the paper. Cite as you go.",
  },
  {
    key: "theory-model",
    heading: "Theory or Model to be Used",
    wordMin: 250,
    wordMax: 350,
    appliesTo: "all",
    checklist: [
      "What the theory stands for, and who propounded it",
      "How you are using the theory in context — how you contextualise it in the current study",
      "Evidence of the theory being applied in similar studies",
      "Challenges associated with the theory, and how they were overcome",
      "Strength of the theory in this context and its relevance to the current study",
    ],
    guidance:
      "Name the theory and its proponent(s), state what it claims, then justify the choice. Show prior studies that used it, acknowledge the criticisms or weaknesses of applying it in this context, explain how you overcome them, and defend its relevance. End by stating which constructs your study takes from the theory.",
  },
  {
    key: "global-perspective",
    heading: "Global Perspective of the Key Variable(s)",
    wordMin: 250,
    wordMax: 350,
    appliesTo: "all",
    checklist: [
      "Global, cross-country evidence on each key variable",
      "How the variable is understood and measured internationally",
      "Contradictions between studies resolved or explained",
    ],
    guidance:
      "Review the international literature on each key variable, moving across countries and sectors. Report how each variable is operationalised, what findings recur, and where evidence conflicts, then explain the likely reason for the conflict.",
  },
  {
    key: "contextual-background",
    heading: "Contextual Background",
    wordMin: 250,
    wordMax: 350,
    appliesTo: "all",
    checklist: [
      "Contextual background of what you are writing about",
      "Sector, country and policy setting with current figures",
      "Why this context makes the problem materially different from the global evidence",
    ],
    guidance:
      "Describe the specific context: sector, country, institutions and policy environment, with current statistics. Make the case that the global evidence reviewed above does not simply transfer to this setting, which is why the study is needed here.",
  },
  {
    key: "hypotheses",
    heading: "Variable Combinations and Hypothesis Formulation",
    wordMin: 150,
    wordMax: 200,
    appliesTo: "quantitative",
    checklist: [
      "Each pairing of one independent variable against the dependent variable is treated in its own sub-section (150-200 words each)",
      "Each sub-section reviews the literature linking the two variables",
      "Each sub-section ends with an explicitly labelled numbered hypothesis, e.g. \"H1: X1 and Y1\"",
      "Hypotheses are directional and testable",
    ],
    guidance:
      "Work through the specific objectives one pairing at a time: variable 1 against the dependent variable, then variable 2 against the dependent variable, and so on. For each pairing write 150-200 words of literature that logically links the predictor to the outcome, then close the sub-section with a labelled hypothesis in the guideline's form (H1: X1 and Y1). Keep the numbering sequential and make every hypothesis directional.",
  },
  {
    key: "variable-review",
    heading: "Literature Review on Each Main Variable",
    wordMin: 250,
    wordMax: 350,
    appliesTo: "qualitative",
    checklist: [
      "A dedicated review of each main variable stated in the specific objectives",
      "Approximately 300 words per variable",
      "Concepts, meanings and debates rather than hypotheses",
      "Ends by stating the research question each review informs",
    ],
    guidance:
      "For a qualitative study, devote a separate sub-section of roughly 300 words to each main variable named in the specific objectives. Explore the concepts, contested meanings and debates rather than testing relationships, and close each sub-section by stating the research question it informs.",
  },
  {
    key: "data-collection",
    heading: "Methodology — Data Collection and Sampling",
    wordMin: 200,
    wordMax: 400,
    appliesTo: "all",
    checklist: [
      "Research philosophy and design, and the reason for choosing it",
      "Population, sampling frame, sampling technique and justification",
      "Sample size and how it was determined (e.g. Krejcie and Morgan, power analysis, saturation)",
      "Data source, administration mode and period of collection",
      "Ethical clearance and consent procedures",
    ],
    guidance:
      "State the research philosophy, approach and design, then justify them. Define the population and sampling frame, name the sampling technique, and justify the sample size with a citation (Krejcie and Morgan, G*Power, saturation). Describe how data were collected, over what period, and how ethics and consent were handled.",
  },
  {
    key: "instrumentation-analysis",
    heading: "Methodology — Instrumentation and Analysis",
    wordMin: 200,
    wordMax: 300,
    appliesTo: "all",
    checklist: [
      "Measurement instrument, sources of items and scale formats",
      "Validity: content validity, expert review, pilot study",
      "Reliability: Cronbach's alpha / composite reliability from the pilot",
      "Data analysis strategy mapped to each objective",
      "Software used (SPSS, AMOS, SmartPLS, NVivo, Stata, R)",
    ],
    guidance:
      "Describe the questionnaire or interview protocol, the source of every construct's items, and the response scale. Report validity and reliability evidence from the pilot study. Then map the analysis strategy to each specific objective, naming the technique (EFA, CFA, SEM/PLS-SEM, regression, thematic analysis) and the software used.",
  },
  {
    key: "results",
    heading: "Analysis and Results (Quantitative)",
    wordMin: 600,
    wordMax: 800,
    appliesTo: "quantitative",
    checklist: [
      "Descriptive results on demographics with mean or frequency values (Table 1)",
      "Diagnostic tests reported: normality, common method variance, D-test / Mahalanobis distance, Durbin-Watson, collinearity (VIF, tolerance)",
      "Descriptive statistics for all constructs: mean values, loadings, AVE, individual reliability, composite reliability (Table 2), covering EFA and CFA",
      "Inter-factor correlation matrix testing discriminant validity (Table 3)",
      "CFA results showing fitness indices for the measurement and structural models",
      "Results showing all the tested hypotheses (Table 4)",
      "Factor analysis commentary (~100 words)",
      "Measurement model indices commentary (~100 words)",
      "Structural equation modelling commentary (~150 words)",
    ],
    tables: ["Table 1 — Demographics", "Table 2 — Construct descriptives, loadings, AVE, reliability", "Table 3 — Inter-factor correlation / discriminant validity", "Table 4 — Hypothesis test results"],
    guidance:
      "Follow the guideline's running order exactly: (1) demographics with frequencies or means, flagged as INSERT TABLE 1 HERE ABOUT; (2) the diagnostic battery — normality, common method variance, Mahalanobis D-test, Durbin-Watson, and collinearity via VIF and tolerance; (3) construct descriptives with means, loadings, AVE, individual item reliability and composite reliability from EFA and CFA, flagged as INSERT TABLE 2 HERE ABOUT; (4) the inter-factor correlation matrix and discriminant validity (HTMT or Fornell-Larcker), flagged as INSERT TABLE 3 HERE ABOUT; (5) measurement and structural model fit indices (chi-square/df, CFI, TLI, RMSEA, SRMR); (6) every hypothesis with its coefficient, t/p value and support decision, flagged as INSERT TABLE 4 HERE ABOUT. Keep the four commentary blocks at roughly 100, 100, 150 words as the guideline specifies.",
  },
  {
    key: "results-qualitative",
    heading: "Analysis and Results (Qualitative)",
    wordMin: 500,
    wordMax: 900,
    appliesTo: "qualitative",
    checklist: [
      "Analysis presented objective by objective",
      "Coding process described, generating themes with labels",
      "Quotations from participants used to support each theme",
      "Theme-to-objective mapping made explicit",
    ],
    guidance:
      "Analyse objective by objective. Show how the codes were generated and grouped into themes, give each theme a label and a short definition, and support every theme with verbatim participant quotations carrying participant identifiers. Make explicit which objective each theme answers.",
  },
  {
    key: "discussion",
    heading: "Discussion of Findings",
    wordMin: 250,
    wordMax: 500,
    appliesTo: "all",
    checklist: [
      "Each finding restated and interpreted",
      "Each finding compared and contrasted with the studies reviewed earlier",
      "Agreements, disagreements and the explanation for both",
      "Links back to the theory adopted",
    ],
    guidance:
      "Take each finding in turn, interpret it, and set it against the specific studies reviewed earlier — naming them. Explain agreements and disagreements rather than only listing them, and tie the explanation back to the theory adopted.",
  },
  {
    key: "conclusion",
    heading: "Conclusion and Implications",
    wordMin: 250,
    wordMax: 300,
    appliesTo: "all",
    checklist: [
      "Conclusion answering the aim and each specific objective",
      "Theoretical implications",
      "Managerial / practical implications",
      "Policy implications",
      "No new results or citations introduced",
    ],
    guidance:
      "Answer the aim and each specific objective in turn. Then state the theoretical contribution, the managerial or practical implications, and the policy implications, each in a short paragraph. Introduce no new results and no new citations.",
  },
  {
    key: "limitations",
    heading: "Limitations and Areas for Future Study",
    wordMin: 80,
    wordMax: 130,
    appliesTo: "all",
    checklist: [
      "Honest methodological and scope limitations",
      "Each limitation paired with a concrete future research direction",
    ],
    guidance:
      "State the methodological and scope limitations honestly — sample, context, design, measurement — and pair each one with a concrete direction for future research. No hedging, no self-praise.",
  },
  {
    key: "references",
    heading: "References",
    wordMin: 0,
    wordMax: 0,
    appliesTo: "all",
    checklist: [
      "One consistent referencing style, applied to every entry",
      "Every in-text citation appears in the list, and every entry is cited",
      "Recent and seminal work both represented",
    ],
    guidance:
      "Produce the reference list in one consistent style. Only include works cited in the text, and cite every work listed.",
  },
];

export const PROPOSAL_ONLY_SECTIONS: GuidelineSection[] = [
  {
    key: "workplan",
    heading: "Work Plan and Timeline",
    wordMin: 200,
    wordMax: 400,
    appliesTo: "all",
    checklist: [
      "Phases of the study with activities and deliverables",
      "Timeline by month or term",
      "Milestones tied to supervision or review points",
    ],
    guidance:
      "Set out the study in phases with activities, deliverables, a month-by-month timeline, and the milestones at which supervision or committee review takes place.",
  },
  {
    key: "ethics",
    heading: "Ethical Considerations",
    wordMin: 150,
    wordMax: 300,
    appliesTo: "all",
    checklist: [
      "Ethics approval route and body",
      "Informed consent, anonymity and confidentiality",
      "Data protection and storage",
      "Risk to participants and mitigation",
    ],
    guidance:
      "State the ethics approval route and body, then the informed consent, anonymity, confidentiality and data protection arrangements, and how any risk to participants is mitigated.",
  },
  {
    key: "expected-outcomes",
    heading: "Expected Outcomes and Contributions",
    wordMin: 200,
    wordMax: 350,
    appliesTo: "all",
    checklist: [
      "Anticipated findings stated as expectations, not claims",
      "Theoretical contribution",
      "Practical / policy contribution",
      "Dissemination plan (journal, conference)",
    ],
    guidance:
      "State what you expect to find, framed as expectations rather than claims. Then give the theoretical contribution, the practical or policy contribution, and the dissemination plan including the target journal and conference.",
  },
  {
    key: "budget",
    heading: "Budget and Resources",
    wordMin: 100,
    wordMax: 250,
    appliesTo: "all",
    checklist: ["Cost lines with amounts", "Funding source or self-funded statement", "Justification for each cost line"],
    guidance:
      "Itemise the cost lines with amounts and a one-line justification each, then state the funding source or that the study is self-funded.",
  },
];

/**
 * Undergraduate project report, transcribed from the UPSA Department of
 * Communication Studies "Simplified Framework for Project Work Supervision"
 * (GUIDELINES FOR PROJECT WORK SUPERVISION - UNDERGRADUATE.pdf).
 *
 * Five chapters: Introduction (nine sections) -> Literature Review (the
 * theoretical review, empirical review and conceptual framework) ->
 * Methodology (eight sections, branching on quantitative vs qualitative) ->
 * Data Presentation, Analysis and Discussion -> Summary, Conclusions and
 * Recommendations. Expected length 7,000-10,000 words (FULL_PROJECT).
 */

export const PROJECT_SECTIONS: GuidelineSection[] = [
  {
    key: "project-background",
    heading: "Chapter One — Background of the Study",
    wordMin: 500,
    wordMax: 700,
    appliesTo: "all",
    checklist: [
      "The general issue or phenomenon under study",
      "Historical or social context of the topic",
      "What previous studies have said on the topic, citing related literature to corroborate",
      "Why the area being investigated is important",
      "Movement from the global perspective to the African perspective, then the Ghanaian context, then the specific research focus",
    ],
    guidance:
      "Introduce the research topic and its context. Explain the general issue or phenomenon under study, its historical or social context, and what previous studies have said — citing related literature to corroborate. Establish why the area is important. Follow the guideline's funnel structure: begin with the global perspective, narrow to the African perspective, then the Ghanaian context, and end at the specific research focus.",
  },
  {
    key: "project-problem",
    heading: "Chapter One — Statement of the Problem",
    wordMin: 400,
    wordMax: 600,
    appliesTo: "all",
    checklist: [
      "What is wrong, missing, or not well understood in prior literature",
      "Evidence that the problem exists",
      "The research gap — the area that requires resolution for which the study is necessary",
      "A closing statement of why the study is necessary",
    ],
    guidance:
      "Clearly identify the specific issue the research addresses. Describe what is wrong, missing or not well understood in the prior literature, show evidence that the problem exists, and identify the research gap — the area requiring resolution for which this study is necessary. End with a statement of why the study is necessary.",
  },
  {
    key: "project-objectives",
    heading: "Chapter One — Objectives of the Study",
    wordMin: 200,
    wordMax: 300,
    appliesTo: "all",
    checklist: [
      "A general objective stating the overall aim of the research",
      "Specific objectives stating smaller measurable goals, introduced by the preamble 'The objectives of the study are:' and numbered",
      "Objectives phrased with action verbs such as 'to find out', 'to explore', 'to investigate'",
    ],
    guidance:
      "State the general objective — the overall aim of the research — then the specific objectives as smaller measurable goals. Introduce the list with the preamble 'The objectives of the study are:' and phrase each objective with an action verb: 'to find out…', 'to explore…', 'to investigate…'. Number the specific objectives.",
  },
  {
    key: "project-questions",
    heading: "Chapter One — Research Questions",
    wordMin: 100,
    wordMax: 200,
    appliesTo: "qualitative",
    checklist: [
      "Questions the research seeks to answer, each one clear",
      "Each question aligned with an objective",
      "Questions that guide the analysis",
    ],
    guidance:
      "Pose the questions the research seeks to answer. Each must be clear, align with an objective, and guide the analysis. Ask one question per specific objective where possible.",
  },
  {
    key: "project-hypotheses",
    heading: "Chapter One — Research Hypotheses",
    wordMin: 100,
    wordMax: 200,
    appliesTo: "quantitative",
    checklist: [
      "Testable statements predicting relationships between variables",
      "A null hypothesis (H0) stating no relationship",
      "An alternative hypothesis (H1) stating a relationship exists",
      "Directional and testable forms, e.g. 'H0: Social media use has no significant effect on…' / 'H1: Social media use significantly influences…'",
    ],
    guidance:
      "State testable hypotheses predicting relationships between variables. For each pairing give the null hypothesis (H0) — no relationship — and the alternative (H1) — a relationship exists — in the guideline's form: 'H0: X has no significant effect on Y among Z' / 'H1: X significantly influences Y among Z'. Keep them directional and testable.",
  },
  {
    key: "project-significance",
    heading: "Chapter One — Significance of the Study",
    wordMin: 200,
    wordMax: 300,
    appliesTo: "all",
    checklist: [
      "Who will benefit from the research and how (scholars, policymakers, media practitioners, students, institutions)",
      "Practical contributions",
      "Academic contributions",
      "Policy contributions",
    ],
    guidance:
      "Explain who will benefit from the research and how. Name the beneficiaries — scholars, policymakers, media practitioners, students, institutions — and spell out the practical, academic and policy contributions each group gains.",
  },
  {
    key: "project-scope",
    heading: "Chapter One — Scope of the Study",
    wordMin: 150,
    wordMax: 250,
    appliesTo: "all",
    checklist: [
      "Geographic scope",
      "Population studied",
      "Time period",
      "Variables examined",
    ],
    guidance:
      "Specify the boundaries of the research: the geographic scope, the population studied, the time period, and the variables examined. State each as a deliberate boundary, e.g. 'The study focuses on undergraduate students in selected public universities in Ghana.'",
  },
  {
    key: "project-limitations",
    heading: "Chapter One — Limitations of the Study",
    wordMin: 150,
    wordMax: 200,
    appliesTo: "all",
    checklist: [
      "Factors beyond the researcher's control that may affect the study",
      "Each limitation explained — e.g. limited time, small sample size, restricted access to respondents, limited data availability",
      "How each may affect the results",
    ],
    guidance:
      "Identify the factors beyond the researcher's control that may affect the study — limited time, small sample size, restricted access to respondents, limited data availability — and explain how each may affect the results.",
  },
  {
    key: "project-definitions",
    heading: "Chapter One — Definition of Key Terms",
    wordMin: 150,
    wordMax: 200,
    appliesTo: "all",
    checklist: [
      "Important concepts used in the study, each defined",
      "Definitions that show how each term is used in this study",
    ],
    guidance:
      "Define the important concepts used in the study so readers understand them clearly. Each definition should show how the term is used in this study, not merely a dictionary meaning. Format each as the term, a colon, and its working definition.",
  },
  {
    key: "project-theoretical-review",
    heading: "Chapter Two — Theoretical Review",
    wordMin: 550,
    wordMax: 800,
    appliesTo: "all",
    checklist: [
      "The theories that explain the research topic",
      "Who developed each theory",
      "The main assumptions of each theory",
      "The relevance of each theory to this study",
    ],
    guidance:
      "Discuss the theories that explain the research topic. For each theory: who developed it, its main assumptions, and its relevance to this study. Ground each in its original literature and connect it explicitly to the study's variables.",
  },
  {
    key: "project-empirical-review",
    heading: "Chapter Two — Empirical Review",
    wordMin: 850,
    wordMax: 1100,
    appliesTo: "all",
    checklist: [
      "Previous studies conducted on the topic, reviewed one by one",
      "For each study: its purpose (often derived from the project topic), methods used, and findings",
      "Similarities and differences between each study and this one",
      "The research gaps the review identifies",
    ],
    guidance:
      "Review previous studies conducted on the topic. For each study discuss the purpose of the study, the methods used, and the findings, then state the similarities and differences with your own study. The section must surface the research gaps the study will fill.",
  },
  {
    key: "project-conceptual-framework",
    heading: "Chapter Two — Conceptual Framework",
    wordMin: 300,
    wordMax: 400,
    appliesTo: "all",
    checklist: [
      "A diagram or explanation showing relationships between variables or concepts",
      "Independent variable(s) linked to the dependent variable",
      "A short narrative explaining the linkages the diagram shows",
    ],
    guidance:
      "Present a diagram or explanation showing the relationships between the variables or concepts — the independent variable(s) feeding the dependent variable, e.g. 'Social Media Exposure → Political Participation'. Describe in prose what the framework claims and why the linkages are expected. Flag the diagram as INSERT FIGURE 1 HERE ABOUT where it belongs.",
  },
  {
    key: "project-design",
    heading: "Chapter Three — Research Design",
    wordMin: 200,
    wordMax: 300,
    appliesTo: "all",
    checklist: [
      "The overall strategy of the research (survey, experiment, case study, ethnography or another design)",
      "Why the design is suitable for this study",
    ],
    guidance:
      "Explain the overall strategy of the research — survey, experiment, case study, ethnography or another design — and justify why that design suits this study's questions.",
  },
  {
    key: "project-population",
    heading: "Chapter Three — Population of the Study",
    wordMin: 150,
    wordMax: 250,
    appliesTo: "all",
    checklist: [
      "The entire group the research focuses on",
      "Population defined with its boundary (e.g. all undergraduate students in Ghanaian universities)",
    ],
    guidance:
      "Define the entire group the research focuses on, with its boundary stated clearly, e.g. 'All undergraduate students in Ghanaian universities.'",
  },
  {
    key: "project-sampling",
    heading: "Chapter Three — Sample and Sampling Technique",
    wordMin: 200,
    wordMax: 300,
    appliesTo: "all",
    checklist: [
      "The sampling technique used (random, stratified, purposive, snowball or another)",
      "How respondents were selected",
      "Why that technique was chosen",
    ],
    guidance:
      "Because studying the entire population is difficult, state the sample and the technique used to select it — random, stratified, purposive, snowball or another. Explain how respondents were selected and why that technique fits the study.",
  },
  {
    key: "project-data-collection",
    heading: "Chapter Three — Data Collection Methods",
    wordMin: 200,
    wordMax: 300,
    appliesTo: "all",
    checklist: [
      "How data was obtained (questionnaires, interviews, focus groups, observation, document analysis)",
      "The instruments or routes used for each method",
    ],
    guidance:
      "Explain how the data was obtained — through questionnaires, interviews, focus groups, observation or document analysis — and the route each method used.",
  },
  {
    key: "project-instruments",
    heading: "Chapter Three — Research Instruments",
    wordMin: 200,
    wordMax: 300,
    appliesTo: "all",
    checklist: [
      "The tools used to collect data (structured questionnaire, interview guide, observation checklist)",
      "What each instrument measures and how it is administered",
    ],
    guidance:
      "Describe the tools used to collect data — the structured questionnaire, interview guide or observation checklist — and what each measures and how it is administered.",
  },
  {
    key: "project-validity",
    heading: "Chapter Three — Validity and Reliability",
    wordMin: 150,
    wordMax: 250,
    appliesTo: "quantitative",
    checklist: [
      "Validity — that the instrument measures what it is supposed to measure",
      "Reliability — that the instrument produces consistent results",
      "Evidence for both (pilot study, Cronbach's alpha, expert review)",
    ],
    guidance:
      "Show the quality of the research instrument: validity — the instrument measures what it is supposed to measure — and reliability — it produces consistent results. Give the evidence for both, such as a pilot study, Cronbach's alpha or expert review.",
  },
  {
    key: "project-trustworthiness",
    heading: "Chapter Three — Trustworthiness",
    wordMin: 150,
    wordMax: 250,
    appliesTo: "qualitative",
    checklist: [
      "Credibility",
      "Transferability",
      "Dependability",
      "Confirmability",
    ],
    guidance:
      "Address the four trustworthiness criteria for qualitative research — credibility, transferability, dependability and confirmability — with the specific strategy used for each.",
  },
  {
    key: "project-analysis-procedure",
    heading: "Chapter Three — Data Analysis Procedure",
    wordMin: 200,
    wordMax: 300,
    appliesTo: "all",
    checklist: [
      "How the data was analysed",
      "Quantitative: the statistics used (percentages, means, regression, correlation)",
      "Qualitative: the analytic route (coding, thematic analysis, narrative interpretation)",
    ],
    guidance:
      "Explain how the data was analysed. For quantitative work state the statistics — percentages, means, regression, correlation; for qualitative work the analytic route — coding, thematic analysis, narrative interpretation — and tie the analysis back to each research question or hypothesis.",
  },
  {
    key: "project-data-presentation",
    heading: "Chapter Four — Data Presentation and Analysis",
    wordMin: 800,
    wordMax: 1100,
    appliesTo: "all",
    checklist: [
      "Quantitative: tables, graphs and statistical interpretation",
      "Qualitative: themes, narratives and direct quotations",
      "The data interpreted in relation to the research questions",
    ],
    guidance:
      "Present the data and analyse it. For quantitative studies use tables, graphs and statistical interpretation; for qualitative studies use themes, narratives and direct quotations. Interpret what the data means in relation to the research questions. Flag tables as INSERT TABLE n HERE ABOUT where they belong.",
  },
  {
    key: "project-discussion",
    heading: "Chapter Four — Discussion of Findings",
    wordMin: 500,
    wordMax: 650,
    appliesTo: "all",
    checklist: [
      "Each finding discussed in the light of relevant literature",
      "Agreements with prior studies named ('the results align with what McNair (2023) found…')",
      "Departures from prior studies named and explained",
      "The relevance of the results stated",
    ],
    guidance:
      "Discuss the results in the light of relevant literature that may affirm or digress from them, and indicate the relevance of the results. Use the guideline's comparative pattern — e.g. 'The results align with, or corroborate, what McNair (2023) found in his study that…' — naming the studies and explaining agreements and disagreements.",
  },
  {
    key: "project-summary-findings",
    heading: "Chapter Five — Summary of Findings",
    wordMin: 300,
    wordMax: 400,
    appliesTo: "all",
    checklist: [
      "A brief overview of the major results of the study",
      "Findings presented in line with the research questions or objectives",
    ],
    guidance:
      "Give a brief overview of the major results of the study, presented in line with the research questions. Summarise; do not re-interpret.",
  },
  {
    key: "project-conclusions",
    heading: "Chapter Five — Conclusions",
    wordMin: 300,
    wordMax: 400,
    appliesTo: "all",
    checklist: [
      "The overall meaning of the findings interpreted",
      "Conclusions drawn only from the findings presented",
    ],
    guidance:
      "Interpret the overall meaning of the findings. Draw conclusions only from what the data showed — no new results or citations.",
  },
  {
    key: "project-recommendations",
    heading: "Chapter Five — Recommendations and Suggestions for Further Research",
    wordMin: 250,
    wordMax: 400,
    appliesTo: "all",
    checklist: [
      "Practical, theoretical or policy implications based on the findings",
      "Recommendations addressed to the beneficiaries named in the significance section",
      "Areas future researchers could investigate",
    ],
    guidance:
      "Provide practical, theoretical or policy implications based on the findings, with recommendations addressed to the beneficiaries named in the significance section. Then highlight the areas future researchers could investigate.",
  },
  {
    key: "references",
    heading: "References",
    wordMin: 0,
    wordMax: 0,
    appliesTo: "all",
    checklist: [
      "One consistent referencing style, applied to every entry",
      "Every in-text citation appears in the list, and every entry is cited",
    ],
    guidance:
      "Produce the reference list in one consistent style. Only include works cited in the text, and cite every work listed.",
  },
];

/** Front matter that journals require even though the guideline does not itemise it. */
export const FRONT_MATTER: GuidelineSection = {
  key: "abstract",
  heading: "Abstract and Keywords",
  wordMin: 150,
  wordMax: 250,
  appliesTo: "all",
  checklist: [
    "Purpose and research problem",
    "Design, sample and analysis",
    "Headline findings",
    "Implications and originality",
    "Five to six keywords",
  ],
  guidance:
    "Write a structured abstract: purpose, design/methodology/approach, findings, implications, originality. Then list five to six keywords, ordering them from the most to the least specific.",
};

export function getSections(kind: ManuscriptKind, studyType: StudyType): GuidelineSection[] {
  const base = ARTICLE_SECTIONS.filter((section) => appliesToStudy(section, studyType));
  const withFrontMatter = kind === "abstract" ? [FRONT_MATTER] : [FRONT_MATTER, ...base];
  if (kind === "proposal") {
    const references = withFrontMatter.filter((section) => section.key === "references");
    const rest = withFrontMatter.filter((section) => section.key !== "references");
    const proposalBody = rest.filter((section) => section.key !== "results" && section.key !== "results-qualitative" && section.key !== "discussion");
    return [...proposalBody, ...PROPOSAL_ONLY_SECTIONS, ...references];
  }
  if (kind === "project") {
    return PROJECT_SECTIONS.filter((section) => appliesToStudy(section, studyType));
  }
  return withFrontMatter;
}

function appliesToStudy(section: GuidelineSection, studyType: StudyType): boolean {
  if (section.appliesTo === "all") return true;
  if (studyType === "mixed") return true;
  return section.appliesTo === studyType;
}

/** Sum of the guideline's lower/upper word budgets for a template. */
export function wordBudget(sections: GuidelineSection[]): { min: number; max: number } {
  return sections.reduce(
    (acc, section) => ({ min: acc.min + section.wordMin, max: acc.max + section.wordMax }),
    { min: 0, max: 0 },
  );
}

export const MANUSCRIPT_KINDS: { value: ManuscriptKind; label: string; blurb: string }[] = [
  { value: "article", label: "Journal article", blurb: "Full manuscript written against the publication guideline." },
  { value: "proposal", label: "Research proposal", blurb: "Guideline sections plus work plan, ethics, expected outcomes and budget." },
  { value: "abstract", label: "Abstract only", blurb: "Structured abstract with keywords, for a conference or call for papers." },
  { value: "project", label: "Undergraduate project", blurb: "Five-chapter project report to the undergraduate supervision framework: Background → Problem → Objectives → Literature → Methodology → Findings → Conclusions. 7,000–10,000 words." },
];

export const STUDY_TYPES: { value: StudyType; label: string }[] = [
  { value: "quantitative", label: "Quantitative" },
  { value: "qualitative", label: "Qualitative" },
  { value: "mixed", label: "Mixed methods" },
];

export const RESEARCH_TYPES: { value: ResearchType; label: string }[] = [
  { value: "empirical", label: "Empirical research" },
  { value: "conceptual", label: "Conceptual research" },
  { value: "systematic-review", label: "Systematic review" },
  { value: "narrative-review", label: "Narrative review" },
  { value: "case-study", label: "Case study" },
  { value: "editorial", label: "Editorial" },
];

export function studyTypeLabel(value: string): string {
  return STUDY_TYPES.find((entry) => entry.value === value)?.label ?? value;
}

export function researchTypeLabel(value: string): string {
  return RESEARCH_TYPES.find((entry) => entry.value === value)?.label ?? value;
}

export const MANUSCRIPT_STATUSES = [
  "draft",
  "internal-review",
  "supervisor-review",
  "ready",
  "submitted",
  "published",
] as const;
export type ManuscriptStatus = (typeof MANUSCRIPT_STATUSES)[number];
