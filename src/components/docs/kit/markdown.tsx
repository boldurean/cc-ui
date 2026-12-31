import { asMarkdown, md } from 'fumadocs-core/server';
import type { ReactNode } from 'react';
import { anatomyLines, type AnatomyPart } from '@/components/docs/kit/anatomy';
import { calloutTones } from '@/components/docs/kit/callout';
import { checks } from '@/components/docs/kit/checks';
import type { ChoiceProps } from '@/components/docs/kit/choices';
import type { CommandRow } from '@/components/docs/kit/commands';
import { pickRamps, rampsOf, themesOf } from '@/components/docs/kit/color-values';
import {
  aliasColumns,
  aliasRows,
  partColumns,
  partRows,
} from '@/components/docs/kit/primitive-tables';
import type { RoleSample } from '@/components/docs/kit/colors';
import type { DoorProps } from '@/components/docs/kit/doors';
import type { LookProps } from '@/components/docs/kit/looks';
import { guidelineSides } from '@/components/docs/kit/guideline-switch';
import { type Job, jobs } from '@/components/docs/kit/jobs';
import { type Pattern, patternAt, patterns } from '@/components/docs/kit/patterns';
import { pieceGroups, piecesIn } from '@/components/docs/kit/pieces';
import { addCommand, dependencyCommand } from '@/components/docs/kit/install';
import { blocks, fence, quote, table, verdictBody } from '@/components/docs/kit/markdown-text';
import type { RuleLinkProps } from '@/components/docs/kit/principles';
import type { ResourceGroup } from '@/components/docs/kit/sections';
import { loadExampleSource, snippetSource, toInstallCode } from '@/components/docs/kit/sources';
import type { StateProps } from '@/components/docs/kit/states';
import type { AttributeRow, FactRow, PropRow } from '@/components/docs/kit/tables';
import { linesOf, themeLooks } from '@/components/docs/kit/theme';
import { absoluteUrl } from '@/lib/meta';
import { pullUrl, slugOf } from '@/lib/shared';
import themeCss from '@/registry/default/styles/cc.css?raw';

const inline = async (node: ReactNode) => (await md`${node}`).trim();
const code = (text: string) => `\`${text}\``;

const sourceBlock = (source: string | undefined, title: string) =>
  source ? blocks(fence(toInstallCode(source), 'tsx', title)) : '';

const Example = async ({ name }: { name: string }) => {
  asMarkdown();
  return sourceBlock(await loadExampleSource(name), `${name}.tsx`);
};

const Scenes = ({ children }: { children: ReactNode }) => {
  asMarkdown();
  return md`${children}`;
};

type TaskProps = { title: string; about: string; children: ReactNode };

const Task = async ({ title, about, children }: TaskProps) => {
  asMarkdown();
  return blocks(`## ${title}`, `${about}.`, await inline(children));
};

const Scene = async ({ name, children }: { name: string; children: ReactNode }) => {
  asMarkdown();
  const source = sourceBlock(await loadExampleSource(name), `${name}.tsx`);
  return blocks(await inline(children), source.trim());
};

const partLinks = (parts: readonly string[]) =>
  parts.map((name) => `[${name}](/docs/${slugOf(name)})`).join(', ');

type CaseProps = {
  when: string;
  uses: readonly string[];
  scene: string;
  children: ReactNode;
};

const Case = async ({ when, uses, scene, children }: CaseProps) => {
  asMarkdown();
  const source = sourceBlock(await loadExampleSource(scene), `${scene}.tsx`);
  return blocks(await inline(children), `When: ${when}. Take: ${partLinks(uses)}.`, source.trim());
};

const PartsAtWork = ({ pattern }: { pattern: string }) => {
  asMarkdown();
  return blocks(`${partLinks(patternAt(pattern)?.parts ?? [])}.`);
};

const patternLine = ({ slug, name, job, parts }: Pattern) =>
  `- [${name}](/docs/${slug}). ${job} Parts: ${parts.join(', ')}.`;

const PatternList = () => {
  asMarkdown();
  return blocks(patterns.map(patternLine).join('\n'));
};

type SnippetProps = { name: string; title?: string };

const Snippet = ({ name, title }: SnippetProps) => {
  asMarkdown();
  return sourceBlock(snippetSource(name), title ?? `${name}.tsx`);
};

type InstallProps = { item: string; dependencies?: readonly string[] };

const Install = ({ item, dependencies = [] }: InstallProps) => {
  asMarkdown();
  const manual =
    dependencies.length > 0
      ? `To copy the source by hand instead, install its dependencies:\n\n${fence(dependencyCommand('npm', dependencies), 'bash')}`
      : '';
  return blocks(fence(addCommand('npm', item), 'bash'), manual);
};

type CalloutProps = { tone?: keyof typeof calloutTones; label?: string; children: ReactNode };

const Callout = async ({ tone = 'note', label, children }: CalloutProps) => {
  asMarkdown();
  return blocks(quote(`**${label ?? calloutTones[tone].label}**\n\n${await inline(children)}`));
};

