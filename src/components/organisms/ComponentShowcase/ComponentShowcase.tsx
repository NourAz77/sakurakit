import type { ReactNode } from "react";
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  type BadgeTone,
  Button,
  Card,
  Checkbox,
  DataTable,
  type DataTableColumn,
  EmptyState,
  FormField,
  Heading,
  Icon,
  type IconName,
  iconNames,
  Input,
  LinkButton,
  Note,
  Pagination,
  Progress,
  Radio,
  Select,
  Spinner,
  StepIndicator,
  Switch,
  Tabs,
  Text,
  Textarea,
} from "@sakurakit/ui/next";
import { Breadcrumbs, DocSection } from "@/components/molecules";
import type { HomeContent } from "@/lib/content";
import OverlaysDemo from "./OverlaysDemo";
import TagsDemo from "./TagsDemo";

type ComponentShowcaseProps = {
  codeLabel: string;
  sections: HomeContent["sections"];
};

type Member = HomeContent["sections"]["data"]["rows"][number];

const statusTones: Record<string, BadgeTone> = { active: "success", away: "warning", offline: "neutral" };
const badgeTones: BadgeTone[] = ["neutral", "primary", "info", "success", "warning", "danger"];
const alertTones = ["info", "success", "warning", "danger"] as const;

const Row = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap items-center gap-3">{children}</div>;

