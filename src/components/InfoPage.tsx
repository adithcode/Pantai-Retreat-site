import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { villa } from "@/lib/villa";

// Shared frame for the pricing, contact and policy pages.
export default function InfoPage({ title, intro, dated = true, children }: { title: string; intro?: string; dated?: boolean; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1 pt-28 pb-16 px-4">
        <article className="max-w-3xl mx-auto px-2 text-base text-ocean-800 font-medium leading-relaxed [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:text-ocean-900 [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_li]:mb-2 [&_strong]:font-semibold [&_strong]:text-ocean-900 [&_table]:w-full [&_table]:mb-4 [&_table]:border-collapse [&_th]:text-left [&_th]:font-semibold [&_th]:text-ocean-900 [&_th]:border-b [&_th]:border-sand-400 [&_th]:py-2.5 [&_th]:pr-4 [&_td]:border-b [&_td]:border-sand-300 [&_td]:py-2.5 [&_td]:pr-4 [&_td]:align-top">
          <h1 className="text-4xl md:text-5xl font-medium text-ocean-900 mb-4">{title}</h1>
          {intro && <p className="text-lg">{intro}</p>}
          {children}
          {dated && <p className="mt-10 pt-4 border-t border-sand-300 text-base">Last updated: {villa.updated}</p>}
        </article>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
