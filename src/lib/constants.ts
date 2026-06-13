export const SITE_CONFIG = {
  name: "Elite Auto Care",
  shortName: "Elite Auto Care",
  tagline:
    "Complete Auto Solution — Power, Precision Performance, Premium Car Specialist.",
  description:
    "Premium car garage in Iskon, Ahmedabad offering car service, repair, wheel alignment, AC repair, body & paint works, denting, detailing, and 24/7 emergency assistance.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://eliteautocare.co.in",
  locale: "en_IN",
  owner: "Nihar Patel",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+919265875300",
  phoneDisplay: "+91 92658 75300",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "919265875300",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "info@eliteautocare.co.in",
  address: {
    street: "Iskon",
    city: "Ahmedabad",
    state: "Gujarat",
    postalCode: "380015",
    country: "IN",
    countryName: "India",
    full: "Iskon, Ahmedabad, Gujarat 380015, India",
  },
  geo: {
    latitude: 23.027,
    longitude: 72.505,
  },
  hours: {
    weekdays: "Mon–Sat: 8:00 AM – 8:00 PM",
    sunday: "Sun: 9:00 AM – 6:00 PM",
    emergency: "24/7 Emergency Service Available",
  },
  social: {
    googleMaps: "https://maps.google.com/?q=Elite+Auto+Care+Iskon+Ahmedabad",
    whatsapp: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP ?? "919265875300"}`,
  },
  gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  gtmId: process.env.NEXT_PUBLIC_GTM_ID,
} as const;

export const PRIMARY_KEYWORDS = [
  "Car Garage Iskon Ahmedabad",
  "Car Service Iskon Ahmedabad",
  "Car Repair Iskon Ahmedabad",
  "Car Garage Ahmedabad",
  "Car Service Ahmedabad",
  "Car Repair Ahmedabad",
  "Wheel Alignment Ahmedabad",
  "Wheel Balancing Ahmedabad",
  "Car AC Repair Ahmedabad",
  "Car Detailing Ahmedabad",
] as const;

export const SECONDARY_KEYWORDS = [
  "Best Car Garage Near Iskon Ahmedabad",
  "Luxury Car Service Ahmedabad",
  "BMW Service Ahmedabad",
  "Audi Service Ahmedabad",
  "Mercedes Service Ahmedabad",
  "Car Denting Painting Ahmedabad",
  "Car Workshop Ahmedabad",
  "Car Maintenance Ahmedabad",
  "Auto Repair Shop Ahmedabad",
  "Emergency Car Service Ahmedabad",
] as const;

export const SERVICE_AREAS = [
  { slug: "iskon", name: "Iskon", label: "Iskon Ahmedabad" },
  { slug: "sg-highway", name: "SG Highway", label: "SG Highway Ahmedabad" },
  { slug: "satellite", name: "Satellite", label: "Satellite Ahmedabad" },
  { slug: "prahlad-nagar", name: "Prahlad Nagar", label: "Prahlad Nagar Ahmedabad" },
  { slug: "bodakdev", name: "Bodakdev", label: "Bodakdev Ahmedabad" },
  { slug: "jodhpur", name: "Jodhpur", label: "Jodhpur Ahmedabad" },
] as const;

export const SERVICES = [
  {
    slug: "car-service",
    title: "Car Service",
    description:
      "Complete periodic maintenance, oil changes, filter replacements, and multi-point inspections for all car brands in Ahmedabad.",
    icon: "Wrench",
    keywords: ["car service ahmedabad", "car service iskon ahmedabad"],
  },
  {
    slug: "car-repair",
    title: "Car Repair",
    description:
      "Expert mechanical repairs for engine, transmission, brakes, suspension, and electrical systems with genuine parts.",
    icon: "Settings",
    keywords: ["car repair ahmedabad", "auto repair shop ahmedabad"],
  },
  {
    slug: "body-paint-works",
    title: "Body & Paint Works",
    description:
      "Expert scratch repair, panel replacement, full body painting, and color matching with premium automotive-grade finishes.",
    icon: "Paintbrush",
    keywords: ["car body repair ahmedabad", "car paint ahmedabad"],
  },
  {
    slug: "car-denting-painting",
    title: "Car Denting & Painting",
    description:
      "Precision dent removal, panel beating, and factory-grade paint matching for accident and cosmetic damage.",
    icon: "Hammer",
    keywords: ["car denting painting ahmedabad", "car dent repair ahmedabad"],
  },
  {
    slug: "car-ac-repair",
    title: "Car AC Repair & Service",
    description:
      "Car AC gas refill, compressor repair, cooling coil service, and complete climate control diagnostics.",
    icon: "Snowflake",
    keywords: ["car ac repair ahmedabad", "car ac service ahmedabad"],
  },
  {
    slug: "interior-cleaning",
    title: "Interior Cleaning",
    description:
      "Deep interior detailing, upholstery cleaning, dashboard polishing, and odor removal for a showroom-fresh cabin.",
    icon: "Sparkles",
    keywords: ["car interior cleaning ahmedabad", "car detailing ahmedabad"],
  },
  {
    slug: "wheel-alignment",
    title: "Wheel Alignment",
    description:
      "Computerized 3D wheel alignment for precise handling, even tire wear, and improved fuel efficiency.",
    icon: "Target",
    keywords: ["wheel alignment ahmedabad", "car alignment ahmedabad"],
  },
  {
    slug: "wheel-balancing",
    title: "Wheel Balancing",
    description:
      "Dynamic wheel balancing to eliminate vibrations, extend tire life, and ensure a smooth, safe drive.",
    icon: "CircleDot",
    keywords: ["wheel balancing ahmedabad"],
  },
  {
    slug: "periodic-maintenance",
    title: "Periodic Maintenance",
    description:
      "Scheduled service packages tailored to your vehicle's mileage and manufacturer recommendations.",
    icon: "CalendarCheck",
    keywords: ["car maintenance ahmedabad", "periodic service ahmedabad"],
  },
  {
    slug: "car-detailing",
    title: "Car Detailing",
    description:
      "Premium exterior and interior detailing, ceramic coating prep, paint correction, and showroom finish restoration.",
    icon: "Gem",
    keywords: ["car detailing ahmedabad", "luxury car care ahmedabad"],
  },
  {
    slug: "emergency-breakdown",
    title: "Emergency Breakdown Assistance",
    description:
      "Fast roadside assistance and emergency towing support across Ahmedabad when you need help most.",
    icon: "AlertTriangle",
    keywords: ["emergency car service ahmedabad", "breakdown assistance ahmedabad"],
  },
  {
    slug: "24-7-car-service",
    title: "24/7 Car Service",
    description:
      "Round-the-clock car service and emergency repairs — call anytime for urgent automotive support.",
    icon: "Clock",
    keywords: ["24/7 car service ahmedabad", "24 hour car garage ahmedabad"],
  },
] as const;

export const SERVICE_PROCESS = [
  {
    step: 1,
    title: "Book Your Service",
    description:
      "Call, WhatsApp, or submit our online form. Share your vehicle details and preferred date.",
  },
  {
    step: 2,
    title: "Free Inspection",
    description:
      "Our certified technicians inspect your vehicle and provide a transparent quote with no hidden charges.",
  },
  {
    step: 3,
    title: "Expert Repair & Service",
    description:
      "We perform the work using genuine parts, modern equipment, and manufacturer-approved procedures.",
  },
  {
    step: 4,
    title: "Quality Check & Delivery",
    description:
      "Every vehicle passes a final quality inspection before handover with service warranty coverage.",
  },
] as const;

export const TRUST_ITEMS = [
  {
    title: "Experienced Technicians",
    description:
      "Certified experts with years of hands-on experience across premium and everyday vehicles.",
    icon: "Award",
  },
  {
    title: "Genuine Parts",
    description:
      "OEM and high-quality aftermarket parts sourced from trusted suppliers for lasting repairs.",
    icon: "ShieldCheck",
  },
  {
    title: "Affordable Pricing",
    description:
      "Transparent quotes with no hidden charges — premium service that fits your budget.",
    icon: "IndianRupee",
  },
  {
    title: "Quick Service",
    description:
      "Efficient turnaround times without compromising quality. Same-day service available.",
    icon: "Clock",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Premium Car Specialist",
    description:
      "From BMW and Mercedes to daily commuters, we treat every vehicle with precision and care.",
  },
  {
    title: "24/7 Emergency Support",
    description:
      "Breakdown or urgent repair? Our team is available round the clock for Ahmedabad customers.",
  },
  {
    title: "Modern Equipment",
    description:
      "State-of-the-art diagnostic tools, alignment machines, and paint booths for factory-grade results.",
  },
  {
    title: "Local Trust Since Day One",
    description:
      "Proudly serving Iskon and Ahmedabad with honest service, clear communication, and customer-first values.",
  },
] as const;

export const BLOG_CATEGORIES = [
  "Car Maintenance Tips",
  "Car Repair Guides",
  "Car AC Service Tips",
  "Wheel Alignment Tips",
  "Luxury Car Care",
  "Car Detailing Tips",
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
] as const;

export const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80",
    alt: "Professional car engine service at Elite Auto Care Iskon Ahmedabad",
    category: "Engine Service",
  },
  {
    src: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80",
    alt: "Car body and paint work at Elite Auto Care Ahmedabad",
    category: "Body & Paint",
  },
  {
    src: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=800&q=80",
    alt: "Wheel alignment service at Elite Auto Care Ahmedabad",
    category: "Wheel Alignment",
  },
  {
    src: "https://images.unsplash.com/photo-1601362840469-51e4bba98b01?w=800&q=80",
    alt: "Car AC repair and maintenance Iskon Ahmedabad",
    category: "AC Service",
  },
  {
    src: "https://images.unsplash.com/photo-1507136566006-25a3b8a2a1ea?w=800&q=80",
    alt: "Premium car interior detailing Ahmedabad",
    category: "Interior Cleaning",
  },
  {
    src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
    alt: "Luxury car service at Elite Auto Care Iskon Ahmedabad",
    category: "Premium Service",
  },
] as const;

export const GOOGLE_BUSINESS = {
  description:
    "Elite Auto Care is Iskon Ahmedabad's premium car garage offering car service, repair, wheel alignment, AC repair, body & paint works, denting, detailing, and 24/7 emergency assistance. Led by Nihar Patel, we serve BMW, Mercedes, Audi, and all major brands with genuine parts and transparent pricing.",
  reviewStrategy:
    "After every service, we invite customers to share their experience on Google. Honest reviews help fellow Ahmedabad car owners find trusted automotive care near Iskon, SG Highway, and Satellite.",
  faqs: [
    {
      question: "What services does Elite Auto Care offer?",
      answer:
        "Car service, repair, body & paint, denting, AC repair, interior cleaning, wheel alignment, balancing, periodic maintenance, detailing, and 24/7 emergency assistance.",
    },
    {
      question: "Do you service luxury cars like BMW, Mercedes, and Audi?",
      answer:
        "Yes. Our technicians are trained to service premium European and luxury vehicles with specialized tools and genuine parts.",
    },
    {
      question: "Is Elite Auto Care open 24/7?",
      answer:
        "We offer 24/7 emergency breakdown assistance. Regular workshop hours are Mon–Sat 8 AM–8 PM and Sun 9 AM–6 PM.",
    },
  ],
} as const;
