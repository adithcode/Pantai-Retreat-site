import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { villa } from "@/lib/villa";

export const metadata: Metadata = { title: "Shipping Policy | Pantai Retreat Villa", description: "Pantai Retreat Villa sells villa stays. Nothing is shipped." };

export default function Shipping() {
  return (
    <InfoPage title="Shipping Policy" intro="We offer villa stays, so nothing is shipped or delivered to you.">
      <p>Once your advance is received and checked, we send your booking confirmation on WhatsApp. There are no shipping or delivery charges.</p>
      <p>If you have paid and have not heard from us within 24 hours, please call <a className="underline" href={villa.phone.href}>{villa.phone.label}</a>.</p>
    </InfoPage>
  );
}
