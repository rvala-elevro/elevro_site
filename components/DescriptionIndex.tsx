import ContentDetails from "./ContentDetails";

type DescriptionItem = { title: string; text: string; capabilities?: readonly string[] };

export default function DescriptionIndex({ items, label = "Explore the details" }: { items: readonly DescriptionItem[]; label?: string }) {
  if (!items.length) return null;
  return (
    <ContentDetails label={label}>
      <dl className="description-index">
        {items.map(({ title, text, capabilities }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
            {capabilities?.length ? <dd className="description-tags">{capabilities.join(" · ")}</dd> : null}
          </div>
        ))}
      </dl>
    </ContentDetails>
  );
}
