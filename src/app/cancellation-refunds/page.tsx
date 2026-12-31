import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { villa } from "@/lib/villa";

export const metadata: Metadata = { title: "Cancellation & Refunds | Pantai Retreat Villa", description: "How cancellations, date changes and refunds work for direct bookings at Pantai Retreat Villa." };

export default function Refunds() {
  return (
    <InfoPage title="Cancellation & Refunds" intro="This applies to bookings made directly with us. If you booked on Airbnb, Booking.com or another platform, that platform's policy applies.">
      <h2>If you cancel</h2>
      <table>
        <thead><tr><th>When you cancel</th><th>What you get back</th></tr></thead>
        <tbody>
          <tr><td>15 days or more before check-in</td><td>Full refund of your advance</td></tr>
          <tr><td>7 to 14 days before check-in</td><td>50% of your advance, or one free date change</td></tr>
          <tr><td>Less than 7 days before check-in, or no-show</td><td>The advance is not refunded</td></tr>
        </tbody>
      </table>
      <h2>If we cancel</h2>
      <p>You get your full advance back.</p>
      <h2>Changing your dates</h2>
      <p>Ask us on WhatsApp or by phone. Changes depend on the new dates being free, and the price may differ on festival dates.</p>
      <h2>How to cancel</h2>
      <p>Call <a className="underline" href={villa.phone.href}>{villa.phone.label}</a>, message us on WhatsApp or email <a className="underline break-all" href={`mailto:${villa.email}`}>{villa.email}</a> with your name and booking dates. The day we receive your message counts as the cancellation date.</p>
      <h2>How refunds are paid</h2>
      <p>We start your refund within 3 working days of confirming the cancellation, to the same account or payment method you used. After that, it usually takes 8 to 12 working days to reach your account.</p>
      <h2>Security deposit</h2>
      <p>The deposit collected at check-in is separate from your booking payment. It is returned within 24 hours after the check-out inspection, less any deductions explained in our terms.</p>
    </InfoPage>
  );
}
