// Business details used across every page and the structured data.
// Keep name, address and phone identical to the Google Business Profile.
export default {
  name: "AIM Business Inc",
  url: "https://aimbusinessinc.com",
  phone: "(917) 584-4604",
  phoneHref: "tel:+19175844604",
  phoneSchema: "+1-917-584-4604",
  email: "aimbusinessinc@aol.com",
  address: {
    street: "23-18 Steinway Street",
    streetSchema: "23-18 Steinway St",
    city: "Astoria",
    region: "NY",
    zip: "11105",
    full: "23-18 Steinway Street, Astoria, NY 11105",
  },
  geo: { lat: 40.770712, lng: -73.908778 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=23-18+Steinway+St+Astoria+NY+11105",
  areas: ["Astoria", "Long Island City", "Sunnyside", "Woodside", "Jackson Heights"],
  ogImage: "/images/og-image.jpg",
  portrait: "/images/anila-gjika-accountant-astoria.webp",
  // Opening hours: `hours` feeds the structured data, `hoursText` is what the page shows.
  hours: [{ days: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "18:00" }],
  hoursText: [
    { days: "Mon, Wed – Sat", time: "10:00 AM – 6:00 PM" },
    { days: "Tue &amp; Sun", time: "Closed" },
  ],
  // TODO: Google Business Profile, Yelp, Facebook URLs
  sameAs: [],
  year: new Date().getFullYear(),
  tagline: "Accounting, tax preparation, payroll, business formation and notary services for individuals and businesses in Astoria, Queens.",
  // Contact form: free access key from https://web3forms.com (sign up with the
  // inbox that should receive enquiries). Until it is set, the form tells
  // visitors to call or email instead of sending.
  // This key is public by design (it ships in the page); it only allows sending to the inbox above.
  web3formsKey: "115bf8d5-6c01-4ab6-9292-54a4f2439368",
  analyticsToken: "733f49c34862458293d08e835ed3fc3a",
};