const PropsTable = async ({ rows }: { rows: readonly PropRow[] }) => {
  asMarkdown();
  const cells = await Promise.all(
    rows.map(async ({ name, type, default: initial, description }) => [
      code(name),
      code(type),
      initial ? code(initial) : '',
      await inline(description),
    ])
  );
  return blocks(table(['Prop', 'Type', 'Default', 'Description'], cells));
};

type TwoColumnProps = { rows: readonly AttributeRow[]; columns?: readonly [string, string] };

const twoColumns = async (
  rows: readonly AttributeRow[],
  columns: readonly [string, string],
  name: (text: string) => string
) => {
  const cells = await Promise.all(
    rows.map(async (row) => [name(row.name), await inline(row.description)])
  );
  return blocks(table(columns, cells));
};

const AttributesTable = ({ rows, columns = ['Attribute', 'When it is there'] }: TwoColumnProps) => {
  asMarkdown();
  return twoColumns(rows, columns, code);
};

const pullLink = (pr: number | string) => `[#${pr}](${pullUrl(pr)})`;

type FactsProps = { rows: readonly FactRow[]; columns?: readonly [string, string] };

const FactsTable = ({ rows, columns = ['', ''] }: FactsProps) => {
  asMarkdown();
  const facts = rows.map(({ pr, name, description }) => ({
    name,
    description: pr ? (
      <>
        {description} {pullLink(pr)}
      </>
    ) : (
      description
    ),
  }));
  return twoColumns(facts, columns, (text) => text);
};

const PullLink = ({ pr }: { pr: number | string }) => {
  asMarkdown();
  return pullLink(pr);
};

const PrimitivesTable = () => AttributesTable({ rows: partRows, columns: partColumns });

const AliasesTable = () => AttributesTable({ rows: aliasRows, columns: aliasColumns });

const Anatomy = ({ root }: { root: AnatomyPart }) => {
  asMarkdown();
  const lines = anatomyLines(root).map(
    ({ depth, text, note }) => `${'  '.repeat(depth)}${text}${note ? `  // ${note}` : ''}`
  );
  return blocks(fence(lines.join('\n'), 'text'));
};

const Part = async ({ title, children }: { title: string; children?: ReactNode }) => {
  asMarkdown();
  return blocks('---', `**${title}.** ${await inline(children)}`);
};

const link = (href: string) => (href.startsWith('/') ? absoluteUrl(href) : href);

const Resources = ({ groups }: { groups: readonly ResourceGroup[] }) => {
  asMarkdown();
  return blocks(
    ...groups.map(({ title, links }) =>
      [
        `**${title}**`,
        '',
        ...links.map(
          ({ label, href, source }) => `- [${label}](${link(href)})${source ? ` (${source})` : ''}`
        ),
      ].join('\n')
    )
  );
};

type VerdictProps = { caption?: ReactNode; children: ReactNode };

const verdict = async (label: string, { caption, children }: VerdictProps) => {
  asMarkdown();
  const note = caption ? await inline(caption) : '';
  return blocks(`**${label}**${note ? `: ${note}` : ''}`, verdictBody(await inline(children)));
};

const Do = (props: VerdictProps) => verdict('Do', props);
const Dont = (props: VerdictProps) => verdict("Don't", props);

const DoDont = ({ children }: { children: ReactNode }) => {
  asMarkdown();
  return md`${children}`;
};

const GuidelineSwitch = () => {
  asMarkdown();
  return blocks(
    ...guidelineSides.flatMap(({ label, snippet, notes }) => [
      `**${label}**`,
      notes.map(({ title, text }) => `- ${title}. ${text}`).join('\n'),
      sourceBlock(snippetSource(snippet), `${snippet}.tsx`).trim(),
    ])
  );
};

const jobLine = ({ job, component, reasons, not }: Job) =>
  `- **${job}:** [${component}](/docs/${slugOf(component)}). ${[...reasons, not].join(' ')} \`${addCommand('npm', slugOf(component))}\``;

const StartFromJob = () => {
  asMarkdown();
  return blocks(jobs.map(jobLine).join('\n'));
};

const AllComponents = () => {
  asMarkdown();
  return blocks(
    ...pieceGroups.flatMap((group) => [
      `## ${group.title}`,
      `${group.about}.`,
      piecesIn(group)
        .map(({ component }) => `- [${component}](/docs/${slugOf(component)})`)
        .join('\n'),
    ])
  );
};

const Doors = ({ children }: { children: ReactNode }) => {
  asMarkdown();
  return md`${children}`;
};

const Door = async ({ to, title, children }: DoorProps) => {
  asMarkdown();
  return `- [${title}](/docs/${to}). ${await inline(children)}\n`;
};

const Checks = () => {
  asMarkdown();
  return blocks(checks.map(({ title, text }) => `- **${title}.** ${text}`).join('\n'));
};

