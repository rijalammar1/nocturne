import Reservation from "@/components/Reservation";
import { EVENTS } from "@/lib/data";

export const metadata = { title: "Book a table — NOCTURNE" };

interface BookPageProps {
  searchParams: Promise<{ event?: string | string[] }>;
}

export default async function BookPage({ searchParams }: BookPageProps) {
  const { event } = await searchParams;
  const requested = Array.isArray(event) ? event[0] : event;
  const initialEventId = EVENTS.find((e) => e.id === requested)?.id ?? null;

  return <Reservation initialEventId={initialEventId} />;
}
