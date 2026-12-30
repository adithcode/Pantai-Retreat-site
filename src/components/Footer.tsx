import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { policyLinks, villa, whatsappLink } from "@/lib/villa";

export default function Footer() {
  const item = "flex items-center gap-2 hover:text-gold-400 transition-colors";
  return (
    <footer className="bg-ocean-950 text-sand-100 pt-12 pb-24 sm:pb-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-2">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <img src="/thc-logo.png" alt="THC Group logo" className="h-7 w-auto object-contain brightness-125" />
            <span className="font-serif font-semibold text-base tracking-widest text-white border-l border-white/20 pl-2">PANTAI RETREAT VILLA</span>
          </div>
          <p className="text-base text-sand-200 font-medium leading-relaxed max-w-xs">
            A private four-bedroom beach villa next to Munakkal Beach in Azhikode, Thrissur, Kerala. Check-in 2:00 PM, check-out 11:00 AM.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-serif text-base tracking-widest text-gold-400 font-semibold">GET IN TOUCH</h2>
          <div className="flex flex-col gap-2.5 text-base text-sand-100 font-medium">
            <a href={villa.phone.href} className={item}><Phone className="w-3.5 h-3.5 text-gold-500 shrink-0" />{villa.phone.label}</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={item}><WhatsAppIcon className="w-3.5 h-3.5 text-gold-500 shrink-0" />Chat on WhatsApp</a>
            <a href={`mailto:${villa.email}`} className={item}><Mail className="w-3.5 h-3.5 text-gold-500 shrink-0" />{villa.email}</a>
            <a href={villa.maps} target="_blank" rel="noopener noreferrer" className={item}><MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0" />Munakkal Beach Road, Azhikode, Kerala</a>
          </div>
        </div>
        <nav aria-label="Policies" className="flex flex-col gap-3">
          <h2 className="font-serif text-base tracking-widest text-gold-400 font-semibold">GOOD TO KNOW</h2>
          <div className="flex flex-col gap-2.5 text-base text-sand-100 font-medium">
            {policyLinks.map((l) => <Link key={l.href} href={l.href} className="hover:text-gold-400 transition-colors">{l.name}</Link>)}
          </div>
        </nav>
      </div>
      <p className="max-w-6xl mx-auto border-t border-white/10 mt-10 pt-6 px-2 text-sm text-sand-200">
        © {new Date().getFullYear()} {villa.name}. Managed by THC Group.
      </p>
    </footer>
  );
}