const ComponentShowcase = ({ codeLabel, sections }: ComponentShowcaseProps) => {
  const { buttons, badges, alerts, typography, forms, cards, tabs, accordion, overlays, navigation, data, feedback } = sections;
  const section = (id: keyof HomeContent["sections"]) => ({
    id,
    title: sections[id].title,
    description: sections[id].description,
    code: sections[id].code,
    codeLabel,
  });

  const columns: DataTableColumn<Member>[] = [
    {
      key: "name",
      header: data.columns.name,
      cell: (row) => (
        <span className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <span className="font-semibold text-heading">{row.name}</span>
        </span>
      ),
    },
    { key: "role", header: data.columns.role, cell: (row) => row.role },
    {
      key: "status",
      header: data.columns.status,
      cell: (row) => <Badge tone={statusTones[row.status]}>{data.statuses[row.status as keyof typeof data.statuses]}</Badge>,
    },
    {
      key: "progress",
      header: data.columns.progress,
      cell: (row) => <Progress value={row.progress} label={`${data.progressLabel} — ${row.name}`} showValue className="min-w-32" />,
    },
  ];

  return (
    <>
        <DocSection {...section("buttons")}>
          <Row>
            <Button>{buttons.labels.primary}</Button>
            <Button variant="secondary">{buttons.labels.secondary}</Button>
            <Button variant="ghost">{buttons.labels.ghost}</Button>
            <Button variant="danger">{buttons.labels.danger}</Button>
          </Row>
          <Row>
            <Button size="sm">{buttons.labels.small}</Button>
            <Button size="md">{buttons.labels.medium}</Button>
            <Button size="lg">{buttons.labels.large}</Button>
          </Row>
          <Row>
            <Button loading>{buttons.labels.loading}</Button>
            <Button disabled>{buttons.labels.disabled}</Button>
            <Button variant="secondary">
              <Icon name="mail" size={16} />
              {buttons.labels.icon}
            </Button>
            <LinkButton href="/contact" variant="secondary">
              {buttons.labels.link}
              <Icon name="arrow" size={16} />
            </LinkButton>
          </Row>
        </DocSection>

        <DocSection {...section("badges")}>
          <Row>
            {badgeTones.map((tone) => (
              <Badge key={tone} tone={tone}>
                {badges.labels[tone]}
              </Badge>
            ))}
          </Row>
          <TagsDemo tags={badges.tags} removeLabel={badges.remove} restoreLabel={badges.restore} />
        </DocSection>

        <DocSection {...section("alerts")}>
          {alertTones.map((tone) => (
            <Alert key={tone} tone={tone}>
              {alerts.items[tone]}
            </Alert>
          ))}
          <Note>{alerts.note}</Note>
        </DocSection>

        <DocSection {...section("typography")}>
          <div className="flex flex-col gap-3">
            {typography.headings.map((text, index) => (
              <Heading key={text} level={(index + 1) as 1 | 2 | 3 | 4}>
                {text}
              </Heading>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <Text size="lg">{typography.lead}</Text>
            <Text>{typography.body}</Text>
            <Text size="sm" tone="muted">
              {typography.muted}
            </Text>
            <Text size="sm" tone="danger">
              {typography.danger}
            </Text>
            <Text size="sm" tone="success">
              {typography.success}
            </Text>
          </div>
        </DocSection>

        <DocSection {...section("forms")}>
          <form className="grid gap-5 sm:grid-cols-2">
            <FormField label={forms.labels.name} htmlFor="demo-name" required>
              <Input id="demo-name" placeholder={forms.placeholders.name} />
            </FormField>
            <FormField label={forms.labels.email} htmlFor="demo-email" required error={forms.error}>
              <Input id="demo-email" type="email" dir="ltr" invalid defaultValue="name@" aria-describedby="demo-email-message" />
            </FormField>
            <FormField label={forms.labels.country} htmlFor="demo-country" hint={forms.hint}>
              <Select id="demo-country" defaultValue="" aria-describedby="demo-country-message">
                <option value="" disabled>
                  —
                </option>
                {forms.countries.map((country) => (
                  <option key={country}>{country}</option>
                ))}
              </Select>
            </FormField>
            <FormField label={forms.labels.disabled} htmlFor="demo-disabled">
              <Input id="demo-disabled" disabled placeholder={forms.placeholders.disabled} />
            </FormField>
            <div className="sm:col-span-2">
              <FormField label={forms.labels.message} htmlFor="demo-message">
                <Textarea id="demo-message" rows={3} placeholder={forms.placeholders.message} />
              </FormField>
            </div>
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-medium text-foreground">{forms.labels.plan}</legend>
              {[forms.labels.planBasic, forms.labels.planPro, forms.labels.planTeam].map((plan, index) => (
                <label key={plan} className="flex items-center gap-2 text-sm">
                  <Radio name="demo-plan" value={plan} defaultChecked={index === 1} />
                  {plan}
                </label>
              ))}
            </fieldset>
            <div className="flex flex-col gap-3 sm:justify-end">
              <label className="flex items-center gap-2 text-sm">
                <Checkbox defaultChecked />
                {forms.labels.terms}
              </label>
              <label className="flex items-center gap-3 text-sm">
                <Switch defaultChecked />
                {forms.labels.notifications}
              </label>
            </div>
            <div className="sm:col-span-2">
              <Button type="button">{forms.labels.submit}</Button>
            </div>
          </form>
        </DocSection>

        <DocSection {...section("cards")}>
          <ul className="grid gap-5 md:grid-cols-3">
            {cards.items.map((card) => (
              <Card as="li" key={card.title} className="flex flex-col gap-3 transition duration-200 hover:-translate-y-1 hover:shadow-lift motion-reduce:transform-none">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-sm bg-brand text-primary-foreground">
                    <Icon name={card.icon as IconName} />
                  </span>
                  <Badge>{card.badge}</Badge>
                </div>
                <Heading level={3} size="sm">
                  {card.title}
                </Heading>
                <Text size="sm" tone="muted" className="flex-1">
                  {card.text}
                </Text>
                <LinkButton href="/contact" variant="secondary" size="sm" className="self-start">
                  {cards.action}
                </LinkButton>
              </Card>
            ))}
          </ul>
        </DocSection>

        <DocSection {...section("tabs")}>
          <Tabs label={tabs.label} items={tabs.items.map((item) => ({ id: item.id, label: item.label, content: <Text>{item.text}</Text> }))} />
        </DocSection>

        <DocSection {...section("accordion")}>
          <Accordion defaultOpen={0} items={accordion.items.map((item) => ({ title: item.title, content: item.text }))} />
        </DocSection>

        <DocSection {...section("overlays")}>
          <OverlaysDemo content={overlays} />
        </DocSection>

        <DocSection {...section("navigation")}>
          <div className="rounded-sm border border-border px-4 py-3">
            <Breadcrumbs
              label={navigation.breadcrumbLabel}
              items={navigation.breadcrumbs.map((label, index, all) => (index < all.length - 1 ? { href: "/", label } : { label }))}
            />
          </div>
          <StepIndicator label={navigation.stepsLabel} steps={navigation.steps} current={2} />
          <Pagination
            page={3}
            totalPages={10}
            href={(page) => `/?page=${page}#navigation`}
            label={navigation.paginationLabel}
            previousLabel={navigation.previous}
            nextLabel={navigation.next}
          />
        </DocSection>

        <DocSection {...section("data")}>
          <DataTable caption={data.caption} columns={columns} rows={data.rows} rowKey={(row) => row.id} striped />
          <div className="grid gap-3 sm:grid-cols-2">
            <Progress value={25} label={data.progressLabel} tone="info" showValue />
            <Progress value={50} label={data.progressLabel} tone="success" showValue />
            <Progress value={75} label={data.progressLabel} tone="warning" showValue />
            <Progress value={100} label={data.progressLabel} tone="danger" showValue />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3 rtl:space-x-reverse">
              {data.rows.map((row) => (
                <Avatar key={row.id} name={row.name} />
              ))}
            </div>
            <Avatar name={data.rows[0].name} size="sm" />
            <Avatar name={data.rows[1].name} size="md" />
            <Avatar name={data.rows[2].name} size="lg" />
          </div>
        </DocSection>

        <DocSection {...section("feedback")}>
          <Row>
            <Spinner size="sm" className="text-primary" />
            <Spinner size="md" className="text-primary" />
            <Spinner size="lg" className="text-primary" />
            <Spinner size="md" className="text-muted-foreground" />
          </Row>
          <EmptyState icon="inbox" title={feedback.emptyTitle} action={<Button size="sm">{feedback.emptyAction}</Button>} />
        </DocSection>

        <DocSection {...section("icons")}>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-7">
            {iconNames.map((name) => (
              <li key={name} className="flex flex-col items-center gap-2 rounded-sm border border-border p-3 text-heading">
                <Icon name={name} size={22} />
                <code className="text-[11px] text-muted-foreground">{name}</code>
              </li>
            ))}
          </ul>
        </DocSection>
    </>
  );
};

export default ComponentShowcase;