const Choices = ({ children }: { children: ReactNode }) => {
  asMarkdown();
  return md`${children}`;
};

const Choice = async ({ component, job, children }: ChoiceProps) => {
  asMarkdown();
  return `- **${job}:** [${component}](/docs/${slugOf(component)}). ${await inline(children)}\n`;
};

const RuleLink = async ({ href, children }: RuleLinkProps) => {
  asMarkdown();
  return `\n- [${await inline(children)}](${href})`;
};

const Steps = ({ children }: { children: ReactNode }) => {
  asMarkdown();
  return md`${children}`;
};

const Step = async ({ title, children }: { title: ReactNode; children?: ReactNode }) => {
  asMarkdown();
  const body = (await inline(children))
    .split('\n')
    .map((line) => (line.length > 0 ? `   ${line}` : line))
    .join('\n');
  return `1. **${await inline(title)}**\n\n${body}\n\n`;
};

const ramps = rampsOf(themeCss);
const themes = themesOf(themeCss);

const Palette = ({ names }: { names: readonly string[] }) => {
  asMarkdown();
  const picked = pickRamps(ramps, names);
  const steps = picked.at(0)?.swatches.map(({ step }) => step) ?? [];
  const shade = ({ swatches }: (typeof picked)[number], step: string) => {
    const swatch = swatches.find((one) => one.step === step);
    return swatch ? code(swatch.hex) : '';
  };
  return blocks(
    table(
      ['Color', ...steps],
      picked.map((ramp) => [ramp.name, ...steps.map((step) => shade(ramp, step))])
    )
  );
};

const Roles = ({ samples }: { samples: readonly RoleSample[] }) => {
  asMarkdown();
  const value = (theme: Record<string, string>, role: string) => code(theme[`--${role}`] ?? '');
  return blocks(
    table(
      ['Role', 'Light', 'Dark'],
      samples.map(({ role }) => [
        code(`--${role}`),
        value(themes.light, role),
        value(themes.dark, role),
      ])
    )
  );
};

const Commands = ({ rows }: { rows: readonly CommandRow[] }) => {
  asMarkdown();
  return blocks(
    rows.map((row) => `- **${row.name}.** ${row.note} ${code(row.command)}`).join('\n')
  );
};

const Look = async ({ name, children }: LookProps) => {
  asMarkdown();
  return `\n- **${name}.** ${await inline(children)}`;
};

type ColorJobsProps = { title: string; note: string; children: ReactNode };

const ColorJobs = ({ title, note, children }: ColorJobsProps) => {
  asMarkdown();
  return md`\n**${title}.** ${note}.\n${children}\n`;
};

const ColorJob = async ({ name, children }: { name: string; children: ReactNode }) => {
  asMarkdown();
  return `\n- **${name}.** ${await inline(children)}`;
};

type TextStyleProps = { name: string; look: string; children: ReactNode };

const TextStyle = async ({ name, look, children }: TextStyleProps) => {
  asMarkdown();
  return `\n- **${name}** ${code(look)}. ${await inline(children)}`;
};

const State = ({ name, note, token }: StateProps) => {
  asMarkdown();
  return `\n- **${name}.** ${note}${token ? ` ${code(token)}` : ''}`;
};

const ThemeLooks = () => {
  asMarkdown();
  const looks = themeLooks.map(({ name, theme, note }) => {
    const lines = linesOf(theme).map(code).join(', ');
    return `- **${name}.** ${note ?? lines}`;
  });
  return blocks(looks.join('\n'));
};

const CheckYourScreen = () => {
  asMarkdown();
  return blocks(
    'On the page, people paste code and see the findings. An agent runs the same rules with ESLint or Oxlint: [Lint rules](/docs/lint).'
  );
};

const LiveOnly = () => {
  asMarkdown();
  return '';
};

export const markdownComponents = {
  Example,
  Demo: Example,
  Scenes,
  Task,
  Scene,
  Case,
  PartsAtWork,
  PatternList,
  Snippet,
  Install,
  Callout,
  PropsTable,
  AttributesTable,
  FactsTable,
  PrimitivesTable,
  AliasesTable,
  Anatomy,
  Part,
  Resources,
  Do,
  Dont,
  DoDont,
  Commands,
  Look,
  Looks: Choices,
  ColorJobs,
  ColorJob,
  TextStyles: Choices,
  TextStyle,
  States: Choices,
  State,
  Steps,
  Step,
  Palette,
  Roles,
  PullLink,
  StartFromJob,
  AllComponents,
  Door,
  Doors,
  GuidelineSwitch,
  Checks,
  CheckYourScreen,
  Choices,
  Choice,
  Principle: Choices,
  PrinciplePicture: LiveOnly,
  RuleLinks: Choices,
  RuleLink,
  ThemeSample: LiveOnly,
  ThemeLooks,
  WatchExample: LiveOnly,
  LastVisit: LiveOnly,
  NewMark: LiveOnly,
  ToastProvider: LiveOnly,
  AnchoredToastProvider: LiveOnly,
};
