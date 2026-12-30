import Link from "next/link";
import { Phone } from "lucide-react";
import Header from "@/components/Header";
import PropertyGallery from "@/components/PropertyGallery";
import AmenitiesGrid from "@/components/AmenitiesGrid";
import LocationDetails from "@/components/LocationDetails";
import ContactForm from "@/components/ContactForm";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { villa, whatsappLink } from "@/lib/villa";

export default function Home() {
  return (
    <>
      {/* Scrollable container with horizontal overflow disabled to protect mobile layout */}
      <div className="flex-1 flex flex-col relative overflow-x-hidden">
        
        {/* Simple Navigation Header */}
        <Header />

        {/* 1. Hero / Splash Section */}
        <section className="relative w-full bg-sand-50 pt-24 pb-8 border-b border-sand-200">
          <div className="max-w-6xl mx-auto px-4 flex flex-col gap-6">
            
            {/* Clean Banner Image */}
            <div className="w-full h-[40vh] sm:h-[50vh] md:h-[60vh] rounded-2xl md:rounded-3xl overflow-hidden shadow-luxury border border-sand-200 relative">
              <img 
                src="/photos/exterior-1600.webp"
                srcSet="/photos/exterior-640.webp 640w, /photos/exterior-1600.webp 1600w"
                sizes="(min-width: 1152px) 1120px, 100vw"
                fetchPriority="high"
                alt="Pantai Retreat Villa seen from the gate"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Intro Text Section */}
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-3.5 mt-2">
              <span className="text-sm font-bold tracking-wider text-gold-600 uppercase">
                Private Beach Villa for Stays & Celebrations
              </span>
              <h1 className="text-4xl md:text-5xl font-semibold text-ocean-900 font-serif tracking-wide leading-tight">
                Pantai Retreat Villa
              </h1>
              <p className="text-base sm:text-base text-ocean-800 font-medium max-w-xl mx-auto leading-relaxed">
                A private four-bedroom villa next to Munakkal Beach in Azhikode, Kerala. The whole house is yours, for family holidays, birthdays, pre-wedding functions and get-togethers by the sea.
              </p>
              
              {/* Minimalist Property Details (Editorial style) */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 py-5 border-y border-sand-300">
                <div className="flex flex-col gap-1">
                  <span className="text-sm uppercase tracking-wider text-ocean-800 font-bold">Bedrooms</span>
                  <span className="text-lg text-ocean-900 font-serif font-semibold">4, All A/C</span>
                </div>
                <div className="flex flex-col gap-1 border-l border-sand-300 pl-2 md:pl-0">
                  <span className="text-sm uppercase tracking-wider text-ocean-800 font-bold">Guests</span>
                  <span className="text-lg text-ocean-900 font-serif font-semibold">Up to 16</span>
                </div>
                <div className="flex flex-col gap-1 border-t md:border-t-0 border-sand-300 pt-4 md:pt-0 md:border-l md:pl-2">
                  <span className="text-sm uppercase tracking-wider text-ocean-800 font-bold">Per Night</span>
                  <span className="text-lg text-ocean-900 font-serif font-semibold">From ₹7,000</span>
                </div>
                <div className="flex flex-col gap-1 border-t md:border-t-0 border-sand-300 pt-4 md:pt-0 md:border-l md:pl-2">
                  <span className="text-sm uppercase tracking-wider text-ocean-800 font-bold">Beach</span>
                  <span className="text-lg text-ocean-900 font-serif font-semibold">20–30 Metres Away</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-6">
                <a
                  href={villa.phone.href}
                  className="bg-white border border-sand-300 hover:bg-sand-50 text-ocean-900 text-xs font-bold tracking-wider uppercase px-6 py-3.5 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Call Us
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold tracking-wider uppercase px-6 py-3.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <WhatsAppIcon />
                  Book via WhatsApp
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* 2. The Estate / Photo Gallery Grid */}
        <section id="estate" className="py-16 bg-sand-50 transition-colors">
          <div className="max-w-6xl mx-auto px-4 flex flex-col gap-8">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-sm font-bold tracking-wider text-gold-600 uppercase">The House</span>
              <h2 className="text-3xl md:text-4xl font-semibold text-ocean-900 mt-1 font-serif">
                Our Humble Beach House
              </h2>
              <div className="w-12 h-[1px] bg-gold-400 mx-auto my-3" />
              <p className="text-base text-ocean-800 font-medium leading-relaxed">
                Bright rooms, plenty of space to sit together, and a balcony that looks out to the sea.
              </p>
            </div>

            {/* Unbreakable Photo Grid */}
            <PropertyGallery />
          </div>
        </section>

        {/* 3. Inclusions / Simple Features Grid */}
        <section id="amenities" className="py-16 bg-white border-y border-sand-200 transition-colors">
          <div className="max-w-6xl mx-auto px-4 flex flex-col gap-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-sm font-bold tracking-wider text-gold-600 uppercase">At the Villa</span>
              <h2 className="text-3xl md:text-4xl font-semibold text-ocean-900 mt-1 font-serif">
                Simple & Peaceful Living
              </h2>
              <div className="w-12 h-[1px] bg-gold-400 mx-auto my-3" />
              <p className="text-base text-ocean-800 font-medium leading-relaxed">
                Our caretaker lives nearby and is there when you need something.
              </p>
            </div>

            {/* Simple Amenities Cards Grid */}
            <AmenitiesGrid />
          </div>
        </section>

        {/* 3.5 Occasions Section */}
        <section id="occasions" className="py-16 bg-sand-50 border-b border-sand-200">
          <div className="max-w-6xl mx-auto px-4 flex flex-col gap-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-sm font-bold tracking-wider text-gold-600 uppercase">Celebrations</span>
              <h2 className="text-3xl md:text-4xl font-semibold text-ocean-900 mt-1 font-serif">
                Perfect For Every Occasion
              </h2>
              <div className="w-12 h-[1px] bg-gold-400 mx-auto my-3" />
              <p className="text-base text-ocean-800 font-medium leading-relaxed">
                Tell us your plan and guest count, and we will confirm the details.
              </p>
            </div>

            <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 pt-2">
              <div className="flex gap-4 items-start border-b border-sand-300 pb-4">
                <span className="font-serif font-semibold text-lg text-gold-500">01</span>
                <div>
                  <h3 className="text-lg font-serif text-ocean-900 font-semibold">Pre-Wedding Events</h3>
                  <p className="text-base text-ocean-800 font-medium mt-1">Haldi, Mehendi or a small engagement, for up to 30 people in the hall.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start border-b border-sand-300 pb-4">
                <span className="font-serif font-semibold text-lg text-gold-500">02</span>
                <div>
                  <h3 className="text-lg font-serif text-ocean-900 font-semibold">Professional Photoshoots</h3>
                  <p className="text-base text-ocean-800 font-medium mt-1">Pre-wedding, portrait and product shoots at the villa, with the beach next door.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start border-b border-sand-300 pb-4">
                <span className="font-serif font-semibold text-lg text-gold-500">03</span>
                <div>
                  <h3 className="text-lg font-serif text-ocean-900 font-semibold">Milestones & Birthdays</h3>
                  <p className="text-base text-ocean-800 font-medium mt-1">Birthdays, anniversaries and family achievements. Decorations are welcome.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start border-b border-sand-300 pb-4">
                <span className="font-serif font-semibold text-lg text-gold-500">04</span>
                <div>
                  <h3 className="text-lg font-serif text-ocean-900 font-semibold">Family Gatherings & Reunions</h3>
                  <p className="text-base text-ocean-800 font-medium mt-1">Cook a barbecue, sing karaoke and walk on the beach together.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start border-b border-sand-300 pb-4 md:border-none md:pb-0">
                <span className="font-serif font-semibold text-lg text-gold-500">05</span>
                <div>
                  <h3 className="text-lg font-serif text-ocean-900 font-semibold">Corporate Socials & Private Functions</h3>
                  <p className="text-base text-ocean-800 font-medium mt-1">Team outings, small meetings and private parties.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Prices */}
        <section id="pricing" className="py-16 bg-white border-b border-sand-200">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <span className="text-sm font-bold tracking-wider text-gold-600 uppercase">Pricing</span>
            <h2 className="text-3xl md:text-4xl font-semibold text-ocean-900 mt-1 font-serif">₹7,000 a Night for Up to 6 Guests</h2>
            <div className="w-12 h-[1px] bg-gold-400 mx-auto my-3" />
            <p className="text-base text-ocean-800 font-medium leading-relaxed">
              Extra guests are ₹1,000 a night. Extra children aged 6 to 12 are ₹500, and under 6 stay free. Festival dates may differ. A 30% advance confirms your booking.
            </p>
            <Link href="/pricing" className="inline-block mt-5 text-sm font-bold tracking-wider uppercase text-ocean-900 border-b border-gold-500 pb-1 hover:text-gold-600 transition-colors">
              See full pricing
            </Link>
          </div>
        </section>

        {/* 4. Location & Contact Connect */}
        <section id="location" className="py-16 bg-sand-50 transition-colors">
          <div className="max-w-6xl mx-auto px-4 flex flex-col gap-16">
            
            {/* Simple Address & Travel Guide */}
            <LocationDetails />

            {/* Direct inquiry form */}
            <ContactForm />

          </div>
        </section>

        <Footer />

        {/* 5. Circular floating WhatsApp button (Bottom Left Corner) */}
        <FloatingWhatsApp />

      </div>
    </>
  );
}
