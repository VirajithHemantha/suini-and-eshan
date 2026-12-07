import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Invitation from "../components/Invitation";
import { guestFromSlug, invitation as inv } from "../data";

type Props = { params: Promise<{ guest: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guest = guestFromSlug((await params).guest);
  const title = guest ? `${guest}, you're invited — ${inv.bride} & ${inv.groom}` : `${inv.bride} & ${inv.groom} — Wedding Invitation`;
  const description = `Join us for the wedding of ${inv.bride} & ${inv.groom} on ${inv.dateLong} at ${inv.venue.name}, ${inv.venue.address}.`;
  return { title, description, openGraph: { title, description, images: ["/og.jpg"] }, robots: { index: false } };
}

export default async function GuestPage({ params }: Props) {
  const guest = guestFromSlug((await params).guest);
  if (!guest) notFound();
  return (
    <>
      <h1 className="sr-only">{`${inv.bride} & ${inv.groom} wedding invitation for ${guest}`}</h1>
      <Invitation guest={guest} />
    </>
  );
}
