import { LEGEND, STATUS_COLORS } from "./constants";

export default function Legend({
  guests,
  hint,
}: {
  guests: number;
  hint: string;
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-5 label">
      {LEGEND.map(({ status, label }) => (
        <span key={status}>
          <i
            className="mr-2 inline-block h-2 w-2"
            style={{ background: STATUS_COLORS[status] }}
          />
          {label}
        </span>
      ))}
      <span>
        <i
          className="mr-2 inline-block h-2 w-2"
          style={{ background: STATUS_COLORS.small }}
        />
        Too small for {guests}
      </span>
      <span className="ml-auto hidden md:block">{hint}</span>
    </div>
  );
}
