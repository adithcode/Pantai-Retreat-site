import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import InfoPage from "@/components/InfoPage";
import { villa, whatsappLink } from "@/lib/villa";

export const metadata: Metadata = { title: "Contact Us | Pantai Retreat Villa", description: "Call, WhatsApp or email Pantai Retreat Villa, Munakkal Beach Road, Azhikode, Thrissur, Kerala." };

export default function Contact() {
  return (
    <InfoPage title="Contact Us" intro="WhatsApp is the quickest way to check dates and prices. To speak to a person, please call." dated={false}>
      <table>
        <tbody>
          {villa.operator && <tr><th>Run by</th><td>{villa.operator}</td></tr>}
          <tr><th>Call</th><td><a className="underline" href={villa.phone.href}>{villa.phone.label}</a></td></tr>
          <tr><th>WhatsApp</th><td><a className="underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">+91 62824 16384</a><br />Our automatic assistant answers first, and our team can join the chat.</td></tr>
          <tr><th>Email</th><td><a className="underline break-all" href={`mailto:${villa.email}`}>{villa.email}</a></td></tr>
          <tr><th>Address</th><td>{villa.address}<br /><a className="underline" href={villa.maps} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></td></tr>
        </tbody>
      </table>
      <div className="mt-12 -mx-6 sm:mx-0"><ContactForm /></div>
    </InfoPage>
  );
}
