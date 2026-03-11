// ─── Content Schema for Landing Pages ───

export interface LandingMeta {
  title: string;
  subtitle: string;
  presenter?: string;
  role?: string;
  date: string;
  slug: string;
}

// ─── Frame (Section) Types ───

export type FrameLayout =
  | "hero"
  | "pillars"
  | "comparison"
  | "columns"
  | "timeline"
  | "closing"
  | "examples";

export interface BaseFrame {
  id: string;
  title: string;
  subtitle?: string;
  tag?: string;
  layout: FrameLayout;
  quote?: string;
}

// Hero: headline, intro text, optional cards
export interface HeroCard {
  icon?: string;
  title: string;
  items: string[];
}

export interface HeroContent {
  headline: string;
  introText?: string;
  cards?: HeroCard[];
}

export interface HeroFrame extends BaseFrame {
  layout: "hero";
  content: HeroContent;
}

// Pillars: 2-3 numbered pillars
export interface Pillar {
  number: string;
  word: string;
  description: string;
  color: string;
}

export interface PillarsContent {
  headline?: string;
  subHeadline?: string;
  pillars: Pillar[];
  note?: string;
}

export interface PillarsFrame extends BaseFrame {
  layout: "pillars";
  content: PillarsContent;
}

// Comparison: two columns (before/after, yes/no)
export interface ComparisonColumn {
  label: string;
  color: string;
  items: string[];
}

export interface ComparisonContent {
  leftColumn: ComparisonColumn;
  rightColumn: ComparisonColumn;
  detail?: string;
}

export interface ComparisonFrame extends BaseFrame {
  layout: "comparison";
  content: ComparisonContent;
}

// Columns: 2-3 detail columns
export interface DetailColumn {
  title: string;
  color: string;
  items: string[];
}

export interface ColumnsContent {
  columns: DetailColumn[];
  note?: string;
}

export interface ColumnsFrame extends BaseFrame {
  layout: "columns";
  content: ColumnsContent;
}

// Timeline: horizontal steps + lessons table
export interface TimelineStep {
  label: string;
  status: "ok" | "fail";
  detail: string;
}

export interface TimelineContent {
  steps: TimelineStep[];
  lessonsTable?: {
    headers: string[];
    rows: string[][];
  };
  speech?: string;
  detail?: string;
}

export interface TimelineFrame extends BaseFrame {
  layout: "timeline";
  content: TimelineContent;
}

// Closing: final blocks
export interface ClosingBlock {
  number: string;
  title: string;
  description: string;
  color: string;
}

export interface ClosingContent {
  blocks: ClosingBlock[];
  finalQuote?: string;
  modelFlow?: string;
  speech?: string;
}

export interface ClosingFrame extends BaseFrame {
  layout: "closing";
  content: ClosingContent;
}

// Examples: valid/invalid examples grid
export interface Example {
  label: string;
  text: string;
  explanation: string;
  valid: boolean;
}

export interface ExamplesContent {
  examples: Example[];
}

export interface ExamplesFrame extends BaseFrame {
  layout: "examples";
  content: ExamplesContent;
}

// Union type
export type Frame =
  | HeroFrame
  | PillarsFrame
  | ComparisonFrame
  | ColumnsFrame
  | TimelineFrame
  | ClosingFrame
  | ExamplesFrame;

// ─── Full Landing Document ───

export interface LandingDocument {
  meta: LandingMeta;
  frames: Frame[];
}

// ─── Sidebar Navigation (derived from frames) ───

export interface NavItem {
  id: string;
  title: string;
  children?: NavItem[];
}
