/** Single source of truth for business details. Edit here, updates everywhere. */
export const site = {
  name: "Vistara Construction",
  legalName: "Vistara Construction & Real Estate",
  tagline: "You Dream It. We Build It.",
  description:
    "Vistara Construction & Real Estate is an Indore-based firm for residential and commercial construction, property purchase and property selling.",
  phoneDisplay: "7746859339",
  phoneHref: "tel:+917746859339",
  secondaryPhoneDisplay: "8349262055",
  secondaryPhoneHref: "tel:8349262055",
  email: "Vistaraconstruction.info@gmail.com",
  whatsapp: "https://wa.me/917746859339",
  instagram: "https://www.instagram.com/vistara.construction?knvt=MTZtOWlicG5pdWhwOQ==",
  instagramHandle: "@vistara.construction",
  directions: "https://maps.app.goo.gl/x439GLQ5Hf2nwryb8",
  address: {
    lines: ["Nakshatra Corridor, 578, Super Corridor,", "Palakhedi, Indore, Madhya Pradesh 453112"],
    street: "Nakshatra Corridor, 578, Super Corridor, Palakhedi",
    city: "Indore",
    region: "Madhya Pradesh",
    postalCode: "453112",
  },
} as const;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`,
)}&z=15&output=embed`;

export const stats = [
  { value: "5+", label: "Years of\nExperience" },
  { value: "30+", label: "Projects\nDelivered" },
  { value: "75+", label: "Families\nDreams Turned\nInto Reality" },
] as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Our Projects" },
  { id: "contact", label: "Contact Us" },
] as const;

/** Live address, for SEO metadata. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
