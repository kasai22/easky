import type * as React from 'react';

export type IconName = 'arrow-right' | 'arrow-up-right' | 'check' | 'plus' | 'menu' | 'close' | 'alert' | 'info' | 'check-circle' | 'user' | 'briefcase' | 'building' | 'clock';
export interface IconProps { name: IconName; size?: 'md' | 'sm'; /** Accessible name; omit for decorative icons. */ label?: string; className?: string }
export declare function Icon(props: IconProps): React.ReactElement;

export interface ButtonProps {
  /** primary = signal fill (one per view); secondary = outlined. */
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'lg';
  /** Renders an <a> when set. */
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  /** Shows spinner, sets aria-busy, blocks repeat activation. */
  loading?: boolean;
  loadingLabel?: string;
  /** Trailing icon (e.g. 'arrow-right'). */
  icon?: IconName;
  onClick?: React.MouseEventHandler;
  className?: string;
  children: React.ReactNode;
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface TextLinkProps { href: string; /** Adds ↗ icon, target=_blank, rel=noopener, sr-only "(opens in a new tab)". */ external?: boolean; /** No underline at rest + trailing arrow; for "Read case study"-style links. */ standalone?: boolean; className?: string; onClick?: React.MouseEventHandler; children: React.ReactNode }
export declare function TextLink(props: TextLinkProps): React.ReactElement;

export interface TagProps { tone?: 'neutral' | 'signal'; icon?: IconName; children: React.ReactNode }
export declare function Tag(props: TagProps): React.ReactElement;

export interface AttributionBadgeProps { /** Mandatory on every project (FR-006). */ relationship: 'independent' | 'client' | 'employer'; /** Override the default wording, e.g. "Designed at Kudra (employer)". */ label?: string }
export declare function AttributionBadge(props: AttributionBadgeProps): React.ReactElement;

export interface NavLink { label: string; href: string }
export interface SiteHeaderProps { links?: NavLink[]; /** Label of the active route → aria-current="page". */ current?: string; ctaLabel?: string; /** Mobile layout: menu button + disclosure panel. */ compact?: boolean; defaultOpen?: boolean; /** Logo image URL (default: ../../assets/easky-logo-transparent.png). */ logoSrc?: string }
export declare function SiteHeader(props: SiteHeaderProps): React.ReactElement;

export interface SectionHeaderProps { eyebrow?: string; title: React.ReactNode; lead?: React.ReactNode; level?: 1 | 2 | 3; align?: 'start' | 'center'; action?: React.ReactNode }
export declare function SectionHeader(props: SectionHeaderProps): React.ReactElement;

export interface ServiceCardProps { /** Mono index, e.g. "01". */ index: string; title: string; summary: string; deliverables?: string[]; href: string; tag?: string; linkLabel?: string }
export declare function ServiceCard(props: ServiceCardProps): React.ReactElement;

export interface ProjectCardProps { title: string; summary: string; type: string; year?: string | number; href: string; relationship: 'independent' | 'client' | 'employer'; relationshipLabel?: string; /** 16:10 cover. */ image?: string; imageAlt?: string; cover?: React.ReactNode; /** Only when live AND permission allows. */ liveUrl?: string }
export declare function ProjectCard(props: ProjectCardProps): React.ReactElement;

export interface ProcessStep { title: string; text?: string }
export interface ProcessFlowProps { steps: ProcessStep[]; /** Index of the highlighted stage → aria-current="step". */ current?: number; orientation?: 'auto' | 'vertical'; label?: string }
export declare function ProcessFlow(props: ProcessFlowProps): React.ReactElement;

export interface MetricCardProps { value: string; label: string; context?: string; /** Where the number was verified — required for publication. */ source?: string }
export declare function MetricCard(props: MetricCardProps): React.ReactElement;

export interface AccordionItem { question: string; answer: React.ReactNode }
export interface AccordionProps { items: AccordionItem[]; defaultOpen?: number; headingLevel?: 2 | 3 | 4 }
export declare function Accordion(props: AccordionProps): React.ReactElement;

export interface FieldProps { label: string; name: string; as?: 'input' | 'textarea' | 'select'; type?: string; options?: string[]; required?: boolean; hint?: string; error?: string; placeholder?: string; defaultValue?: string; disabled?: boolean; autoComplete?: string; id?: string }
export declare function Field(props: FieldProps): React.ReactElement;

export interface CheckboxProps { name: string; required?: boolean; defaultChecked?: boolean; error?: string; id?: string; children: React.ReactNode }
export declare function Checkbox(props: CheckboxProps): React.ReactElement;

export interface FormAlertProps { tone: 'success' | 'error' | 'info'; title: string; /** Set and focus() it after submit so screen readers land on the result. */ focusable?: boolean; children?: React.ReactNode }
export declare function FormAlert(props: FormAlertProps): React.ReactElement;

export interface CtaBandProps { title: string; text?: string; eyebrow?: string; primaryLabel?: string; primaryHref?: string; secondaryLabel?: string; secondaryHref?: string; /** Defaults to 'dark' (graphite section). */ theme?: 'light' | 'dark' }
export declare function CtaBand(props: CtaBandProps): React.ReactElement;

declare global { interface Window { SK: { Button: typeof Button; TextLink: typeof TextLink; Tag: typeof Tag; AttributionBadge: typeof AttributionBadge; SiteHeader: typeof SiteHeader; SectionHeader: typeof SectionHeader; ServiceCard: typeof ServiceCard; ProjectCard: typeof ProjectCard; ProcessFlow: typeof ProcessFlow; MetricCard: typeof MetricCard; Accordion: typeof Accordion; Field: typeof Field; Checkbox: typeof Checkbox; FormAlert: typeof FormAlert; CtaBand: typeof CtaBand; Icon: typeof Icon } } }
