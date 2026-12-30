import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { villa } from "@/lib/villa";

export const metadata: Metadata = { title: "Privacy Policy | Pantai Retreat Villa", description: "What guest information Pantai Retreat Villa collects, why, and how long it is kept." };

export default function Privacy() {
  return (
    <InfoPage title="Privacy Policy" intro="What we collect when you contact us or stay with us, and what we do with it.">
      <h2>This website</h2>
      <p>The enquiry form does not send or store anything here. It opens WhatsApp with your message ready, and you choose whether to send it. We do not use advertising or tracking cookies. Our hosting company, Vercel, keeps basic technical logs such as IP addresses to run the site.</p>
      <h2>What we collect</h2>
      <ul>
        <li><strong>Enquiries and bookings:</strong> your name, phone number, dates, number of guests, children&apos;s ages, requests and messages.</li>
        <li><strong>Guest ID:</strong> a government-issued ID for each adult guest, as instructed by the local police.</li>
        <li><strong>Payments:</strong> the amount, date and payment reference, and any payment screenshot you send. We never see or store your card number, UPI PIN or bank password.</li>
      </ul>
      <h2>How we use it</h2>
      <p>To answer you, manage your booking, take payment, keep the villa safe and meet legal requirements. We may send you an offer on WhatsApp. Reply STOP at any time and we will not send any more.</p>
      <h2>Who else handles it</h2>
      <ul>
        <li><strong>WhatsApp and Instagram (Meta)</strong> carry the messages you send us there.</li>
        <li><strong>Google</strong> provides the AI behind our automatic chat assistant, so it processes the text of your messages. ID photos are not sent to it.</li>
        <li><strong>Telegram</strong> carries the private alerts that tell our team about your enquiry or booking.</li>
        <li><strong>Razorpay or your UPI app</strong> processes your payment.</li>
        <li><strong>The police or other authorities,</strong> when the law requires it.</li>
      </ul>
      <p>We do not sell your information.</p>
      <h2>How long we keep it</h2>
      <p>ID photos are stored encrypted and deleted one year after check-out, unless they are needed for an incident or legal request. Backup copies are cleared a little later. Booking and payment records are kept for our accounts.</p>
      <h2>Your choices</h2>
      <p>You can ask to see, correct or delete the information we hold about you. We will do so unless the law requires us to keep it. Call <a className="underline" href={villa.phone.href}>{villa.phone.label}</a> or email <a className="underline break-all" href={`mailto:${villa.email}`}>{villa.email}</a>.</p>
    </InfoPage>
  );
}
