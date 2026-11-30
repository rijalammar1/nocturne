import { useI18n } from "@/lib/i18n";
import { LEGEND, STATUS_COLORS } from "./constants";

export default function Legend({
  guests,
  hint,
}: {
  guests: number;
  hint: string;
}) {
  const { t } = useI18n();
  return (
    <div className="mt-3 flex flex-wrap gap-5 label">
      {LEGEND.map(({ status }) => (
        <span key={status}>
          <i
            className="mr-2 inline-block h-2 w-2"
            style={{ background: STATUS_COLORS[status] }}
          />
          {status === "available"
            ? t.legend.available
            : status === "selected"
              ? t.legend.selected
              : t.legend.reserved}
        </span>
      ))}
      <span>
        <i
          className="mr-2 inline-block h-2 w-2"
          style={{ background: STATUS_COLORS.small }}
        />
        {t.legend.tooSmall(guests)}
      </span>
      <span className="ml-auto hidden md:block">{hint}</span>
    </div>
  );
}
