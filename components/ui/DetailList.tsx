export default function DetailList({
  rows,
}: {
  rows: [label: string, value: string][];
}) {
  return (
    <dl className="divide-y divide-white/10 border-y border-white/10 text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between py-3">
          <dt className="text-white/50">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
