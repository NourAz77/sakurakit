import { Heading, Icon, Text } from "@sakurakit/ui/next";
import { DocSection } from "@/components/molecules";
import type { HomeContent } from "@/lib/content";

type FeatureGuideProps = {
  content: HomeContent["guides"];
  codeLabel: string;
  filesLabel: string;
};

const FeatureGuide = ({ content, codeLabel, filesLabel }: FeatureGuideProps) => {
  const ids = Object.keys(content.sections) as (keyof HomeContent["guides"]["sections"])[];

  return (
    <>
      <div id="guides" className="flex scroll-mt-32 flex-col gap-2 border-t border-border pt-16">
        <span className="text-sm font-semibold text-primary-hover">{content.eyebrow}</span>
        <Heading level={2}>{content.title}</Heading>
        <Text tone="muted" className="max-w-3xl">
          {content.intro}
        </Text>
      </div>
      {ids.map((id) => {
        const guide = content.sections[id];
        return (
          <DocSection key={id} id={id} title={guide.title} description={guide.description} code={guide.code} codeLabel={codeLabel}>
            <ul className="flex flex-col gap-3">
              {guide.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-hover">
                    <Icon name="check" size={12} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-muted-foreground">{filesLabel}</span>
              {guide.files.map((file) => (
                <code key={file} dir="ltr" className="rounded-sm bg-muted px-2 py-0.5 text-xs text-heading">
                  {file}
                </code>
              ))}
            </div>
          </DocSection>
        );
      })}
    </>
  );
};

export default FeatureGuide;
