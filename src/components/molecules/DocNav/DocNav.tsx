export type DocNavGroup = { title: string; links: { id: string; title: string }[] };

type DocNavProps = {
  label: string;
  groups: DocNavGroup[];
};

const DocNav = ({ label, groups }: DocNavProps) => (
  <nav aria-label={label} className="flex flex-col gap-6 text-sm">
    {groups.map((group) => (
      <div key={group.title} className="flex flex-col gap-1">
        <span className="mb-1 px-3 font-semibold text-heading">{group.title}</span>
        {group.links.map(({ id, title }) => (
          <a key={id} href={`#${id}`} className="rounded-sm px-3 py-1.5 text-muted-foreground transition-colors hover:bg-primary-soft hover:text-heading">
            {title}
          </a>
        ))}
      </div>
    ))}
  </nav>
);

export default DocNav;
