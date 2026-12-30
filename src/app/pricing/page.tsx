import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Pricing | Pantai Retreat Villa", description: "Rs 7,000 per night for up to 6 guests. Extra guest, child and deposit charges for Pantai Retreat Villa, Azhikode." };

export default function Pricing() {
  return (
    <InfoPage title="Pricing" intro="You book the whole villa for your group. These are the prices for direct bookings, in Indian Rupees.">
      <h2>Stay</h2>
      <table>
        <thead><tr><th>Guests</th><th>Price per night</th></tr></thead>
        <tbody>
          <tr><td>Up to 6 guests</td><td>₹7,000</td></tr>
          <tr><td>Each extra guest aged 13 and above</td><td>₹1,000</td></tr>
          <tr><td>Each extra child aged 6 to 12</td><td>₹500</td></tr>
          <tr><td>Children aged 0 to 5</td><td>Free</td></tr>
        </tbody>
      </table>
      <p>The villa takes up to 16 guests. Adults are counted first in the 6 included places, then children.</p>
      <p><strong>Example:</strong> 6 adults with children aged 8 and 4 pay ₹7,500 per night.</p>
      <p>Weekdays and weekends cost the same. Christmas, New Year, Onam and other festival dates can be priced differently, and we always tell you the price before you pay. Taxes and normal cleaning are included.</p>
      <h2>What is included</h2>
      <ul>
        <li><strong>Every group:</strong> the three downstairs bedrooms, kitchen, balcony, Wi-Fi, towels, bedding and parking.</li>
        <li><strong>10 or more guests:</strong> the upstairs suite and event hall as well. Smaller groups can add these for an extra charge.</li>
      </ul>
      <h2>Refundable deposit</h2>
      <p>The deposit is collected at check-in and returned within 24 hours after the check-out inspection.</p>
      <table>
        <thead><tr><th>Group</th><th>Deposit</th><th>With karaoke</th></tr></thead>
        <tbody>
          <tr><td>Up to 8 guests</td><td>₹3,000</td><td>₹5,000</td></tr>
          <tr><td>9 to 16 guests</td><td>₹5,000</td><td>₹7,000</td></tr>
        </tbody>
      </table>
      <h2>Extras</h2>
      <p>Food, including breakfast, is ordered and paid for separately. Pets, events and visitors who are not staying can have extra charges. We confirm these with you first.</p>
      <h2>Paying</h2>
      <p>A 30% advance confirms your booking, and the balance is paid at check-in. See <Link href="/cancellation-refunds" className="underline">Cancellation &amp; Refunds</Link>.</p>
    </InfoPage>
  );
}
