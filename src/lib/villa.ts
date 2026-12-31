// Every fact shown on the website lives here. Keep it the same as the WhatsApp bot's knowledge.
export const villa = {
  name: "Pantai Retreat Villa",
  // Name of the person or business registered with Razorpay. Shown on the contact and terms pages when filled in.
  operator: "Adith Prakash",
  address: "Pantai Retreat Villa, Munakkal Beach Road, Azhikode, Thrissur District, Kerala, India",
  phone: { label: "+91 88912 23900", href: "tel:+918891223900" },
  whatsapp: "916282416384",
  email: "thckdr@gmail.com",
  maps: "https://maps.app.goo.gl/tjGP9HwYXKMjj5xc6",
  updated: "31 December 2026",
};

export const whatsappLink = (text = "Hello Pantai Retreat Villa, I would like to check availability for a stay.") =>
  `https://wa.me/${villa.whatsapp}?text=${encodeURIComponent(text)}`;

export const policyLinks = [
  { name: "Pricing", href: "/pricing" },
  { name: "Contact Us", href: "/contact" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Cancellation & Refunds", href: "/cancellation-refunds" },
  { name: "Shipping Policy", href: "/shipping" },
];
