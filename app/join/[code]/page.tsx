import JoinInvite from "../JoinInvite";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import { parseInvite } from "@/lib/invite";
import type { RawParams } from "@/lib/invite";

export const metadata = { title: "You’re invited — NOCTURNE" };

interface JoinPageProps {
  params: Promise<{ code: string }>;
  searchParams: Promise<RawParams>;
}

export default async function JoinPage({
  params,
  searchParams,
}: JoinPageProps) {
  const { code } = await params;
  const invite = parseInvite(code, await searchParams);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-14 md:px-10 md:py-20">
        <JoinInvite invite={invite} />
      </main>
      <SiteFooter />
    </>
  );
}
