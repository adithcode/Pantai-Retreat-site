import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { villa } from "@/lib/villa";

export const metadata: Metadata = { title: "Terms & Conditions | Pantai Retreat Villa", description: "Booking terms and house rules for Pantai Retreat Villa, Azhikode." };

export default function Terms() {
  return (
    <InfoPage title="Terms & Conditions" intro="By booking a stay directly with us, you agree to these terms.">
      {villa.operator && <p>{villa.name} is run by {villa.operator}.</p>}
      <h2>Booking and payment</h2>
      <ul>
        <li>A booking is confirmed only when we have checked the dates, received the 30% advance and sent you a confirmation.</li>
        <li>You can pay by UPI or through a secure payment link that we send you. The balance is paid at check-in.</li>
        <li>Prices are on our <Link href="/pricing" className="underline">Pricing</Link> page. We tell you the full price before you pay.</li>
        <li>Bookings made on Airbnb, Booking.com or another platform follow that platform&apos;s payment and cancellation rules.</li>
      </ul>
      <h2>Check-in and check-out</h2>
      <ul>
        <li>Check-in is from 2:00 PM and check-out is by 11:00 AM. Early or late times need our approval and may cost extra.</li>
        <li>Every adult guest must give a government-issued ID before check-in, as instructed by the local police.</li>
        <li>The villa takes up to 16 overnight guests. Tell us if your guest count changes, as extra guests are charged.</li>
      </ul>
      <h2>House rules</h2>
      <ul>
        <li>No smoking indoors.</li>
        <li>Alcohol is allowed. Please put empty bottles in the crates or bins.</li>
        <li>Music and karaoke are welcome at a reasonable volume. Speakers stay on the property.</li>
        <li>No firecrackers, bonfires or open fires. Use only the barbecue for grilling.</li>
        <li>Day visitors should leave by 6:00 PM unless we have agreed otherwise.</li>
        <li>The event hall holds up to 30 people. Events with guests who are not staying need our approval first.</li>
        <li>Pets need our approval first, and a charge applies.</li>
        <li>Decorations are welcome but must be removed before check-out.</li>
      </ul>
      <h2>Deposit and damage</h2>
      <p>A refundable deposit is collected at check-in and returned within 24 hours after the check-out inspection. We deduct only for damage we have documented, missing items, smoking indoors, stained bedding or excessive mess.</p>
      <h2>Safety</h2>
      <p>The beach is 20 to 30 metres away and has no lifeguard. Please stay out of the sea in rough weather, avoid deep water and strong currents, and keep children supervised. The villa has no swimming pool.</p>
      <h2>Cancellations</h2>
      <p>See our <Link href="/cancellation-refunds" className="underline">Cancellation &amp; Refunds</Link> page.</p>
      <h2>Questions</h2>
      <p>Call <a className="underline" href={villa.phone.href}>{villa.phone.label}</a> or email <a className="underline break-all" href={`mailto:${villa.email}`}>{villa.email}</a>. These terms follow the laws of India.</p>
    </InfoPage>
  );
}
