import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Callout } from 'fumadocs-ui/components/callout';
import { Card as FumaCard, Cards } from 'fumadocs-ui/components/card';
import { Accordion as FumaAccordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Steps as FumaSteps, Step as FumaStep } from 'fumadocs-ui/components/steps';
import type { ReactNode } from 'react';
import {
  KeyRound,
  Terminal,
  BookOpen,
  Rocket,
  Globe,
  Building,
  Wallet,
  Scale,
  Landmark,
  Send,
  Vault,
  Map,
  ChartLine,
  ChartColumn,
  Table,
  Bell,
} from 'lucide-react';

// Mintlify FontAwesome-style icon names mapped to lucide equivalents
const iconMap: Record<string, ReactNode> = {
  key: <KeyRound size={18} />,
  terminal: <Terminal size={18} />,
  book: <BookOpen size={18} />,
  rocket: <Rocket size={18} />,
  globe: <Globe size={18} />,
  building: <Building size={18} />,
  wallet: <Wallet size={18} />,
  'scale-balanced': <Scale size={18} />,
  'scale-unbalanced': <Scale size={18} />,
  landmark: <Landmark size={18} />,
  telegram: <Send size={18} />,
  vault: <Vault size={18} />,
  map: <Map size={18} />,
  'chart-line': <ChartLine size={18} />,
  'chart-simple': <ChartColumn size={18} />,
  'chart-bar': <ChartColumn size={18} />,
  table: <Table size={18} />,
  bell: <Bell size={18} />,
  'dollar-sign': <ChartLine size={18} />,
};

function resolveIcon(icon?: ReactNode | string): ReactNode {
  if (typeof icon === 'string') return iconMap[icon] ?? null;
  return icon ?? null;
}

// ---- Mintlify compatibility shims ----
// These let the migrated .mdx content keep using Mintlify component names
// while rendering with fumadocs-ui primitives.

function Card(props: {
  title?: string;
  icon?: ReactNode | string;
  href?: string;
  horizontal?: boolean;
  children?: ReactNode;
}) {
  return (
    <FumaCard title={props.title} href={props.href} icon={resolveIcon(props.icon)}>
      {props.children}
    </FumaCard>
  );
}

function CardGroup(props: { cols?: number; children?: ReactNode }) {
  return <Cards>{props.children}</Cards>;
}

function Columns(props: { cols?: number; children?: ReactNode }) {
  return <Cards>{props.children}</Cards>;
}

function Note(props: { children?: ReactNode }) {
  return <Callout type="info">{props.children}</Callout>;
}

function Tip(props: { children?: ReactNode }) {
  return <Callout type="info" title="Tip">{props.children}</Callout>;
}

function Warning(props: { children?: ReactNode }) {
  return <Callout type="warn">{props.children}</Callout>;
}

function Info(props: { children?: ReactNode }) {
  return <Callout type="info">{props.children}</Callout>;
}

function Accordion(props: { title?: string; children?: ReactNode }) {
  return (
    <Accordions>
      <FumaAccordion title={props.title ?? 'Details'}>{props.children}</FumaAccordion>
    </Accordions>
  );
}

function Steps(props: { children?: ReactNode }) {
  return <FumaSteps>{props.children}</FumaSteps>;
}

function Step(props: { title?: string; icon?: string; children?: ReactNode }) {
  return (
    <FumaStep>
      {props.title ? <span className="font-semibold text-base">{props.title}</span> : null}
      {props.children}
    </FumaStep>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Card,
    CardGroup,
    Columns,
    Note,
    Tip,
    Warning,
    Info,
    Accordion,
    Steps,
    Step,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
