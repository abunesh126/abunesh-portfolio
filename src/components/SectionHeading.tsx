type Props = { eyebrow: string; title: string; note?: string };
export default function SectionHeading({ eyebrow, title, note }: Props) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{note && <p>{note}</p>}</div>;
}
